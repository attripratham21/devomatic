
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { onAuthStateChanged, type User } from "firebase/auth";
import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";
import { getFirebaseAuth, getFirebaseDb } from "@/lib/firebase";

type BlogSection = {
  heading: string;
  content: string;
};

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function CreateBlogPage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("BUSINESS & TECHNOLOGY");
  const [intro, setIntro] = useState("");
  const [sections, setSections] = useState<BlogSection[]>([
    { heading: "", content: "" },
  ]);

  useEffect(() => {
    const auth = getFirebaseAuth();

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      const adminEmail =
        process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase();

      if (
        !currentUser ||
        !adminEmail ||
        currentUser.email?.trim().toLowerCase() !== adminEmail
      ) {
        router.replace("/admin/login");
        setChecking(false);
        return;
      }

      setUser(currentUser);
      setChecking(false);
    });

    return unsubscribe;
  }, [router]);

  function updateSection(
    index: number,
    field: keyof BlogSection,
    value: string
  ) {
    setSections((previous) =>
      previous.map((section, i) =>
        i === index ? { ...section, [field]: value } : section
      )
    );
  }

  function addSection() {
    setSections((previous) => [
      ...previous,
      { heading: "", content: "" },
    ]);
  }

  function removeSection(index: number) {
    setSections((previous) =>
      previous.filter((_, i) => i !== index)
    );
  }

  async function handleSave(
    event: FormEvent<HTMLFormElement>,
    status: "draft" | "published"
  ) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const finalSlug = createSlug(slug || title);

    if (!title.trim() || !finalSlug || !category.trim() || !intro.trim()) {
      setError("Please complete the title, slug, category and introduction.");
      return;
    }

    const validSections = sections.filter(
      (section) => section.heading.trim() || section.content.trim()
    );

    if (
      validSections.length === 0 ||
      validSections.some(
        (section) => !section.heading.trim() || !section.content.trim()
      )
    ) {
      setError("Each content section needs both a heading and content.");
      return;
    }

    if (!user) {
      setError("Admin authentication is required.");
      return;
    }

    setSaving(true);

    try {
      await addDoc(collection(getFirebaseDb(), "blogs"), {
        title: title.trim(),
        slug: finalSlug,
        category: category.trim(),
        intro: intro.trim(),
        sections: validSections.map((section) => [
          section.heading.trim(),
          section.content.trim(),
        ]),
        status,
        author: user.email,
        date: new Date().toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        }),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setSuccess(
        status === "published"
          ? "Blog published successfully."
          : "Blog saved as draft successfully."
      );

      setTimeout(() => {
        router.push("/admin/blogs");
      }, 1000);
    } catch (err) {
      console.error("Blog save error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save blog. Check your Firebase configuration and rules."
      );
    } finally {
      setSaving(false);
    }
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

        <Link href="/admin">Dashboard</Link>
        <Link href="/admin/blogs" className="admin-nav-active">
          Blog management
        </Link>
      </aside>

      <section className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-eyebrow">DEVOMATIC CMS</p>
            <h1>Create blog</h1>
          </div>

          <Link href="/admin/blogs">Back to blogs</Link>
        </header>

        <form className="admin-blog-form" onSubmit={(e) => handleSave(e, "draft")}>
          <div className="admin-welcome">
            <p className="admin-eyebrow">CONTENT MANAGEMENT</p>
            <h2>Write a new article.</h2>
            <p>Create your article and save it as a draft or publish it.</p>
          </div>

          <div className="admin-panel">
            <h3>Basic information</h3>

            <label htmlFor="blog-title">Blog title</label>
            <input
              id="blog-title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setSlug(createSlug(e.target.value));
              }}
              placeholder="Enter your blog title"
              required
            />

            <label htmlFor="blog-slug">URL slug</label>
            <input
              id="blog-slug"
              value={slug}
              onChange={(e) => setSlug(createSlug(e.target.value))}
              placeholder="your-blog-url"
              required
            />
            <small>Example: your-blog-url</small>

            <label htmlFor="blog-category">Category</label>
            <input
              id="blog-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="SEO & AI SEARCH"
              required
            />

            <label htmlFor="blog-intro">Introduction / excerpt</label>
            <textarea
              id="blog-intro"
              value={intro}
              onChange={(e) => setIntro(e.target.value)}
              placeholder="Write a short introduction for your article..."
              rows={4}
              required
            />
          </div>

          <div className="admin-panel">
            <div className="admin-blog-section-heading">
              <div>
                <h3>Article content</h3>
                <p>Add headings and paragraphs to build your article.</p>
              </div>

              <button type="button" onClick={addSection}>
                + Add section
              </button>
            </div>

            {sections.map((section, index) => (
              <div className="admin-blog-content-block" key={index}>
                <div className="admin-blog-section-heading">
                  <h4>Section {index + 1}</h4>

                  {sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSection(index)}
                    >
                      Remove
                    </button>
                  )}
                </div>

                <label htmlFor={`heading-${index}`}>Section heading</label>
                <input
                  id={`heading-${index}`}
                  value={section.heading}
                  onChange={(e) =>
                    updateSection(index, "heading", e.target.value)
                  }
                  placeholder="Enter section heading"
                />

                <label htmlFor={`content-${index}`}>Section content</label>
                <textarea
                  id={`content-${index}`}
                  value={section.content}
                  onChange={(e) =>
                    updateSection(index, "content", e.target.value)
                  }
                  placeholder="Write your article content..."
                  rows={7}
                />
              </div>
            ))}
          </div>

          {error && <p className="admin-error">{error}</p>}
          {success && <p className="admin-success">{success}</p>}

          <div className="admin-blog-actions">
            <button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save as draft"}
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={(e) => {
                const form = e.currentTarget.form;
                if (form) {
                  handleSave(
                    {
                      preventDefault: () => {},
                    } as FormEvent<HTMLFormElement>,
                    "published"
                  );
                }
              }}
            >
              {saving ? "Publishing..." : "Publish blog"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
