"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { api } from "@/utils/api";

export default function CreateArticlePage() {
  const router = useRouter();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState("draft");
  const [scheduledPublishDate, setScheduledPublishDate] = useState("");

  const [featuredImage, setFeaturedImage] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    summary: "",
    authorId: "",
    categoryId: "",
    content: "",
    seoTitle: "",
    seoDescription: "",
    tags: "",
    featured: false,
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  /* ================= FETCH CATEGORIES ================= */
  const fetchCategories = async () => {
    try {
      const data = await api("/categories");

      const list = Array.isArray(data?.data)
        ? data.data
        : [];

      setCategories(list);
    } catch (error) {
      console.error("Categories fetch error:", error);
      setCategories([]);
    }
  };

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  /* ================= SUBMIT ARTICLE ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const token =
        typeof window !== "undefined"
          ? localStorage.getItem("token")
          : null;

      if (!token) {
        alert("Please login again");
        router.push("/login");
        return;
      }

      const articleData = new FormData();

      /* append normal fields */
      Object.entries(formData).forEach(([key, value]) => {
        if (key === "tags") {
          articleData.append(
            "tags",
            JSON.stringify(
              value
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean)
            )
          );
        } else {
          articleData.append(key, value);
        }
      });

      /* status handling */
      articleData.append("status", status);

      if (status === "scheduled") {
        articleData.append(
          "scheduledPublishDate",
          scheduledPublishDate
        );
      }

      /* image upload */
      if (featuredImage) {
        articleData.append("featuredImage", featuredImage);
      }

      /* API CALL (IMPORTANT FIX) */
      const data = await api("/articles", {
        method: "POST",
        body: articleData,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!data?.success) {
        alert(data?.message || "Failed to create article");
        return;
      }

      alert("Article created successfully ✔");
      router.push("/admin/articles");
    } catch (error) {
      console.error("Create article error:", error);
      alert(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="admin-title">Create Article</h1>

      <form onSubmit={handleSubmit} className="admin-form">
        <label>Title</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="admin-input"
          required
        />

        <label>Slug</label>
        <input
          name="slug"
          value={formData.slug}
          onChange={handleChange}
          className="admin-input"
          required
        />

        <label>Summary</label>
        <textarea
          name="summary"
          value={formData.summary}
          onChange={handleChange}
          className="admin-textarea"
          required
        />

        <label>Author ID</label>
        <input
          name="authorId"
          value={formData.authorId}
          onChange={handleChange}
          className="admin-input"
          required
        />

        <label>Category</label>
        <select
          name="categoryId"
          value={formData.categoryId}
          onChange={handleChange}
          className="admin-select"
          required
        >
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c.id || c._id} value={c.id || c._id}>
              {c.name}
            </option>
          ))}
        </select>

        <label>Content</label>
        <textarea
          rows="10"
          name="content"
          value={formData.content}
          onChange={handleChange}
          className="admin-textarea"
          required
        />

        <label>Featured Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setFeaturedImage(e.target.files?.[0] || null)
          }
        />

        <label>SEO Title</label>
        <input
          name="seoTitle"
          value={formData.seoTitle}
          onChange={handleChange}
          className="admin-input"
        />

        <label>SEO Description</label>
        <textarea
          name="seoDescription"
          value={formData.seoDescription}
          onChange={handleChange}
          className="admin-textarea"
        />

        <label>Tags</label>
        <input
          name="tags"
          value={formData.tags}
          onChange={handleChange}
          className="admin-input"
        />

        <label>Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="admin-select"
        >
          <option value="draft">Draft</option>
          <option value="scheduled">Scheduled</option>
          <option value="published">Published</option>
        </select>

        {status === "scheduled" && (
          <>
            <label>Schedule Date</label>
            <input
              type="datetime-local"
              value={scheduledPublishDate}
              onChange={(e) =>
                setScheduledPublishDate(e.target.value)
              }
            />
          </>
        )}

        <button
          type="submit"
          disabled={loading}
          className="admin-button"
        >
          {loading ? "Creating..." : "Create Article"}
        </button>
      </form>
    </div>
  );
}