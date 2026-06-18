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
  source?: string;
};

export default function LatestNews() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchNews();
  }, []);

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

      setNews(fetchedNews);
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
        padding: "100px 30px",
        background:
          "linear-gradient(to bottom, transparent, rgba(37,99,235,0.03))",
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
            marginBottom: "10px",
            textTransform: "uppercase",
          }}
        >
          Global Headlines
        </p>

        <h2
          className="gradient-text"
          style={{
            fontSize: "44px",
            fontWeight: 800,
          }}
        >
          Latest News
        </h2>

        <p
          style={{
            maxWidth: "700px",
            margin: "18px auto 0",
            fontSize: "17px",
            color: "var(--muted)",
          }}
        >
          Stay updated with breaking business
          news, market shifts, world events, and
          strategic insights shaping industries.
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
                "repeat(3, 1fr)",
              gap: "28px",
              maxWidth: "1300px",
              margin: "0 auto",
            }}
          >
            {news
              .slice(0, 6)
              .map((item, index) => {
                const categoryName =
                  item.category &&
                  typeof item.category === "object"
                    ? item.category.name || "News"
                    : item.category || "News";

                const authorName =
                  item.author &&
                  typeof item.author === "object"
                    ? item.author.name || "Admin"
                    : item.author || "Admin";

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
                      height: "100%",
                      background: "var(--card)",
                      border:
                        "1px solid var(--border)",
                      boxShadow:
                        "var(--shadow-sm)",
                    }}
                  >
                    {/* IMAGE */}
                    <div
                      style={{
                        height: "240px",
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
                          transition:
                            "transform 0.4s ease",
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
                      {/* TOP */}
                      <div
                        style={{
                          display: "flex",
                          justifyContent:
                            "space-between",
                          alignItems:
                            "center",
                          marginBottom: "14px",
                        }}
                      >
                        <span
                          style={{
                            color:
                              "var(--primary)",
                            fontSize: "13px",
                            fontWeight: "700",
                            textTransform:
                              "uppercase",
                          }}
                        >
                          {categoryName}
                        </span>

                        <span
                          style={{
                            background:
                              "rgba(37,99,235,0.08)",
                            padding: "6px 12px",
                            borderRadius: "20px",
                            fontSize: "12px",
                            fontWeight: "600",
                            color:
                              "var(--primary)",
                          }}
                        >
                          #{index + 1}
                        </span>
                      </div>

                      {/* TITLE */}
                      <h3
                        style={{
                          fontSize: "22px",
                          lineHeight: "1.4",
                          fontWeight: "700",
                          marginBottom: "14px",
                          color: "var(--text)",
                        }}
                      >
                        {item.title}
                      </h3>

                      {/* SUMMARY */}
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

                      {/* AUTHOR */}
                      <div
                        style={{
                          marginBottom: "16px",
                        }}
                      >
                        <small
                          style={{
                            color: "var(--muted)",
                          }}
                        >
                          By {authorName}
                        </small>
                      </div>

                      {/* BUTTON */}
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
                          textDecoration:
                            "none",
                        }}
                      >
                        Read Full News →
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