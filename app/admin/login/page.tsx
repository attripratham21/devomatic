
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const adminEmail =
        process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim().toLowerCase();

      if (!adminEmail) {
        throw new Error("Admin email is not configured.");
      }

      if (email.trim().toLowerCase() !== adminEmail) {
        throw new Error("You are not authorised as an admin.");
      }

      await signInWithEmailAndPassword(
        getFirebaseAuth(),
        email.trim(),
        password
      );

      router.replace("/admin");
    } catch (err: unknown) {
      const code = (err as { code?: string }).code;

      if (code === "auth/invalid-credential") {
        setError("Incorrect email or password.");
      } else if (code === "auth/too-many-requests") {
        setError("Too many attempts. Try again later.");
      } else {
        setError(
          err instanceof Error ? err.message : "Login failed."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login">
      <div className="admin-login-card">
        <a href="/" className="admin-brand">
          <span>devo</span>matic
        </a>

        <div className="admin-login-icon">🔐</div>

        <p className="admin-eyebrow">RESTRICTED ACCESS</p>
        <h1>Welcome back.</h1>

        <p className="admin-subtitle">
          Sign in to manage your Devomatic website.
        </p>

        <form onSubmit={handleLogin}>
          <label htmlFor="admin-email">Admin email</label>

          <input
            id="admin-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter admin email"
            autoComplete="username"
            required
          />

          <label htmlFor="admin-password">Password</label>

          <input
            id="admin-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            autoComplete="current-password"
            required
          />

          {error && <p className="admin-error">{error}</p>}

          <button
            type="submit"
            className="admin-login-submit"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign in to dashboard"}
          </button>
        </form>

        <p className="admin-login-footer">
          Protected administration · Devomatic
        </p>
      </div>
    </main>
  );
}
