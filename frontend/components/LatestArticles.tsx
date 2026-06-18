"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Article = {
  _id?: string;
  id?: string;
  title: string;
  summary?: string;
  author?: string | { name: string };
};

export default function LatestArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        "http://localhost:5000/api/articles"
      );

      if (!res.ok) {
        throw new Error(`HTTP Error ${res.status}`);
      }

      const data = await res.json();

      const fetchedArticles = Array.isArray(data?.data)
        ? data.data
        : Array.isArray(data)
        ? data
        : [];

      setArticles(fetchedArticles.slice(0, 3));
    } catch (err) {
      console.error("Article Fetch Error:", err);
      setError("Unable to load articles");
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      style={{
        padding: "100px 30px",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "60px",
        }}
      >
        <p
          style={{
            color: "var(--primary)",
            fontWeight: 700,
            letterSpacing: "2px",
            marginBottom: "12px",
            textTransform: "uppercase",
          }}
        >
          Editorial Insights
        </p>

        <h2
          className="gradient-text"
          style={{
            fontSize: "44px",
            fontWeight: 800,
          }}
        >
          Latest Articles
        </h2>

        <p
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            fontSize: "17px",
            lineHeight: "1.8",
            color: "var(--muted)",
          }}
        >
          Explore expert opinions, business intelligence,
          leadership stories, and deep analysis shaping
          the future.
        </p>
      </div>

      {/* LOADING */}
      {loading && (
        <p
          style={{
            textAlign: "center",
            fontSize: "18px",
            color: "var(--muted)",
          }}
        >
          Loading articles...
        </p>
      )}

      {/* ERROR */}
      {error && !loading && (
        <p
          style={{
            textAlign: "center",
            color: "red",
          }}
        >
          {error}
        </p>
      )}

      {/* EMPTY */}
      {!loading &&
        !error &&
        articles.length === 0 && (
          <p
            style={{
              textAlign: "center",
              fontSize: "18px",
              color: "var(--muted)",
            }}
          >
            No articles found.
          </p>
        )}

      {/* GRID */}
      {!loading &&
        !error &&
        articles.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(360px,1fr))",
              gap: "28px",
              maxWidth: "1300px",
              margin: "0 auto",
            }}
          >
            {articles.map((article, index) => {
              const authorName =
                typeof article.author === "object"
                  ? article.author.name
                  : article.author || "Admin";

              return (
                <Link
                  key={
                    article._id ||
                    article.id ||
                    index
                  }
                  href={`/articles/${
                    article._id || article.id
                  }`}
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                  }}
                >
                  <div
                    className="article-card"
                    style={{
                      padding: "30px",
                      borderRadius: "22px",
                      background: "var(--card)",
                      border: "1px solid var(--border)",
                      boxShadow: "var(--shadow-sm)",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    {/* TOP */}
                    <div>
                      <div
                        style={{
                          display: "flex",
                          justifyContent:
                            "space-between",
                          alignItems: "center",
                          marginBottom: "20px",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "13px",
                            fontWeight: 700,
                            color: "var(--primary)",
                            textTransform: "uppercase",
                          }}
                        >
                          Feature #{index + 1}
                        </span>

                        <span
                          style={{
                            background:
                              "rgba(37,99,235,0.08)",
                            padding: "6px 12px",
                            borderRadius: "20px",
                            fontSize: "13px",
                            fontWeight: 600,
                            color: "var(--primary)",
                          }}
                        >
                          5 min read
                        </span>
                      </div>

                      {/* TITLE */}
                      <h3
                        style={{
                          fontSize: "24px",
                          fontWeight: 700,
                          marginBottom: "16px",
                          lineHeight: "1.4",
                          color: "var(--text)",
                        }}
                      >
                        {article.title || "Untitled"}
                      </h3>

                      {/* SUMMARY */}
                      <p
                        style={{
                          lineHeight: "1.8",
                          marginBottom: "24px",
                          color: "var(--muted)",
                        }}
                      >
                        {article.summary ||
                          "No summary available"}
                      </p>
                    </div>

                    {/* AUTHOR + CTA */}
                    <div>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "14px",
                          marginBottom: "18px",
                        }}
                      >
                        <div
                          style={{
                            width: "44px",
                            height: "44px",
                            borderRadius: "50%",
                            background:
                              "linear-gradient(135deg,#2563eb,#7c3aed)",
                          }}
                        />

                        <div>
                          <p
                            style={{
                              fontWeight: 700,
                              color: "var(--text)",
                            }}
                          >
                            {authorName}
                          </p>

                          <small
                            style={{
                              color: "var(--muted)",
                            }}
                          >
                            Editorial Team
                          </small>
                        </div>
                      </div>

                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
                          fontWeight: 700,
                          color: "var(--primary)",
                        }}
                      >
                        Read Full Article →
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
    </section>
  );
}