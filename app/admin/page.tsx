
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  onAuthStateChanged,
  signOut,
  type User,
} from "firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase";
import {
  LayoutDashboard,
  FileText,
  Plus,
  LogOut,
  ExternalLink,
  Settings,
} from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const auth = getFirebaseAuth();

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      const adminEmail =
        process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase();

      if (
        !currentUser ||
        !adminEmail ||
        currentUser.email?.toLowerCase() !== adminEmail
      ) {
        if (currentUser) void signOut(auth);
        router.replace("/admin/login");
        setChecking(false);
        return;
      }

      setUser(currentUser);
      setChecking(false);
    });

    return unsubscribe;
  }, [router]);

  async function handleLogout() {
    await signOut(getFirebaseAuth());
    router.replace("/admin/login");
  }

  if (checking || !user) {
    return (
      <main className="admin-loading">
        <p>Checking admin access...</p>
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

        <Link className="admin-nav-active" href="/admin">
          <LayoutDashboard size={18} />
          Dashboard
        </Link>

        <Link href="/admin/blogs">
          <FileText size={18} />
          Blog management
        </Link>

        <Link href="/admin/settings">
          <Settings size={18} />
          Settings
        </Link>

        <button onClick={handleLogout} className="admin-logout">
          <LogOut size={18} />
          Sign out
        </button>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-eyebrow">DEVOMATIC CMS</p>
            <h1>Dashboard</h1>
          </div>

          <span className="admin-user">{user.email}</span>
        </header>

        <div className="admin-welcome">
          <p className="admin-eyebrow">ADMINISTRATION</p>
          <h2>Welcome to your workspace.</h2>
          <p>
            Manage your website content and publish updates from one place.
          </p>
        </div>

        <div className="admin-dashboard-grid">
          <article className="admin-panel">
            <FileText size={25} />
            <h3>Blog management</h3>
            <p>Create, edit and publish articles on your website.</p>

            <button onClick={() => router.push("/admin/blogs")}>
              Manage blogs <ExternalLink size={16} />
            </button>
          </article>

          <article className="admin-panel">
            <Plus size={25} />
            <h3>Create an article</h3>
            <p>Start writing a new article for the Devomatic journal.</p>

            <button onClick={() => router.push("/admin/blogs/new")}>
              Create blog <Plus size={16} />
            </button>
          </article>
        </div>
      </section>
    </main>
  );
}
