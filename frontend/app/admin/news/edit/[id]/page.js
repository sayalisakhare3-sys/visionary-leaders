"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditNewsPage() {
  const params = useParams();
  const router = useRouter();

  const id = params?.id;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    summary: "",
    content: "",
    image: "",
    category: "",
    source: "",
  });

  /* ================= FETCH NEWS ================= */
  useEffect(() => {
    if (id) fetchNews();
  }, [id]);

  const fetchNews = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `http://localhost:5000/api/news/${id}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch news");
      }

      const data = await response.json();

      if (data?.success && data?.data) {
        const n = data.data;

        setFormData({
          title: n.title || "",
          summary: n.summary || "",
          content: n.content || "",
          image: n.image || "",
          category: n.category || "",
          source: n.source || "",
        });
      } else {
        throw new Error(
          data?.message || "News not found"
        );
      }
    } catch (error) {
      console.error("Fetch news error:", error);
      alert(error.message || "Failed to load news");
    } finally {
      setLoading(false);
    }
  };

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ================= HANDLE SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const response = await fetch(
        `http://localhost:5000/api/news/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message || "Failed to update news"
        );
      }

      alert("News updated successfully ✔");

      router.push("/admin/news");
    } catch (error) {
      console.error("Update news error:", error);
      alert(error.message || "Failed to update news");
    } finally {
      setSaving(false);
    }
  };

  /* ================= LOADING STATE ================= */
  if (loading) {
    return (
      <div style={{ padding: "30px" }}>
        Loading news...
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <h1 style={{ marginBottom: "30px" }}>
        Edit News
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        {/* TITLE */}
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        {/* CATEGORY */}
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          style={inputStyle}
        />

        {/* SOURCE */}
        <input
          type="text"
          name="source"
          placeholder="Source"
          value={formData.source}
          onChange={handleChange}
          style={inputStyle}
        />

        {/* IMAGE */}
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          style={inputStyle}
        />

        {/* SUMMARY */}
        <textarea
          name="summary"
          placeholder="Summary"
          value={formData.summary}
          onChange={handleChange}
          rows={4}
          style={textareaStyle}
        />

        {/* CONTENT */}
        <textarea
          name="content"
          placeholder="Content"
          value={formData.content}
          onChange={handleChange}
          rows={12}
          style={textareaStyle}
        />

        {/* BUTTON */}
        <button
          type="submit"
          disabled={saving}
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            padding: "14px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          {saving ? "Updating..." : "Update News"}
        </button>
      </form>
    </div>
  );
}

/* ================= STYLES ================= */
const inputStyle = {
  padding: "12px",
  border: "1px solid #ddd",
  borderRadius: "8px",
};

const textareaStyle = {
  padding: "12px",
  border: "1px solid #ddd",
  borderRadius: "8px",
};