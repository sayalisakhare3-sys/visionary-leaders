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

type Props = {
  limit?: number;
};

export default function LatestArticles({
  limit = 6,
}: Props) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchArticles();
  }, [limit]);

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

      setArticles(
        limit
          ? fetchedArticles.slice(0, limit)
          : fetchedArticles
      );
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
        padding: "20px 0",
      }}
    >
      {/* VIEW ALL */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "30px",
        }}
      >
        <Link
          href="/articles"
          style={{
            padding: "12px 22px",
            border: "1px solid var(--border)",
            borderRadius: "12px",
            fontWeight: 600,
            background: "var(--card)",
            textDecoration: "none",
            color: "var(--text)",
          }}
        >
          View All →
        </Link>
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
                      border:
                        "1px solid var(--border)",
                      boxShadow: "var(--shadow-sm)",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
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
                            textTransform:
                              "uppercase",
                          }}
                        >
                          Article #{index + 1}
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

                      <h3
                        style={{
                          fontSize: "24px",
                          fontWeight: 700,
                          marginBottom: "16px",
                          lineHeight: "1.4",
                        }}
                      >
                        {article.title || "Untitled"}
                      </h3>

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