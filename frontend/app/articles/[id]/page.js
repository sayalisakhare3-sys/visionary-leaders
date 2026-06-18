"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function ArticleDetails() {
  const params = useParams();

  const id = Array.isArray(params?.id)
    ? params.id[0]
    : params?.id;

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      fetchArticle();
    }
  }, [id]);

  /* ================= FETCH ARTICLE ================= */
  const fetchArticle = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `http://localhost:5000/api/articles/${id}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch article");
      }

      const data = await response.json();

      if (data?.success && data?.data) {
        setArticle(data.data);
      } else {
        setError("Article not found");
      }
    } catch (error) {
      console.error("Article fetch error:", error);
      setError("Unable to load article");
    } finally {
      setLoading(false);
    }
  };

  /* ================= IMAGE HELPER ================= */
  const getImageUrl = (image) => {
    if (!image) return "/placeholder.jpg";

    if (image.startsWith("http")) return image;

    return `http://localhost:5000/uploads/articles/${image}`;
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
        Loading article...
      </div>
    );
  }

  /* ================= ERROR ================= */
  if (error || !article) {
    return (
      <div
        style={{
          padding: "80px",
          textAlign: "center",
        }}
      >
        <h2>{error || "Article not found"}</h2>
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
          Editorial Insights
        </p>

        <h1
          style={{
            fontSize: "48px",
            fontWeight: "800",
            lineHeight: "1.2",
            marginBottom: "20px",
          }}
        >
          {article.title}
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
          {article.summary ||
            "Explore expert analysis, industry insights, and leadership perspectives."}
        </p>
      </section>

      {/* FEATURE IMAGE */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "20px",
        }}
      >
        <img
          src={getImageUrl(article.featuredImage)}
          alt={article.title || "Article image"}
          style={{
            width: "100%",
            maxHeight: "550px",
            objectFit: "cover",
            borderRadius: "20px",
            boxShadow: "var(--shadow-md)",
          }}
        />
      </div>

      {/* CONTENT */}
      <section
        style={{
          maxWidth: "900px",
          margin: "50px auto",
          padding: "0 20px",
        }}
      >
        {/* AUTHOR */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "40px",
            paddingBottom: "25px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div
            style={{
              width: "55px",
              height: "55px",
              borderRadius: "50%",
              background:
                "linear-gradient(135deg,#2563eb,#7c3aed)",
            }}
          />

          <div>
            <h4
              style={{
                fontSize: "18px",
                fontWeight: "700",
              }}
            >
              {article.author || "Admin"}
            </h4>

            <p
              style={{
                fontSize: "14px",
                color: "var(--muted)",
              }}
            >
              Senior Editor
            </p>
          </div>
        </div>

        {/* ARTICLE CONTENT */}
        <div
          style={{
            fontSize: "19px",
            lineHeight: "2",
            color: "var(--text)",
            whiteSpace: "pre-wrap",
          }}
        >
          {article.content || "No content available."}
        </div>
      </section>
    </>
  );
}