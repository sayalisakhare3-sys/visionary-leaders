"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import dynamic from "next/dynamic";

const FlipBookViewer = dynamic(
  () => import("../../../../components/FlipBookViewer"),
  { ssr: false }
);

interface Magazine {
  id: number;
  title: string;
  description?: string;
  edition?: string;
  pdfUrl?: string;
  publishDate?: string;
  category?: {
    id: number;
    name: string;
  };
}

export default function ReadMagazinePage() {
  const params = useParams();

  const id =
    typeof params?.id === "string"
      ? params.id
      : Array.isArray(params?.id)
      ? params.id[0]
      : "";

  const [magazine, setMagazine] =
    useState<Magazine | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    if (!id) return;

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

      const data = await res.json();

      if (data.success && data.data) {
        setMagazine(data.data);
      } else {
        setError("Magazine not found");
      }
    } catch (error) {
      console.error(
        "Fetch magazine error:",
        error
      );

      setError(
        "Failed to load magazine"
      );
    } finally {
      setLoading(false);
    }
  };

  /* ================= PDF URL ================= */
  const getPdfUrl = (pdf?: string) => {
    if (!pdf || pdf.trim() === "") {
      return "";
    }

    if (pdf.startsWith("http")) {
      return pdf;
    }

    return `http://localhost:5000${pdf}`;
  };

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "20px",
          fontWeight: "600",
        }}
      >
        Loading Magazine...
      </div>
    );
  }

  /* ================= ERROR ================= */
  if (error) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        <h2>{error}</h2>
      </div>
    );
  }

  /* ================= NOT FOUND ================= */
  if (!magazine) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        Magazine not found
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#f8fafc",
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "30px",
          maxWidth: "900px",
          marginInline: "auto",
        }}
      >
        {/* CATEGORY */}
        {magazine.category?.name && (
          <p
            style={{
              fontSize: "13px",
              fontWeight: "700",
              color: "#2563eb",
              textTransform: "uppercase",
              marginBottom: "10px",
            }}
          >
            {magazine.category.name}
          </p>
        )}

        {/* TITLE */}
        <h1
          style={{
            fontSize: "40px",
            fontWeight: "800",
            marginBottom: "14px",
          }}
        >
          {magazine.title}
        </h1>

        {/* DESCRIPTION */}
        {magazine.description && (
          <p
            style={{
              color: "#64748b",
              lineHeight: "1.8",
              fontSize: "16px",
              marginBottom: "14px",
            }}
          >
            {magazine.description}
          </p>
        )}

        {/* EDITION */}
        {magazine.edition && (
          <p
            style={{
              fontWeight: "600",
              color: "#2563eb",
              marginBottom: "10px",
            }}
          >
            Edition: {magazine.edition}
          </p>
        )}

        {/* PUBLISH DATE */}
        {magazine.publishDate && (
          <p
            style={{
              fontSize: "13px",
              color: "#94a3b8",
            }}
          >
            Published on{" "}
            {new Date(
              magazine.publishDate
            ).toDateString()}
          </p>
        )}
      </div>

      {/* PDF VIEWER */}
      {magazine.pdfUrl ? (
        <FlipBookViewer
          pdfUrl={getPdfUrl(
            magazine.pdfUrl
          )}
          title={magazine.title}
        />
      ) : (
        <div
          style={{
            textAlign: "center",
            padding: "60px",
            background: "#fff",
            borderRadius: "16px",
            border:
              "1px solid #e2e8f0",
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          <h3>No PDF uploaded</h3>
          <p
            style={{
              color: "#64748b",
              marginTop: "10px",
            }}
          >
            This magazine currently has no readable PDF.
          </p>
        </div>
      )}
    </div>
  );
}