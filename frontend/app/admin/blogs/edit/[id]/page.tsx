"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/utils/api";
import { safeText } from "@/utils/normalize";

export default function EditBlog() {
  const params = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    excerpt: "",
    content: "",
    image: "",
    author: "",
    category: "",
  });

  /* ================= FETCH BLOG ================= */
  useEffect(() => {
    if (params?.id) {
      fetchBlog();
    }
  }, [params?.id]);

  const fetchBlog = async () => {
    try {
      setLoading(true);

      const data = await api(`/blogs/${params.id}`);

      if (data?.success && data?.data) {
        setForm(data.data);
      }
    } catch (err) {
      console.error("Fetch blog error:", err);
      alert("Failed to load blog");
    } finally {
      setLoading(false);
    }
  };

  /* ================= HANDLE CHANGE ================= */
  const handleChange = (e: any) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ================= UPDATE BLOG ================= */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const data = await api(`/blogs/${params.id}`, {
        method: "PUT",
        body: JSON.stringify(form),
      });

      if (data?.success) {
        alert("Blog updated successfully ✔");
        router.push("/admin/blogs");
      } else {
        alert(data?.message || "Update failed");
      }
    } catch (err) {
      console.error("Update blog error:", err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (loading && !form.title) {
    return (
      <div className="admin-card">
        <p>Loading blog...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1 className="admin-title">Edit Blog</h1>

      <form onSubmit={handleSubmit} className="admin-form">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          className="admin-input"
          required
        />

        <textarea
          name="excerpt"
          value={form.excerpt}
          onChange={handleChange}
          placeholder="Excerpt"
          className="admin-textarea"
        />

        <textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          placeholder="Content"
          className="admin-textarea"
        />

        <input
          name="image"
          value={form.image}
          onChange={handleChange}
          placeholder="Image URL"
          className="admin-input"
        />

        <input
          name="author"
          value={form.author}
          onChange={handleChange}
          placeholder="Author"
          className="admin-input"
        />

        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Category"
          className="admin-input"
        />

        <button
          type="submit"
          disabled={loading}
          className="admin-button"
        >
          {loading ? "Updating..." : "Update Blog"}
        </button>
      </form>
    </div>
  );
}