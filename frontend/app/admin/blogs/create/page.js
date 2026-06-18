"use client";

import { useState } from "react";
import { api } from "@/utils/api";

export default function AdminBlogsPage() {
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    image: "",
    author: "",
    category: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const data = await api("/blogs", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      if (data.success) {
        alert("Blog created successfully ✔");

        setFormData({
          title: "",
          excerpt: "",
          content: "",
          image: "",
          author: "",
          category: "",
        });
      } else {
        alert(data.message || "Failed to create blog");
      }
    } catch (error) {
      console.error(error);
      alert(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="admin-title">Create Blog</h1>

      <div className="admin-card">
        <form onSubmit={handleSubmit} className="admin-form">

          <input
            type="text"
            name="title"
            placeholder="Blog Title"
            value={formData.title}
            onChange={handleChange}
            required
            className="admin-input"
          />

          <textarea
            name="excerpt"
            placeholder="Short Excerpt"
            value={formData.excerpt}
            onChange={handleChange}
            required
            rows="4"
            className="admin-textarea"
          />

          <textarea
            name="content"
            placeholder="Blog Content"
            value={formData.content}
            onChange={handleChange}
            required
            rows="12"
            className="admin-textarea"
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            className="admin-input"
          />

          <input
            type="text"
            name="author"
            placeholder="Author Name"
            value={formData.author}
            onChange={handleChange}
            className="admin-input"
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            className="admin-input"
          />

          <button
            type="submit"
            disabled={loading}
            className="admin-button"
            style={{ width: "100%", marginTop: "10px" }}
          >
            {loading ? "Creating..." : "Create Blog"}
          </button>

        </form>
      </div>
    </div>
  );
}