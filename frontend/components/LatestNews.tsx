"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type NewsItem = {
  _id?: string;
  id?: string;
  title: string;
  summary?: string;
  image?: string;
  category?: string | { name?: string } | null;
  author?: string | { name?: string } | null;
};

type Props = {
  limit?: number;
  showViewAll?: boolean;
};

export default function LatestNews({
  limit,
  showViewAll = true,
}: Props) {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchNews();
  }, [limit]);

  const fetchNews = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/news"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch news");
      }

      const data = await response.json();

      const fetchedNews = Array.isArray(data?.data)
        ? data.data
        : Array.isArray(data)
        ? data
        : [];

      setNews(
        limit
          ? fetchedNews.slice(0, limit)
          : fetchedNews
      );
    } catch (error) {
      console.error("News Fetch Error:", error);
      setError("Failed to load news");
      setNews([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      style={{
        padding: "60px 20px",
        maxWidth: "1400px",
        margin: "0 auto",
      }}
    >
      {/* HEADER */}
      {showViewAll && (
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: "30px",
          }}
        >
          <Link
            href="/news"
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
      )}

      {/* LOADING */}
      {loading && (
        <p
          style={{
            textAlign: "center",
            fontSize: "18px",
            color: "var(--muted)",
          }}
        >
          Loading news...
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
        news.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "40px",
            }}
          >
            <h3>No news available yet</h3>
          </div>
        )}

      {/* NEWS GRID */}
      {!loading &&
        !error &&
        news.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(3, minmax(0, 1fr))",
              gap: "28px",
              maxWidth: "1300px",
              margin: "0 auto",
            }}
          >
            {news.map((item, index) => {
              const categoryName =
                item.category &&
                typeof item.category === "object"
                  ? item.category.name || "News"
                  : item.category || "News";

              return (
                <div
                  key={
                    item._id ||
                    item.id ||
                    index
                  }
                  className="card"
                  style={{
                    borderRadius: "18px",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    background: "var(--card)",
                    border:
                      "1px solid var(--border)",
                    boxShadow:
                      "var(--shadow-sm)",
                    minHeight: "450px",
                  }}
                >
                  {/* IMAGE */}
                  <div
                    style={{
                      height: "220px",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={
                        item.image &&
                        item.image.trim() !== ""
                          ? item.image
                          : "/placeholder.jpg"
                      }
                      alt={item.title}
                      onError={(e) => {
                        e.currentTarget.src =
                          "/placeholder.jpg";
                      }}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>

                  {/* CONTENT */}
                  <div
                    style={{
                      padding: "24px",
                      display: "flex",
                      flexDirection: "column",
                      flexGrow: 1,
                    }}
                  >
                    <span
                      style={{
                        color: "var(--primary)",
                        fontSize: "13px",
                        fontWeight: "700",
                        textTransform: "uppercase",
                        marginBottom: "12px",
                      }}
                    >
                      {categoryName}
                    </span>

                    <h3
                      style={{
                        fontSize: "22px",
                        lineHeight: "1.4",
                        fontWeight: "700",
                        marginBottom: "14px",
                      }}
                    >
                      {item.title}
                    </h3>

                    <p
                      style={{
                        flexGrow: 1,
                        lineHeight: "1.7",
                        marginBottom: "20px",
                        color: "var(--muted)",
                      }}
                    >
                      {item.summary ||
                        "No summary available"}
                    </p>

                    <Link
                      href={`/news/${
                        item._id || item.id
                      }`}
                      style={{
                        display: "inline-block",
                        background:
                          "var(--primary)",
                        color: "#fff",
                        padding: "12px 18px",
                        borderRadius: "10px",
                        fontWeight: "600",
                        width: "fit-content",
                        textDecoration: "none",
                      }}
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
    </section>
  );
}