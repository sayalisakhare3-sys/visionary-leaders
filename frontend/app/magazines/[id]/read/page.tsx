"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import dynamic from "next/dynamic";

const FlipBookViewer = dynamic(
  () => import("../../../../components/FlipBookViewer"),
  { ssr: false }
);

interface Magazine {
  _id: string;
  title: string;
  description: string;
  edition: string;
  pdfUrl?: string;
}

export default function ReadMagazinePage() {
  const params = useParams();

  const id = Array.isArray(params?.id)
    ? params.id[0]
    : params?.id;

  const [magazine, setMagazine] =
    useState<Magazine | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const fetchedRef = useRef(false);

  useEffect(() => {
    if (!id || fetchedRef.current) return;

    fetchedRef.current = true;
    fetchMagazine();
  }, [id]);

  /* ================= FETCH MAGAZINE ================= */
  const fetchMagazine = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `http://localhost:5000/api/magazines/${id}`
      );

      if (!res.ok) {
        throw new Error(
          `HTTP Error ${res.status}`
        );
      }

      const data = await res.json();

      if (data?.success && data?.data) {
        setMagazine(data.data);
      } else {
        setError("Magazine not found");
      }
    } catch (err: any) {
      console.error(err);
      setError(
        err.message ||
          "Failed to load magazine"
      );
    } finally {
      setLoading(false);
    }
  };

  /* ================= PDF URL HELPER ================= */
  const getPdfUrl = (
    pdfUrl?: string
  ) => {
    if (!pdfUrl) return "";

    // Full URL already stored
    if (pdfUrl.startsWith("http")) {
      return pdfUrl;
    }

    // If DB stores /uploads path
    if (pdfUrl.startsWith("/uploads")) {
      return `http://localhost:5000${pdfUrl}`;
    }

    // If only filename stored
    return `http://localhost:5000/uploads/magazines/${pdfUrl}`;
  };

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div
        style={{
          padding: "100px",
          textAlign: "center",
          fontSize: "18px",
        }}
      >
        Loading magazine reader...
      </div>
    );
  }

  /* ================= ERROR ================= */
  if (error) {
    return (
      <div
        style={{
          padding: "100px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            marginBottom: "10px",
          }}
        >
          Error
        </h2>

        <p>{error}</p>
      </div>
    );
  }

  /* ================= NOT FOUND ================= */
  if (!magazine) {
    return (
      <div
        style={{
          padding: "100px",
          textAlign: "center",
        }}
      >
        <h2>Magazine not found</h2>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "1500px",
        margin: "0 auto",
        padding: "40px 20px",
      }}
    >
      {/* HEADER */}
      <section
        style={{
          textAlign: "center",
          marginBottom: "50px",
          maxWidth: "900px",
          marginInline: "auto",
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
          Digital Magazine Reader
        </p>

        <h1
          style={{
            fontSize: "44px",
            fontWeight: "800",
            marginBottom: "20px",
            lineHeight: "1.2",
          }}
        >
          {magazine.title}
        </h1>

        <div
          style={{
            display: "inline-flex",
            gap: "12px",
            flexWrap: "wrap",
            marginBottom: "20px",
          }}
        >
          <span
            style={{
              background:
                "rgba(37,99,235,0.1)",
              color:
                "var(--primary)",
              padding: "8px 16px",
              borderRadius: "30px",
              fontWeight: "600",
            }}
          >
            Edition: {magazine.edition}
          </span>
        </div>

        <p
          style={{
            fontSize: "17px",
            lineHeight: "1.8",
            color: "var(--muted)",
          }}
        >
          {magazine.description}
        </p>
      </section>

      {/* PDF VIEWER */}
      {magazine.pdfUrl ? (
        <div
          style={{
            background:
              "var(--card)",
            border:
              "1px solid var(--border)",
            borderRadius: "20px",
            padding: "25px",
            boxShadow:
              "var(--shadow-md)",
          }}
        >
          <FlipBookViewer
            pdfUrl={getPdfUrl(
              magazine.pdfUrl
            )}
            title={magazine.title}
            description={
              magazine.description
            }
          />
        </div>
      ) : (
        <div
          style={{
            textAlign: "center",
            padding: "60px",
            background:
              "var(--card)",
            border:
              "1px solid var(--border)",
            borderRadius: "20px",
          }}
        >
          <h3
            style={{
              marginBottom: "10px",
            }}
          >
            No PDF Available
          </h3>

          <p>
            This magazine does not
            have a PDF uploaded yet.
          </p>
        </div>
      )}
    </div>
  );
}