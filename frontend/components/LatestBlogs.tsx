"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import BlogCard from "./BlogCard";

type Blog = {
  _id?: string;
  id?: string;
  title: string;
  summary?: string;
  coverImage?: string;
  author?: string | { name?: string } | null;
  category?: string | { name?: string } | null;
  scheduledAt?: string; // 🔥 IMPORTANT ADDITION
  status?: string;
};

type Props = {
  limit?: number;
  showViewAll?: boolean;
};

export default function LatestBlogs({
  limit,
  showViewAll = true,
}: Props) {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch("http://localhost:5000/api/blogs");

      if (!response.ok) {
        throw new Error(`HTTP Error ${response.status}`);
      }

      const data = await response.json();

      let fetchedBlogs: Blog[] = Array.isArray(data?.data)
        ? data.data
        : Array.isArray(data)
        ? data
        : [];

      // 🚨 FIX 1: FILTER SCHEDULED BLOGS (CRITICAL)
      const now = new Date();

      fetchedBlogs = fetchedBlogs.filter((blog) => {
        if (!blog.scheduledAt) return true; // publish immediately blogs

        return new Date(blog.scheduledAt) <= now; // only show if time passed
      });

      // 🚨 OPTIONAL FIX 2: status check (if you use it)
      fetchedBlogs = fetchedBlogs.filter((blog) => {
        if (!blog.status) return true;
        return blog.status === "PUBLISHED";
      });

      // Limit handling
      setBlogs(limit ? fetchedBlogs.slice(0, limit) : fetchedBlogs);
    } catch (err) {
      console.error("Blog Fetch Error:", err);
      setError("Unable to load blogs");
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [limit]);

  return (
    <section style={{ padding: "20px 0" }}>
      {/* VIEW ALL */}
      {showViewAll && limit && (
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: "30px",
            maxWidth: "1300px",
            marginInline: "auto",
            padding: "0 10px",
          }}
        >
          <Link
            href="/blogs"
            style={{
              padding: "12px 22px",
              border: "1px solid var(--border)",
              borderRadius: "12px",
              fontWeight: 600,
              background: "var(--card)",
              textDecoration: "none",
              color: "var(--text)",
            }}
          >
            View All →
          </Link>
        </div>
      )}

      {/* LOADING */}
      {loading && (
        <p style={{ textAlign: "center", fontSize: "18px", color: "var(--muted)" }}>
          Loading blogs...
        </p>
      )}

      {/* ERROR */}
      {error && !loading && (
        <p style={{ textAlign: "center", color: "red" }}>{error}</p>
      )}

      {/* EMPTY */}
      {!loading && !error && blogs.length === 0 && (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <h3>No blogs available yet</h3>
        </div>
      )}

      {/* BLOG GRID */}
      {!loading && !error && blogs.length > 0 && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "28px",
            maxWidth: "1300px",
            margin: "0 auto",
            padding: "0 10px",
          }}
        >
          {blogs.map((blog, index) => (
            <BlogCard key={blog._id || blog.id || index} blog={blog} />
          ))}
        </div>
      )}
    </section>
  );
}