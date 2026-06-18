"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "./../../styles/pages.css";

export default function ArticlesPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);

  /* ================= FETCH ARTICLES ================= */
  const fetchArticles = async () => {
    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/articles");

      if (!res.ok) {
        throw new Error("Failed to fetch articles");
      }

      const data = await res.json();

      setArticles(Array.isArray(data?.data) ? data.data : []);
    } catch (error) {
      console.error("Error fetching articles:", error);
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  /* ================= SAFE TEXT HELPER ================= */
  const safeText = (value) => {
    if (value === null || value === undefined) return "";
    if (typeof value === "object") return value?.name || "";
    return value;
  };

  /* ================= IMAGE HELPER ================= */
  const getImageUrl = (image) => {
    if (!image) return "/placeholder.jpg";

    // if already full URL
    if (image.startsWith("http")) return image;

    return `http://localhost:5000/uploads/articles/${image}`;
  };

  return (
    <>
      {/* HEADER */}
      <section
        className="page-header"
        style={{
          textAlign: "center",
          padding: "100px 20px 60px",
        }}
      >
        <p
          style={{
            color: "var(--primary)",
            fontWeight: 700,
            letterSpacing: "2px",
            textTransform: "uppercase",
            marginBottom: "12px",
          }}
        >
          Editorial Insights
        </p>

        <h1
          className="gradient-text"
          style={{
            fontSize: "52px",
            fontWeight: "900",
            marginBottom: "15px",
          }}
        >
          Articles
        </h1>

        <p
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            fontSize: "17px",
            lineHeight: "1.8",
          }}
        >
          Discover leadership, innovation, technology, global business trends,
          and visionary insights shaping the future.
        </p>
      </section>

      {/* CONTENT */}
      <section
        className="page-container"
        style={{
          padding: "20px 40px 100px",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        {loading ? (
          <p style={{ textAlign: "center", fontSize: "18px" }}>
            Loading articles...
          </p>
        ) : articles.length === 0 ? (
          <div
            className="empty-state"
            style={{
              textAlign: "center",
              padding: "60px 20px",
            }}
          >
            <h2>No Articles Yet</h2>
            <p>Articles will appear here once they are published.</p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "28px",
            }}
          >
            {articles.map((article, index) => (
              <Link
                key={article._id || article.id || index}
                href={`/articles/${article._id || article.id}`}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                <div
                  className="article-card"
                  style={{
                    overflow: "hidden",
                    borderRadius: "14px",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {/* IMAGE */}
                  <img
                    src={getImageUrl(article.featuredImage)}
                    alt={safeText(article.title)}
                    style={{
                      width: "100%",
                      height: "220px",
                      objectFit: "cover",
                    }}
                  />

                  {/* CONTENT */}
                  <div
                    style={{
                      padding: "25px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      flex: 1,
                    }}
                  >
                    {/* TOP */}
                    <div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "18px",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "13px",
                            fontWeight: "700",
                            color: "var(--primary)",
                            textTransform: "uppercase",
                          }}
                        >
                          Article #{index + 1}
                        </span>

                        <span
                          style={{
                            background: "rgba(37,99,235,0.08)",
                            padding: "6px 12px",
                            borderRadius: "20px",
                            fontSize: "13px",
                            fontWeight: "600",
                            color: "var(--primary)",
                          }}
                        >
                          5 min read
                        </span>
                      </div>

                      <h3
                        style={{
                          fontSize: "24px",
                          fontWeight: "700",
                          marginBottom: "15px",
                          lineHeight: "1.4",
                        }}
                      >
                        {safeText(article.title)}
                      </h3>

                      <p
                        style={{
                          lineHeight: "1.8",
                          marginBottom: "20px",
                        }}
                      >
                        {article.summary
                          ? article.summary.slice(0, 140)
                          : "No summary available"}
                      </p>
                    </div>

                    {/* FOOTER */}
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          marginBottom: "18px",
                        }}
                      >
                        <div
                          style={{
                            width: "42px",
                            height: "42px",
                            borderRadius: "50%",
                            background:
                              "linear-gradient(135deg,#2563eb,#7c3aed)",
                          }}
                        />

                        <div>
                          <p style={{ fontWeight: "600" }}>
                            {safeText(article.author) || "Admin"}
                          </p>
                          <small>Senior Editor</small>
                        </div>
                      </div>

                      <div
                        style={{
                          color: "var(--primary)",
                          fontWeight: "700",
                        }}
                      >
                        Read Full Article →
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}