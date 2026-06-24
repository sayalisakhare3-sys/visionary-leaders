"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

interface Magazine {
  id: number;
  title: string;
  description: string;
  edition: string;
  coverImage?: string;
  pdfUrl?: string;
  aiSummary?: string;
}

export default function MagazineDetailsPage() {
  const params = useParams();

  const id = Array.isArray(params?.id)
    ? params.id[0]
    : params?.id;

  const [magazine, setMagazine] =
    useState<Magazine | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] =
    useState<string | null>(null);

  const [summaryLoading, setSummaryLoading] =
    useState(false);

  const [summary, setSummary] = useState("");

  useEffect(() => {
    if (id) {
      fetchMagazine();
    }
  }, [id]);

  /* ================= IMAGE URL FIX ================= */
  const getImageUrl = (image?: string) => {
    if (!image) return "/placeholder-magazine.jpg";

    if (image.startsWith("http")) return image;

    return `http://localhost:5000/uploads/magazines/${image}`;
  };

  /* ================= PDF URL FIX ================= */
  const getPdfUrl = (pdf?: string) => {
    if (!pdf) return "";

    if (pdf.startsWith("http")) return pdf;

    return `http://localhost:5000/uploads/magazines/${pdf}`;
  };

  /* ================= FETCH MAGAZINE ================= */
  const fetchMagazine = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        `http://localhost:5000/api/magazines/${id}`
      );

      if (!res.ok) {
        throw new Error(`HTTP Error ${res.status}`);
      }

      const data = await res.json();

      if (data?.success && data?.data) {
        setMagazine(data.data);

        if (data.data.aiSummary) {
          setSummary(data.data.aiSummary);
        }
      } else {
        setError("Magazine not found");
      }
    } catch (err: any) {
      console.error(err);
      setError(
        err.message || "Failed to load magazine"
      );
    } finally {
      setLoading(false);
    }
  };

  /* ================= GENERATE AI SUMMARY ================= */
  const generateSummary = async () => {
    try {
      if (!magazine) return;

      setSummaryLoading(true);

      const res = await fetch(
        "http://localhost:5000/api/ai/summarize",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            content: magazine.description,
            type: "magazine",
            id: magazine.id,
          }),
        }
      );

      const data = await res.json();

      if (data?.success) {
        setSummary(data.summary);
      } else {
        alert("Failed to generate summary");
      }
    } catch (error) {
      console.error(error);
      alert("Error generating summary");
    } finally {
      setSummaryLoading(false);
    }
  };

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div
        style={{
          padding: "80px",
          textAlign: "center",
          fontSize: "18px",
        }}
      >
        Loading magazine...
      </div>
    );
  }

  /* ================= ERROR ================= */
  if (error || !magazine) {
    return (
      <div
        style={{
          padding: "80px",
          textAlign: "center",
        }}
      >
        <h2>{error || "Magazine not found"}</h2>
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
              src={getImageUrl(magazine.coverImage)}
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
            </div>

            <h2
              style={{
                marginBottom: "20px",
                fontSize: "30px",
              }}
            >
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
                marginBottom: "25px",
              }}
            >
              <Link
                href={`/magazines/${magazine.id}/read`}
                style={{
                  background:
                    "linear-gradient(90deg,#2563eb,#7c3aed)",
                  color: "#fff",
                  padding: "14px 24px",
                  borderRadius: "10px",
                  fontWeight: "700",
                  textDecoration: "none",
                }}
              >
                📖 Read Magazine
              </Link>

              {magazine.pdfUrl && (
                <a
                  href={getPdfUrl(magazine.pdfUrl)}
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

              {/* AI SUMMARY BUTTON */}
              <button
                onClick={generateSummary}
                disabled={summaryLoading}
                style={{
                  background: "#f59e0b",
                  color: "#fff",
                  border: "none",
                  padding: "14px 24px",
                  borderRadius: "10px",
                  fontWeight: "700",
                  cursor: "pointer",
                }}
              >
                {summaryLoading
                  ? "Generating..."
                  : "✨ Magazine Summary"}
              </button>
            </div>

            {/* AI SUMMARY BOX */}
            {summary && (
              <div
                style={{
                  background: "#f8fafc",
                  padding: "20px",
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                  marginTop: "20px",
                }}
              >
                <h3
                  style={{
                    marginBottom: "12px",
                  }}
                >
                  AI Summary
                </h3>

                <p
                  style={{
                    lineHeight: "1.8",
                    color: "#334155",
                  }}
                >
                  {summary}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}