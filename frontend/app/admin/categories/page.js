"use client";

import { useEffect, useState } from "react";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  // FETCH CATEGORIES
  const fetchCategories = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/categories"
      );

      const data = await response.json();

      setCategories(Array.isArray(data?.data) ? data.data : []);
    } catch (error) {
      console.error("Fetch categories error:", error);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  // HANDLE INPUT
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // CREATE CATEGORY
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/categories",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token || ""}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        alert(result?.message || "Failed to create category");
        return;
      }

      alert("Category Created Successfully ✔");

      setFormData({
        name: "",
        slug: "",
        description: "",
      });

      fetchCategories();
    } catch (error) {
      console.error("Create category error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  // DELETE CATEGORY
  const handleDelete = async (id) => {
    const confirmDelete = confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/categories/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token || ""}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        alert(result?.message || "Failed to delete category");
        return;
      }

      alert("Category deleted successfully ✔");

      // 🔥 FIXED: Prisma uses "id", not "_id"
      setCategories((prev) =>
        prev.filter((cat) => cat.id !== id)
      );
    } catch (error) {
      console.error("Delete category error:", error);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      {/* PAGE TITLE */}
      <h1 className="admin-title">Category Management</h1>

      {/* CREATE FORM */}
      <div className="admin-card">
        <h2 style={{ marginBottom: "20px" }}>
          Create Category
        </h2>

        <form onSubmit={handleSubmit} className="admin-form">
          <input
            type="text"
            name="name"
            placeholder="Category Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="admin-input"
          />

          <input
            type="text"
            name="slug"
            placeholder="category-slug"
            value={formData.slug}
            onChange={handleChange}
            required
            className="admin-input"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="admin-textarea"
          />

          <button
            type="submit"
            disabled={submitting}
            className="admin-button"
          >
            {submitting ? "Creating..." : "Create Category"}
          </button>
        </form>
      </div>

      {/* CATEGORY LIST */}
      <div style={{ marginTop: "35px" }}>
        <h2 style={{ marginBottom: "20px" }}>Categories</h2>

        {loading ? (
          <div className="admin-card">
            <p>Loading categories...</p>
          </div>
        ) : categories.length === 0 ? (
          <div className="empty-state">
            <h2>No Categories Yet</h2>
            <p>Categories will appear here once created.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gap: "20px" }}>
            {categories.map((category) => (
              <div
                key={category.id}
                className="admin-card"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "20px",
                }}
              >
                {/* LEFT */}
                <div>
                  <h3 style={{ fontSize: "22px", marginBottom: "8px" }}>
                    {category.name}
                  </h3>

                  <p style={{ color: "#64748b", marginBottom: "8px" }}>
                    {category.description || "No description"}
                  </p>

                  <small style={{ color: "#94a3b8" }}>
                    slug: {category.slug}
                  </small>
                </div>

                {/* DELETE BUTTON */}
                <button
                  onClick={() => handleDelete(category.id)}
                  disabled={deletingId === category.id}
                  style={{
                    padding: "10px 14px",
                    background:
                      deletingId === category.id ? "#fca5a5" : "#ef4444",
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "600",
                  }}
                >
                  {deletingId === category.id ? "Deleting..." : "Delete"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}