"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { api } from "@/utils/api";
import { safeText } from "@/utils/normalize";

export default function BlogsAdminPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchBlogs();
  }, []);

  /* ================= FETCH BLOGS ================= */
  const fetchBlogs = async () => {
    try {
      setLoading(true);

      const data = await api("/blogs");

      if (Array.isArray(data?.data)) {
        setBlogs(data.data);
      } else {
        setBlogs([]);
      }
    } catch (error) {
      console.error("FETCH BLOG ERROR:", error);
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  /* ================= DELETE BLOG ================= */
  const deleteBlog = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const data = await api(`/blogs/${id}`, {
        method: "DELETE",
      });

      if (!data?.success) {
        alert(data?.message || "Delete failed");
        return;
      }

      alert("Blog deleted successfully ✔");

      // instant UI update (no refetch needed)
      setBlogs((prev) =>
        prev.filter((blog) => (blog.id || blog._id) !== id)
      );
    } catch (error) {
      console.error("DELETE BLOG ERROR:", error);
      alert(error.message || "Failed to delete blog");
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
        <h1 className="admin-title">Blog Management</h1>

        <Link href="/admin/blogs/create" className="admin-button">
          + Create Blog
        </Link>
      </div>

      {/* LOADING */}
      {loading ? (
        <div className="admin-card">
          <p>Loading blogs...</p>
        </div>
      ) : blogs.length === 0 ? (
        <div className="empty-state">
          <h2>No Blogs Yet</h2>
          <p>Blogs will appear here once created.</p>
        </div>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {blogs.map((blog) => (
              <tr key={blog.id || blog._id}>
                <td>{safeText(blog.title)}</td>
                <td>{safeText(blog.author)}</td>
                <td>{safeText(blog.category)}</td>

                <td>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <Link
                      href={`/admin/blogs/edit/${blog.id || blog._id}`}
                      style={{
                        background: "#f59e0b",
                        color: "#fff",
                        padding: "8px 14px",
                        borderRadius: "8px",
                        textDecoration: "none",
                        fontWeight: "600",
                      }}
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => deleteBlog(blog.id || blog._id)}
                      disabled={deletingId === (blog.id || blog._id)}
                      style={{
                        background:
                          deletingId === (blog.id || blog._id)
                            ? "#fca5a5"
                            : "#dc2626",
                        color: "#fff",
                        border: "none",
                        padding: "8px 14px",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontWeight: "600",
                      }}
                    >
                      {deletingId === (blog.id || blog._id)
                        ? "Deleting..."
                        : "Delete"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}