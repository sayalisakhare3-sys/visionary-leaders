"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

interface Magazine {
  _id: string;
  title: string;
  description: string;
  edition: string;
  coverImage?: string;
  pdfUrl?: string;
  totalViews?: number;
}

export default function MagazineDetailsPage() {
  const params = useParams();

  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const [magazine, setMagazine] = useState<Magazine | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchMagazine();
    }
  }, [id]);

  const fetchMagazine = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(`http://localhost:5000/api/magazines/${id}`);

      if (!res.ok) {
        throw new Error(`HTTP Error ${res.status}`);
      }

      const data = await res.json();

      if (data?.success && data?.data) {
        setMagazine(data.data);
      } else {
        setMagazine(null);
        setError("Magazine not found");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to load magazine");
    } finally {
      setLoading(false);
    }
  };

  /* LOADING */
  if (loading) {
    return (
      <div style={{ padding: "80px", textAlign: "center", fontSize: "18px" }}>
        Loading magazine...
      </div>
    );
  }

  /* ERROR */
  if (error) {
    return (
      <div style={{ padding: "80px", textAlign: "center" }}>
        <h2>{error}</h2>
      </div>
    );
  }

  /* NOT FOUND */
  if (!magazine) {
    return (
      <div style={{ padding: "80px", textAlign: "center" }}>
        <h2>Magazine not found</h2>
      </div>
    );
  }

  return (
    <>
      {/* HERO */}
      <section
        style={{
          padding: "80px 20px 40px",
          textAlign: "center",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            color: "var(--primary)",
            fontWeight: "700",
            textTransform: "uppercase",
            letterSpacing: "1px",
            marginBottom: "15px",
          }}
        >
          Premium Magazine Edition
        </p>

        <h1
          style={{
            fontSize: "48px",
            fontWeight: "800",
            lineHeight: "1.2",
            marginBottom: "20px",
          }}
        >
          {magazine.title}
        </h1>

        <p
          style={{
            color: "var(--muted)",
            fontSize: "17px",
            maxWidth: "700px",
            margin: "0 auto",
            lineHeight: "1.8",
          }}
        >
          {magazine.description}
        </p>
      </section>

      {/* MAIN CONTENT */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "20px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "380px 1fr",
            gap: "50px",
            alignItems: "start",
          }}
        >
          {/* COVER */}
          <div>
            <img
              src={
                magazine.coverImage && magazine.coverImage.trim() !== ""
                  ? magazine.coverImage
                  : "/placeholder-magazine.jpg"
              }
              alt={magazine.title}
              style={{
                width: "100%",
                borderRadius: "20px",
                boxShadow: "var(--shadow-lg)",
              }}
            />
          </div>

          {/* DETAILS */}
          <div>
            <div
              style={{
                display: "flex",
                gap: "15px",
                flexWrap: "wrap",
                marginBottom: "25px",
              }}
            >
              <span
                style={{
                  background: "rgba(37,99,235,0.1)",
                  color: "var(--primary)",
                  padding: "8px 16px",
                  borderRadius: "30px",
                  fontWeight: "600",
                }}
              >
                Edition: {magazine.edition}
              </span>

              <span
                style={{
                  background: "rgba(16,185,129,0.1)",
                  color: "#16a34a",
                  padding: "8px 16px",
                  borderRadius: "30px",
                  fontWeight: "600",
                }}
              >
                {magazine.totalViews || 0} Views
              </span>
            </div>

            <h2 style={{ marginBottom: "20px", fontSize: "30px" }}>
              About This Edition
            </h2>

            <p
              style={{
                fontSize: "18px",
                lineHeight: "2",
                marginBottom: "35px",
                color: "var(--text)",
              }}
            >
              {magazine.description}
            </p>

            {/* ACTION BUTTONS */}
            <div
              style={{
                display: "flex",
                gap: "18px",
                flexWrap: "wrap",
              }}
            >
              <Link
                href={`/magazines/${magazine._id}/read`}
                style={{
                  background: "linear-gradient(90deg,#2563eb,#7c3aed)",
                  color: "#fff",
                  padding: "14px 24px",
                  borderRadius: "10px",
                  fontWeight: "700",
                  textDecoration: "none",
                  boxShadow: "0 8px 20px rgba(37,99,235,0.25)",
                }}
              >
                📖 Read Magazine
              </Link>

              {magazine.pdfUrl && (
                <a
                  href={magazine.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: "#16a34a",
                    color: "#fff",
                    padding: "14px 24px",
                    borderRadius: "10px",
                    fontWeight: "700",
                    textDecoration: "none",
                  }}
                >
                  ⬇ Download PDF
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}