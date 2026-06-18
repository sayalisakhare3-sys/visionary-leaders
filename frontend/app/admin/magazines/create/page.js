"use client";

import { useState } from "react";

export default function CreateMagazinePage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [edition, setEdition] = useState("");
  const [category, setCategory] = useState("");
  const [coverImage, setCoverImage] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [featured, setFeatured] = useState(false);
  const [status, setStatus] = useState("draft");
  const [scheduledPublishDate, setScheduledPublishDate] = useState("");
  const [loading, setLoading] = useState(false);

  const generateSlug = (text) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("title", title);
      formData.append("slug", generateSlug(title));
      formData.append("description", description);
      formData.append("edition", edition);
      formData.append("category", category);
      formData.append("featured", featured);
      formData.append("status", status);

      if (status === "scheduled" && scheduledPublishDate) {
        formData.append(
          "scheduledPublishDate",
          new Date(scheduledPublishDate).toISOString()
        );
      }

      if (coverImage) {
        formData.append("coverImage", coverImage);
      }

      if (pdfFile) {
        formData.append("pdf", pdfFile);
      }

      const res = await fetch("http://localhost:5000/api/magazines", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "Failed to create magazine");
        return;
      }

      alert("Magazine created successfully ✔");

      // reset
      setTitle("");
      setDescription("");
      setEdition("");
      setCategory("");
      setCoverImage(null);
      setPdfFile(null);
      setFeatured(false);
      setStatus("draft");
      setScheduledPublishDate("");
    } catch (error) {
      console.error("Create Magazine Error:", error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto" }}>
      <h1 className="admin-title">Upload New Magazine</h1>

      <form onSubmit={handleSubmit} className="admin-form">
        <label>Magazine Title</label>
        <input
          className="admin-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Description</label>
        <textarea
          className="admin-textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label>Edition</label>
        <input
          className="admin-input"
          value={edition}
          onChange={(e) => setEdition(e.target.value)}
          required
        />

        <label>Category</label>
        <input
          className="admin-input"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <label>Cover Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setCoverImage(e.target.files?.[0] || null)}
        />

        <label>PDF File</label>
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
        />

        <label>
          <input
            type="checkbox"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
          />
          Featured Magazine
        </label>

        <label>Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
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
              onChange={(e) => setScheduledPublishDate(e.target.value)}
            />
          </>
        )}

        <button className="admin-button" disabled={loading}>
          {loading ? "Uploading..." : "Upload Magazine"}
        </button>
      </form>
    </div>
  );
}