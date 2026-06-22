"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateMagazinePage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [edition, setEdition] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [coverImage, setCoverImage] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [featured, setFeatured] = useState(false);

  const [status, setStatus] = useState("DRAFT");
  const [scheduledPublishDate, setScheduledPublishDate] = useState("");

  const [loading, setLoading] = useState(false);

  /* ================= SLUG ================= */
  const generateSlug = (text) =>
    text
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

  /* ================= PREVIEW (ALWAYS ON) ================= */
  const handlePreview = () => {
    if (!title || !description || !edition) {
      alert("Fill Title, Description and Edition first");
      return;
    }

    const previewData = {
      title,
      description,
      edition,
      categoryId,
      featured,
      status,
      scheduledPublishDate,
      coverImage: coverImage
        ? URL.createObjectURL(coverImage)
        : null,
      pdfFile: pdfFile ? pdfFile.name : null,
    };

    localStorage.setItem(
      "magazinePreview",
      JSON.stringify(previewData)
    );

    window.open("/admin/preview/magazine", "_blank");
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login again");
        return;
      }

      if (!title || !edition || !categoryId) {
        alert("Title, Edition and Category are required");
        return;
      }

      if (
        status === "SCHEDULED" &&
        scheduledPublishDate &&
        new Date(scheduledPublishDate) <= new Date()
      ) {
        alert("Schedule date must be in future");
        return;
      }

      const formData = new FormData();

      formData.append("title", title);
      formData.append("slug", generateSlug(title));
      formData.append("description", description);
      formData.append("edition", edition);
      formData.append("categoryId", categoryId);
      formData.append("featured", String(featured));
      formData.append("status", status);

      if (status === "SCHEDULED" && scheduledPublishDate) {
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

      const response = await fetch(
        "http://localhost:5000/api/magazines",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to create magazine"
        );
      }

      alert("Magazine created successfully ✔");

      setTitle("");
      setDescription("");
      setEdition("");
      setCategoryId("");
      setCoverImage(null);
      setPdfFile(null);
      setFeatured(false);
      setStatus("DRAFT");
      setScheduledPublishDate("");

      router.push("/admin/magazines");
    } catch (error) {
      console.error(error);
      alert(error.message || "Something went wrong");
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

        <label>Category ID</label>
        <input
          type="number"
          className="admin-input"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          required
        />

        <label>Cover Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setCoverImage(e.target.files?.[0] || null)
          }
        />

        <label>PDF File</label>
        <input
          type="file"
          accept=".pdf"
          onChange={(e) =>
            setPdfFile(e.target.files?.[0] || null)
          }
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
        <select
          className="admin-select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="DRAFT">Draft</option>
          <option value="SCHEDULED">Scheduled</option>
          <option value="PUBLISHED">Published</option>
        </select>

        {status === "SCHEDULED" && (
          <>
            <label>Schedule Date & Time</label>
            <input
              type="datetime-local"
              value={scheduledPublishDate}
              onChange={(e) =>
                setScheduledPublishDate(e.target.value)
              }
              className="admin-input"
            />
          </>
        )}

        {/* BUTTONS */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            marginTop: "20px",
          }}
        >
          <button
            type="submit"
            className="admin-button"
            disabled={loading}
          >
            {loading ? "Uploading..." : "Upload Magazine"}
          </button>

          {/* ✅ ALWAYS VISIBLE PREVIEW */}
          <button
            type="button"
            onClick={handlePreview}
            style={{
              background: "#f59e0b",
              color: "#fff",
              border: "none",
              padding: "12px 20px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Preview
          </button>
        </div>

      </form>
    </div>
  );
}