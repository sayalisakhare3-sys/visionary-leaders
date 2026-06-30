"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { uiTranslations } from "@/utils/translations";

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

type Language = "en" | "hi" | "mr" | "fr" | "es" | "de";

export default function NewsDetailsPage() {
  const params = useParams();

  const id = Array.isArray(params?.id)
    ? params.id[0]
    : params?.id;

  const [news, setNews] = useState<News | null>(null);
  const [translatedNews, setTranslatedNews] = useState<News | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [aiSummary, setAiSummary] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(false);

  const [selectedLanguage, setSelectedLanguage] = useState<Language>("en");
  const [translating, setTranslating] = useState(false);

  const t = uiTranslations[selectedLanguage] || uiTranslations.en;

  useEffect(() => {
    if (id) fetchNews();
  }, [id]);

  /* ================= FETCH NEWS ================= */
  const fetchNews = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `http://localhost:5000/api/news/${id}`
      );

      const data = await response.json();

      // ✅ FIX: handle scheduled/unpublished news safely
      if (!data?.success || !data?.data) {
        setNews(null);
        setError("This news is not available yet (it may be scheduled).");
        return;
      }

      setNews(data.data);

      if (data.data.aiSummary) {
        setAiSummary(data.data.aiSummary);
      }
    } catch (error) {
      console.error(error);
      setError("Unable to load news");
    } finally {
      setLoading(false);
    }
  };

  /* ================= SPLIT CONTENT ================= */
  const splitIntoChunks = (text: string, size = 800) => {
    if (!text) return [];

    const chunks = [];
    for (let i = 0; i < text.length; i += size) {
      chunks.push(text.slice(i, i + size));
    }
    return chunks;
  };

  /* ================= TRANSLATE NEWS ================= */
  const translateNews = async () => {
    if (!news) return;

    try {
      setTranslating(true);

      const chunks = splitIntoChunks(news.content || "");
      let translatedContent = "";

      for (const chunk of chunks) {
        const res = await fetch("http://localhost:5000/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            content: chunk,
            targetLang: selectedLanguage,
          }),
        });

        const data = await res.json();

        translatedContent +=
          (data?.translated?.content || chunk) + " ";
      }

      const metaRes = await fetch("http://localhost:5000/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: news.title,
          description: news.category,
          content: news.source,
          targetLang: selectedLanguage,
        }),
      });

      const metaData = await metaRes.json();

      setTranslatedNews({
        ...news,
        title: metaData?.translated?.title || news.title,
        category: metaData?.translated?.description || news.category,
        source: metaData?.translated?.content || news.source,
        content: translatedContent.trim() || news.content,
      });
    } catch (error) {
      console.error("Translation error:", error);
    } finally {
      setTranslating(false);
    }
  };

  const resetTranslation = () => {
    setTranslatedNews(null);
    setSelectedLanguage("en");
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
          headers: { "Content-Type": "application/json" },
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
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSummaryLoading(false);
    }
  };

  const displayNews = translatedNews || news;

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div style={{ padding: "80px", textAlign: "center" }}>
        {t.loading}
      </div>
    );
  }

  /* ================= ERROR / NOT FOUND ================= */
  if (error || !displayNews) {
    return (
      <div style={{ padding: "80px", textAlign: "center" }}>
        <h2>{error || "News not found"}</h2>
        <p style={{ color: "#666", marginTop: "10px" }}>
          This article may be scheduled or not published yet.
        </p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "50px 20px" }}>
      {/* IMAGE */}
      <img
        src={displayNews.image || "/placeholder.jpg"}
        alt={displayNews.title}
        style={{
          width: "100%",
          height: "500px",
          objectFit: "cover",
          borderRadius: "15px",
          marginBottom: "30px",
        }}
      />

      {/* TRANSLATION */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "25px", flexWrap: "wrap" }}>
        <select
          value={selectedLanguage}
          onChange={(e) => setSelectedLanguage(e.target.value as Language)}
        >
          <option value="en">English</option>
          <option value="hi">Hindi</option>
          <option value="mr">Marathi</option>
          <option value="fr">French</option>
          <option value="es">Spanish</option>
          <option value="de">German</option>
        </select>

        <button onClick={translateNews}>
          {translating ? "Translating..." : t.translate}
        </button>

        <button onClick={resetTranslation}>{t.reset}</button>
      </div>

      {/* CATEGORY */}
      <span style={{ color: "#2563eb", fontWeight: "bold" }}>
        {displayNews.category || "General"}
      </span>

      {/* TITLE */}
      <h1 style={{ marginTop: "15px" }}>{displayNews.title}</h1>

      {/* SOURCE */}
      <p style={{ color: "#666" }}>
        {t.source}: {displayNews.source || "Unknown"}
      </p>

      {/* SUMMARY BUTTON */}
      <button onClick={generateSummary} disabled={summaryLoading}>
        {summaryLoading ? "Generating..." : t.newsSummary}
      </button>

      {/* AI SUMMARY */}
      {aiSummary && (
        <div style={{ background: "#f8fafc", padding: "20px", marginTop: "20px" }}>
          <h3>AI Summary</h3>
          <p>{aiSummary}</p>
        </div>
      )}

      {/* CONTENT */}
      <p style={{ whiteSpace: "pre-wrap", marginTop: "20px" }}>
        {displayNews.content}
      </p>
    </div>
  );
}