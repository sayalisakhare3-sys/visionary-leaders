"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

interface News {
  _id: string;
  title: string;
  summary?: string;
  content: string;
  image?: string;
  category?: string;
  source?: string;
  createdAt?: string;
}

export default function NewsDetailsPage() {
  const params = useParams();

  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const [news, setNews] = useState<News | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      fetchNews();
    }
  }, [id]);

  const fetchNews = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `http://localhost:5000/api/news/${id}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch news");
      }

      const data = await response.json();

      if (data?.success && data?.data) {
        setNews(data.data);
      } else {
        setError("News not found");
      }
    } catch (error) {
      console.error(error);
      setError("Unable to load news");
    } finally {
      setLoading(false);
    }
  };

  /* LOADING */
  if (loading) {
    return (
      <div
        style={{
          padding: "80px",
          textAlign: "center",
        }}
      >
        Loading News...
      </div>
    );
  }

  /* ERROR */
  if (error || !news) {
    return (
      <div
        style={{
          padding: "80px",
          textAlign: "center",
        }}
      >
        <h2>{error || "News not found"}</h2>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "50px 20px",
      }}
    >
      {/* IMAGE */}
      <img
        src={news.image || "/placeholder.jpg"}
        alt={news.title}
        style={{
          width: "100%",
          height: "500px",
          objectFit: "cover",
          borderRadius: "15px",
          marginBottom: "30px",
        }}
      />

      {/* CATEGORY */}
      <span
        style={{
          color: "#2563eb",
          fontWeight: "bold",
          textTransform: "uppercase",
        }}
      >
        {news.category || "General"}
      </span>

      {/* TITLE */}
      <h1
        style={{
          marginTop: "15px",
          marginBottom: "20px",
          fontSize: "32px",
          lineHeight: "1.3",
        }}
      >
        {news.title}
      </h1>

      {/* SOURCE */}
      <p
        style={{
          color: "#666",
          marginBottom: "25px",
        }}
      >
        Source: {news.source || "Unknown"}
      </p>

      {/* CONTENT */}
      <p
        style={{
          fontSize: "18px",
          lineHeight: "1.8",
          whiteSpace: "pre-wrap",
        }}
      >
        {news.content}
      </p>
    </div>
  );
}