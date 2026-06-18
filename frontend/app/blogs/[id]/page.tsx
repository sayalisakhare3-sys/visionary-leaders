"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function BlogDetailsPage() {
  const params = useParams();

  const id = Array.isArray(params?.id)
    ? params.id[0]
    : params?.id;

  const [blog, setBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      fetchBlog();
    }
  }, [id]);

  /* ================= FETCH BLOG ================= */
  const fetchBlog = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `http://localhost:5000/api/blogs/${id}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch blog");
      }

      const data = await response.json();

      if (data?.success && data?.data) {
        setBlog(data.data);
      } else {
        setError("Blog not found");
      }
    } catch (error) {
      console.error("Blog fetch error:", error);
      setError("Unable to load blog");
    } finally {
      setLoading(false);
    }
  };

  /* ================= IMAGE HELPER ================= */
  const getImageUrl = (image: string | undefined) => {
    if (!image || image.trim() === "") return "/placeholder.jpg";
    if (image.startsWith("http")) return image;
    return image; // if backend already returns full path
  };

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div
        style={{
          padding: "80px",
          textAlign: "center",
          fontSize: "18px",
        }}
      >
        Loading blog...
      </div>
    );
  }

  /* ================= ERROR ================= */
  if (error || !blog) {
    return (
      <div
        style={{
          padding: "80px",
          textAlign: "center",
        }}
      >
        <h2>{error || "Blog not found"}</h2>
      </div>
    );
  }

  return (
    <>
      {/* HERO SECTION */}
      <section
        style={{
          padding: "80px 20px 40px",
          textAlign: "center",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            color: "var(--primary)",
            fontWeight: "700",
            textTransform: "uppercase",
            letterSpacing: "1px",
            marginBottom: "15px",
          }}
        >
          Thought Leadership
        </p>

        <h1
          style={{
            fontSize: "48px",
            fontWeight: "800",
            lineHeight: "1.2",
            marginBottom: "20px",
          }}
        >
          {blog.title}
        </h1>

        <p
          style={{
            color: "var(--muted)",
            fontSize: "17px",
            maxWidth: "700px",
            margin: "0 auto",
            lineHeight: "1.8",
          }}
        >
          {blog.summary ||
            "Read deep insights, strategies, and perspectives from visionary leaders."}
        </p>
      </section>

      {/* FEATURE IMAGE */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "20px",
        }}
      >
        <img
          src={getImageUrl(blog.coverImage)}
          alt={blog.title || "Blog image"}
          style={{
            width: "100%",
            maxHeight: "550px",
            objectFit: "cover",
            borderRadius: "20px",
            boxShadow: "var(--shadow-md)",
          }}
        />
      </div>

      {/* CONTENT SECTION */}
      <section
        style={{
          maxWidth: "900px",
          margin: "50px auto",
          padding: "0 20px",
        }}
      >
        {/* AUTHOR INFO */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "40px",
            paddingBottom: "25px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div
            style={{
              width: "55px",
              height: "55px",
              borderRadius: "50%",
              background:
                "linear-gradient(135deg,#2563eb,#7c3aed)",
            }}
          />

          <div>
            <h4
              style={{
                fontSize: "18px",
                fontWeight: "700",
              }}
            >
              {blog.author || "Admin"}
            </h4>

            <p
              style={{
                fontSize: "14px",
                color: "var(--muted)",
              }}
            >
              Published Author
            </p>
          </div>
        </div>

        {/* BLOG CONTENT */}
        <div
          style={{
            fontSize: "19px",
            lineHeight: "2",
            color: "var(--text)",
            whiteSpace: "pre-wrap",
          }}
        >
          {blog.content || "No content available."}
        </div>
      </section>
    </>
  );
}