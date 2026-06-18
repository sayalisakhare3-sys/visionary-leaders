"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function NewsAdminPage() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchNews();
  }, []);

  /* ================= FETCH NEWS ================= */
  const fetchNews = async () => {
    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/news");

      if (!response.ok) {
        throw new Error("Failed to fetch news");
      }

      const data = await response.json();

      const list = Array.isArray(data?.data)
        ? data.data
        : [];

      setNews(list);
    } catch (error) {
      console.error("Fetch news error:", error);
      setNews([]);
    } finally {
      setLoading(false);
    }
  };

  /* ================= DELETE NEWS ================= */
  const deleteNews = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this news?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const response = await fetch(
        `http://localhost:5000/api/news/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok || !data?.success) {
        throw new Error(data?.message || "Delete failed");
      }

      alert("News deleted successfully ✔");

      // SAFE ID HANDLING (Prisma + Mongo support)
      setNews((prev) =>
        prev.filter(
          (item) =>
            (item.id || item._id) !== id
        )
      );
    } catch (error) {
      console.error("Delete news error:", error);
      alert(error.message || "Failed to delete news");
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
          marginBottom: "25px",
        }}
      >
        <h1 className="admin-title">
          News Management
        </h1>

        <Link href="/admin/news/create">
          <button className="admin-button">
            + Create News
          </button>
        </Link>
      </div>

      {/* EMPTY STATE */}
      {!loading && news.length === 0 && (
        <div className="empty-state">
          <h2>No News Found</h2>
          <p>
            News articles will appear here after publishing.
          </p>
        </div>
      )}

      {/* LOADING */}
      {loading ? (
        <div className="admin-card">
          <p>Loading news...</p>
        </div>
      ) : (
        news.length > 0 && (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Source</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {news.map((item) => {
                const id = item.id || item._id;

                return (
                  <tr key={id}>
                    <td>
                      {item.title || "Untitled"}
                    </td>

                    <td>
                      {item.category || "N/A"}
                    </td>

                    <td>
                      {item.source || "N/A"}
                    </td>

                    <td>
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>

                    <td>
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                        }}
                      >
                        <Link href={`/admin/news/edit/${id}`}>
                          <button
                            style={{
                              background: "#16a34a",
                              color: "#fff",
                              border: "none",
                              padding: "8px 12px",
                              borderRadius: "6px",
                              cursor: "pointer",
                            }}
                          >
                            Edit
                          </button>
                        </Link>

                        <button
                          onClick={() => deleteNews(id)}
                          disabled={deletingId === id}
                          style={{
                            background:
                              deletingId === id
                                ? "#fca5a5"
                                : "#dc2626",
                            color: "#fff",
                            border: "none",
                            padding: "8px 12px",
                            borderRadius: "6px",
                            cursor: "pointer",
                          }}
                        >
                          {deletingId === id
                            ? "Deleting..."
                            : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )
      )}
    </div>
  );
}