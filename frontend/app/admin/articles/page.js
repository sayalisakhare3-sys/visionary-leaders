"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { api } from "@/utils/api";
import { safeText } from "@/utils/normalize";

export default function ArticlesPage() {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchArticles();
  }, []);

  /* ================= FETCH ARTICLES ================= */
  const fetchArticles = async (searchTerm = "") => {
    try {
      setLoading(true);

      const query = searchTerm ? `?search=${encodeURIComponent(searchTerm)}` : "";

      const data = await api(`/articles${query}`);

      setArticles(Array.isArray(data?.data) ? data.data : []);
    } catch (error) {
      console.error("Fetch articles error:", error);
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  /* ================= DELETE ARTICLE ================= */
  const handleDelete = async (id) => {
    const confirmDelete = confirm(
      "Are you sure you want to delete this article?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const data = await api(`/articles/${id}`, {
        method: "DELETE",
      });

      if (!data?.success) {
        alert(data?.message || "Failed to delete article");
        return;
      }

      setArticles((prev) =>
        prev.filter((a) => (a._id || a.id) !== id)
      );

      alert("Article deleted successfully ✔");
    } catch (error) {
      console.error("Delete article error:", error);
      alert("Something went wrong while deleting");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <div>
          <h1 className="admin-title">Articles</h1>
          <p style={{ color: "#64748b", marginTop: "-8px" }}>
            Manage all published articles
          </p>
        </div>

        <Link href="/admin/articles/create">
          <button className="admin-button">+ Create Article</button>
        </Link>
      </div>

      {/* SEARCH */}
      <div className="admin-card">
        <input
          type="text"
          placeholder="Search articles..."
          value={search}
          onChange={(e) => {
            const value = e.target.value;
            setSearch(value);
            fetchArticles(value);
          }}
          className="admin-input"
        />
      </div>

      {/* LOADING */}
      {loading ? (
        <div className="admin-card">
          <p>Loading articles...</p>
        </div>
      ) : articles.length === 0 ? (
        <div className="empty-state">
          <h2>No Articles Found</h2>
          <p>Articles will appear here after publishing.</p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gap: "20px",
            marginTop: "25px",
          }}
        >
          {articles.map((article) => (
            <div
              key={article._id || article.id}
              className="admin-card"
              style={{
                display: "flex",
                gap: "20px",
                alignItems: "flex-start",
              }}
            >
              {/* IMAGE */}
              <img
                src={
                  article.featuredImage
                    ? `http://localhost:5000${article.featuredImage}`
                    : "/placeholder.jpg"
                }
                alt={safeText(article.title)}
                style={{
                  width: "180px",
                  height: "120px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  flexShrink: 0,
                }}
              />

              {/* CONTENT */}
              <div style={{ flex: 1 }}>
                <h2 style={{ fontSize: "22px", marginBottom: "10px" }}>
                  {safeText(article.title)}
                </h2>

                <p>
                  <strong>Category:</strong>{" "}
                  {safeText(article.category?.name || article.category)}
                </p>

                <p>
                  <strong>Author:</strong>{" "}
                  {safeText(article.author?.name || article.author)}
                </p>

                <p
                  style={{
                    marginTop: "12px",
                    color: "#64748b",
                    lineHeight: "1.6",
                  }}
                >
                  {safeText(article.summary)?.slice(0, 180)}
                </p>
              </div>

              {/* ACTIONS */}
              <div>
                <button
                  onClick={() =>
                    handleDelete(article._id || article.id)
                  }
                  disabled={
                    deletingId === (article._id || article.id)
                  }
                  style={{
                    background:
                      deletingId === (article._id || article.id)
                        ? "#fca5a5"
                        : "#ef4444",
                    color: "#fff",
                    border: "none",
                    padding: "12px 18px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "600",
                  }}
                >
                  {deletingId === (article._id || article.id)
                    ? "Deleting..."
                    : "Delete"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}