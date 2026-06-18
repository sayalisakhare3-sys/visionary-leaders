"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateNewsPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    summary: "",
    content: "",
    image: "",
    category: "",
    source: "",
  });

  const [loading, setLoading] = useState(false);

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
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/news",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message || "Failed to create news"
        );
      }

      alert("News created successfully ✔");

      // redirect after success
      router.push("/admin/news");
    } catch (error) {
      console.error("Create news error:", error);
      alert(error.message || "Error creating news");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* PAGE TITLE */}
      <h1 className="admin-title">
        Create News
      </h1>

      {/* FORM CARD */}
      <form
        onSubmit={handleSubmit}
        className="admin-form"
      >
        {/* TITLE */}
        <label>News Title</label>
        <input
          type="text"
          name="title"
          placeholder="Enter News Title"
          value={formData.title}
          onChange={handleChange}
          className="admin-input"
          required
        />

        {/* CATEGORY */}
        <label>Category</label>
        <input
          type="text"
          name="category"
          placeholder="Business"
          value={formData.category}
          onChange={handleChange}
          className="admin-input"
        />

        {/* SOURCE */}
        <label>Source</label>
        <input
          type="text"
          name="source"
          placeholder="Reuters"
          value={formData.source}
          onChange={handleChange}
          className="admin-input"
        />

        {/* IMAGE URL */}
        <label>Image URL</label>
        <input
          type="text"
          name="image"
          placeholder="https://example.com/image.jpg"
          value={formData.image}
          onChange={handleChange}
          className="admin-input"
        />

        {/* SUMMARY */}
        <label>Summary</label>
        <textarea
          name="summary"
          placeholder="Short summary of the news..."
          value={formData.summary}
          onChange={handleChange}
          rows={4}
          className="admin-textarea"
          required
        />

        {/* CONTENT */}
        <label>Full Content</label>
        <textarea
          name="content"
          placeholder="Write full news content here..."
          value={formData.content}
          onChange={handleChange}
          rows={10}
          className="admin-textarea"
          required
        />

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="admin-button"
        >
          {loading ? "Creating..." : "Create News"}
        </button>
      </form>
    </div>
  );
}