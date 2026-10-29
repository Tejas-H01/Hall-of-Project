"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@hallofproject.local");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await signIn("credentials", {
        email: email.trim().toLowerCase(),
        password,
        redirect: false,
      });

      if (res?.error) {
        setError("Invalid curator credentials. Access refused.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #1C120B 0%, #120C07 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
        color: "#E8DDC9",
        position: "relative",
      }}
    >
      {/* Background ornamentation */}
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 30%, rgba(178,138,74,0.06) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: "440px",
          background: "#1E150F",
          border: "2px solid #B28A4A",
          boxShadow: "0 20px 50px rgba(0,0,0,0.8), inset 0 0 30px rgba(178,138,74,0.05)",
          borderRadius: "6px",
          padding: "2.5rem 2rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Museum Insignia */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div
            style={{
              color: "#B28A4A",
              fontSize: "0.75rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              fontFamily: "Inter, sans-serif",
              marginBottom: "0.5rem",
            }}
          >
            ✦ Sanctum Privatum ✦
          </div>
          <h1
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "2.2rem",
              fontWeight: 400,
              color: "#F5EAD4",
              margin: 0,
            }}
          >
            Curator Portal
          </h1>
          <p
            style={{
              fontSize: "0.875rem",
              fontStyle: "italic",
              color: "#C9B48A",
              fontFamily: "Cormorant Garamond, Georgia, serif",
              marginTop: "0.25rem",
            }}
          >
            Authorized access to the permanent collection archives
          </p>
        </div>

        {error && (
          <div
            style={{
              background: "rgba(180, 40, 40, 0.15)",
              border: "1px solid rgba(220, 60, 60, 0.4)",
              color: "#FFB0B0",
              padding: "0.75rem 1rem",
              borderRadius: "4px",
              fontSize: "0.85rem",
              marginBottom: "1.5rem",
              textAlign: "center",
              fontFamily: "Inter, sans-serif",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div>
            <label
              htmlFor="email"
              style={{
                display: "block",
                fontSize: "0.75rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#B28A4A",
                marginBottom: "0.4rem",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Curator Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="form-input"
              style={{
                width: "100%",
                background: "rgba(232, 221, 201, 0.05)",
                border: "1px solid rgba(178,138,74,0.35)",
                color: "#F5EAD4",
                padding: "0.75rem 1rem",
                borderRadius: "4px",
                fontSize: "0.95rem",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              style={{
                display: "block",
                fontSize: "0.75rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#B28A4A",
                marginBottom: "0.4rem",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Vault Key (Password)
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="form-input"
              style={{
                width: "100%",
                background: "rgba(232, 221, 201, 0.05)",
                border: "1px solid rgba(178,138,74,0.35)",
                color: "#F5EAD4",
                padding: "0.75rem 1rem",
                borderRadius: "4px",
                fontSize: "0.95rem",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-gold"
            style={{
              marginTop: "0.5rem",
              padding: "0.85rem",
              fontSize: "0.95rem",
              fontFamily: "Cormorant Garamond, Georgia, serif",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: loading ? "wait" : "pointer",
            }}
          >
            {loading ? "Verifying Seals..." : "Unlock Vault →"}
          </button>
        </form>

        <div
          style={{
            marginTop: "2rem",
            paddingTop: "1.25rem",
            borderTop: "1px solid rgba(178,138,74,0.2)",
            textAlign: "center",
          }}
        >
          <Link
            href="/"
            style={{
              fontSize: "0.8rem",
              color: "#8A7968",
              textDecoration: "none",
              fontFamily: "Inter, sans-serif",
            }}
          >
            ← Return to Public Hall
          </Link>
        </div>
      </div>
    </div>
  );
}
