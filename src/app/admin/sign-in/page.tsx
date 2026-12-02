"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminLogo } from "@/components/admin";
import { adminApi } from "@/lib/api/admin";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("coordinator@example.com");
  const [password, setPassword] = useState("••••••••••");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    await adminApi.signIn(email, password);
    router.push("/admin");
  }

  return (
    <main className="signin-page">
      <form className="signin-card" onSubmit={onSubmit}>
        <AdminLogo />
        <small style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.4, color: "var(--green)", marginTop: 6 }}>
          INTERNAL OPERATIONS
        </small>
        <h1>Sign in to Operations</h1>
        <p>Use your staff email address to continue.</p>

        <label className="modal-field">
          Email address
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="modal-field">
          Password
          <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>

        <button type="submit" className="btn-primary" style={{ justifyContent: "center", padding: "11px 16px" }} disabled={loading}>
          {loading ? "Signing in…" : "Sign In"}
        </button>

        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 4, fontSize: 12, color: "var(--muted)" }}>
          <span>Trouble signing in? Contact Super Admin</span>
          <span>Internal staff access only. Accounts are managed by the Super Admin.</span>
          <span style={{ color: "#7c5b10", background: "#f8f3e4", padding: "6px 10px", borderRadius: 4 }}>
            Design preview — authentication is not connected.
          </span>
        </div>
      </form>
    </main>
  );
}
