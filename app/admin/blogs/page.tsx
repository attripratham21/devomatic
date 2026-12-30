
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  onAuthStateChanged,
  type User,
} from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";

import {
  getFirebaseAuth,
  getFirebaseDb,
} from "@/lib/firebase";

type Blog = {
  id: string;
  title: string;
  slug: string;
  category: string;
  intro: string;
  date: string;
  status: "draft" | "published";
};

export default function ManageBlogsPage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [busyId, setBusyId] = useState("");

  const adminEmail =
    process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase() || "";

  const isAdmin =
    !!user &&
    !!adminEmail &&
    user.email?.trim().toLowerCase() === adminEmail &&
    user.emailVerified;

  // Firebase authentication and session refresh
  useEffect(() => {
    let active = true;

    const auth = getFirebaseAuth();

    const unsubscribe = onAuthStateChanged(
      auth,
      async (currentUser) => {
        if (!active) return;

        if (!currentUser) {
          setUser(null);
          setAuthReady(true);
          router.replace("/admin/login");
          return;
        }

        try {
          await currentUser.reload();
          await currentUser.getIdToken(true);

          const refreshedUser = auth.currentUser;

          if (!active) return;

          setUser(refreshedUser);
          setAuthReady(true);

          console.log("FIREBASE ADMIN CHECK:", {
            email: refreshedUser?.email,
            emailVerified: refreshedUser?.emailVerified,
            expectedEmail: adminEmail,
            emailMatches:
              refreshedUser?.email?.trim().toLowerCase() ===
              adminEmail,
          });
        } catch (err) {
          console.error("Firebase session refresh failed:", err);

          if (active) {
            setError("Unable to refresh Firebase authentication.");
            setAuthReady(true);
          }
        }
      }
    );

    return () => {
      active = false;
      unsubscribe();
    };
  }, [router, adminEmail]);

  // Load blogs
  const loadBlogs = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const snapshot = await getDocs(
        collection(getFirebaseDb(), "blogs")
      );

      const results: Blog[] = snapshot.docs.map((item) => {
        const data = item.data();

        return {
          id: item.id,
          title: data.title || "Untitled blog",
          slug: data.slug || "",
          category: data.category || "Uncategorized",
          intro: data.intro || "",
          date: data.date || "",
          status:
            data.status === "published" ? "published" : "draft",
        };
      });

      results.sort((a, b) => b.date.localeCompare(a.date));
      setBlogs(results);
    } catch (err) {
      console.error("Blog loading error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load blogs. Check Firestore permissions."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadBlogs();
    }
  }, [authReady, isAdmin, loadBlogs]);

  // Publish / Unpublish
  async function toggleStatus(blog: Blog) {
    if (!isAdmin) return;

    const nextStatus =
      blog.status === "published" ? "draft" : "published";

    setBusyId(blog.id);
    setError("");

    try {
      await updateDoc(
        doc(getFirebaseDb(), "blogs", blog.id),
        {
          status: nextStatus,
          updatedAt: serverTimestamp(),
        }
      );

      setBlogs((previous) =>
        previous.map((item) =>
          item.id === blog.id
            ? { ...item, status: nextStatus }
            : item
        )
      );
    } catch (err) {
      console.error("Blog update error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to update blog."
      );
    } finally {
      setBusyId("");
    }
  }

  // Delete blog
  async function deleteBlog(blog: Blog) {
    if (!isAdmin) return;

    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${blog.title}"?`
    );

    if (!confirmed) return;

    setBusyId(blog.id);
    setError("");

    try {
      await deleteDoc(
        doc(getFirebaseDb(), "blogs", blog.id)
      );

      setBlogs((previous) =>
        previous.filter((item) => item.id !== blog.id)
      );
    } catch (err) {
      console.error("Blog deletion error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete blog."
      );
    } finally {
      setBusyId("");
    }
  }

  // Search and filters
  const filteredBlogs = blogs.filter((blog) => {
    const term = search.trim().toLowerCase();

    const matchesSearch =
      blog.title.toLowerCase().includes(term) ||
      blog.category.toLowerCase().includes(term);

    const matchesFilter =
      filter === "all" || blog.status === filter;

    return matchesSearch && matchesFilter;
  });

  const publishedCount = blogs.filter(
    (blog) => blog.status === "published"
  ).length;

  const draftCount = blogs.filter(
    (blog) => blog.status === "draft"
  ).length;

  // Loading
  if (!authReady) {
    return (
      <main className="admin-loading">
        <p>Checking your admin session...</p>
      </main>
    );
  }

  // Not logged in
  if (!user) {
    return (
      <main className="admin-loading">
        <p>Redirecting to login...</p>
      </main>
    );
  }

  // Logged in but not authorized
  if (!isAdmin) {
    return (
      <main className="admin-loading">
        <div className="admin-panel">
          <h2>Admin access required</h2>

          <p>
            Your Firebase account is logged in, but it does not
            currently satisfy the admin access checks.
          </p>

          <p>
            Account: {user.email || "No email available"}
          </p>

          <p>
            Expected email: {adminEmail || "Not configured"}
          </p>

          <p>
            Email verified: {user.emailVerified ? "Yes" : "No"}
          </p>

          <Link href="/admin">Back to dashboard</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-dashboard">
      <aside className="admin-sidebar">
        <Link href="/" className="admin-brand">
          <span>devo</span>matic
        </Link>

        <p className="admin-sidebar-label">WORKSPACE</p>

        <Link href="/admin">Dashboard</Link>

        <Link
          href="/admin/blogs"
          className="admin-nav-active"
        >
          Blog management
        </Link>

        <Link href="/admin/settings">Settings</Link>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-eyebrow">DEVOMATIC CMS</p>
            <h1>Manage blogs</h1>
          </div>

          <span className="admin-user">{user.email}</span>
        </header>

        <div className="admin-blog-toolbar">
          <div>
            <p className="admin-eyebrow">CONTENT MANAGEMENT</p>
            <h2>Your articles</h2>
            <p>Manage your Devomatic journal.</p>
          </div>

          <div className="admin-blog-toolbar-actions">
            <button
              type="button"
              onClick={() => void loadBlogs()}
              disabled={loading}
            >
              ↻ Refresh
            </button>

            <Link href="/admin/blogs/new">
              + Create blog
            </Link>
          </div>
        </div>

        <div className="admin-blog-stats">
          <div className="admin-panel">
            <span>Total articles</span>
            <strong>{blogs.length}</strong>
          </div>

          <div className="admin-panel">
            <span>Published</span>
            <strong>{publishedCount}</strong>
          </div>

          <div className="admin-panel">
            <span>Drafts</span>
            <strong>{draftCount}</strong>
          </div>
        </div>

        <div className="admin-blog-filters">
          <input
            type="search"
            placeholder="Search by title or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All articles</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
          </select>
        </div>

        {error && (
          <p className="admin-error">{error}</p>
        )}

        {loading ? (
          <div className="admin-panel">
            Loading articles...
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="admin-panel admin-blog-empty">
            <h3>No articles found</h3>

            <p>
              {blogs.length === 0
                ? "You haven't created any blogs yet."
                : "Try changing your search or filter."}
            </p>

            <Link href="/admin/blogs/new">
              + Create your first blog
            </Link>
          </div>
        ) : (
          <div className="admin-blog-list">
            {filteredBlogs.map((blog) => (
              <article
                className="admin-blog-item"
                key={blog.id}
              >
                <div className="admin-blog-item-content">
                  <div className="admin-blog-item-meta">
                    <span>{blog.category}</span>

                    <span
                      className={
                        blog.status === "published"
                          ? "admin-blog-status published"
                          : "admin-blog-status draft"
                      }
                    >
                      {blog.status}
                    </span>
                  </div>

                  <h3>{blog.title}</h3>

                  <p>{blog.intro}</p>

                  <small>
                    {blog.date || "Date not available"}
                    {blog.slug && ` · /blog/${blog.slug}`}
                  </small>
                </div>

                <div className="admin-blog-item-actions">
                  {blog.status === "published" && blog.slug && (
                    <Link
                      href={`/blog/${blog.slug}`}
                      target="_blank"
                    >
                      View ↗
                    </Link>
                  )}

                  <button
                    type="button"
                    disabled={busyId === blog.id}
                    onClick={() => void toggleStatus(blog)}
                  >
                    {busyId === blog.id
                      ? "Please wait..."
                      : blog.status === "published"
                        ? "Unpublish"
                        : "Publish"}
                  </button>

                  <button
                    type="button"
                    className="admin-blog-delete"
                    disabled={busyId === blog.id}
                    onClick={() => void deleteBlog(blog)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="admin-blog-footer">
          <Link href="/admin">
            ← Back to dashboard
          </Link>

          <span>{filteredBlogs.length} articles shown</span>
        </div>
      </section>
    </main>
  );
}
