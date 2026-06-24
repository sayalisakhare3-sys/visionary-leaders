"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

interface News {
  id: number;
  title: string;
  summary?: string;
  aiSummary?: string;
  content: string;
  image?: string;
  category?: string;
  source?: string;
  createdAt?: string;
}

export default function NewsDetailsPage() {
  const params = useParams();
  const id = Array.isArray(params?.id)
    ? params.id[0]
    : params?.id;

  const [news, setNews] = useState<News | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [aiSummary, setAiSummary] = useState("");
  const [summaryLoading, setSummaryLoading] =
    useState(false);

  useEffect(() => {
    if (id) {
      fetchNews();
    }
  }, [id]);

  /* ================= FETCH NEWS ================= */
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

        if (data.data.aiSummary) {
          setAiSummary(data.data.aiSummary);
        }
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

  /* ================= AI SUMMARY ================= */
  const generateSummary = async () => {
    if (!news?.content) return;

    try {
      setSummaryLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/ai/summarize",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            content: news.content,
            type: "news",
            id: news.id,
          }),
        }
      );

      const data = await response.json();

      if (data?.success) {
        setAiSummary(data.summary);
      } else {
        alert("Failed to generate summary");
      }
    } catch (error) {
      console.error(error);
      alert("Summary generation failed");
    } finally {
      setSummaryLoading(false);
    }
  };

  /* ================= LOADING ================= */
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

  /* ================= ERROR ================= */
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

      {/* AI SUMMARY BUTTON */}
      <button
        onClick={generateSummary}
        disabled={summaryLoading}
        style={{
          background: "#7c3aed",
          color: "#fff",
          border: "none",
          padding: "12px 20px",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "600",
          marginBottom: "25px",
        }}
      >
        {summaryLoading
          ? "Generating..."
          : "✨ News Summary"}
      </button>

      {/* AI SUMMARY BOX */}
      {aiSummary && (
        <div
          style={{
            background: "#f8fafc",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "30px",
            borderLeft: "4px solid #7c3aed",
          }}
        >
          <h3
            style={{
              marginBottom: "10px",
            }}
          >
            AI Summary
          </h3>

          <p
            style={{
              lineHeight: "1.8",
              color: "#334155",
            }}
          >
            {aiSummary}
          </p>
        </div>
      )}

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