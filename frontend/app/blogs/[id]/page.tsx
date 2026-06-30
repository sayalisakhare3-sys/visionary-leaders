"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { uiTranslations } from "@/utils/translations";

type Language = "en" | "hi" | "mr" | "fr" | "es" | "de";

export default function BlogDetailsPage() {
  const params = useParams();
  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const [blog, setBlog] = useState<any>(null);
  const [translatedBlog, setTranslatedBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [aiSummary, setAiSummary] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(false);

  const [selectedLanguage, setSelectedLanguage] = useState<Language>("en");
  const [translating, setTranslating] = useState(false);

  const t = uiTranslations[selectedLanguage] || uiTranslations.en;

  useEffect(() => {
    if (id) fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `http://localhost:5000/api/blogs/${id}`
      );

      const data = await response.json();

      if (data?.success) {
        setBlog(data.data);
      } else {
        setError("Blog not found");
      }
    } catch (err) {
      setError("Unable to load blog");
    } finally {
      setLoading(false);
    }
  };

  const splitContent = (text: string, size = 1000) => {
    const chunks = [];
    for (let i = 0; i < (text || "").length; i += size) {
      chunks.push(text.substring(i, i + size));
    }
    return chunks;
  };

  const translateBlog = async () => {
    if (!blog) return;

    try {
      setTranslating(true);

      const chunks = splitContent(blog.content || "", 1000);

      let translatedContent = "";

      for (const chunk of chunks) {
        const res = await fetch(
          "http://localhost:5000/api/translate",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              content: chunk,
              targetLang: selectedLanguage,
            }),
          }
        );

        const data = await res.json();

        if (data.success) {
          translatedContent += (data?.translated?.content || "") + " ";
        }
      }

      const metaRes = await fetch(
        "http://localhost:5000/api/translate",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: blog.title,
            description: blog.excerpt,
            content: "",
            targetLang: selectedLanguage,
          }),
        }
      );

      const metaData = await metaRes.json();

      setTranslatedBlog({
        ...blog,
        title: metaData?.translated?.title || blog.title,
        excerpt: metaData?.translated?.description || blog.excerpt,
        content: translatedContent || blog.content,
      });
    } catch (err) {
      console.error(err);
    } finally {
      setTranslating(false);
    }
  };

  const resetTranslation = () => {
    setTranslatedBlog(null);
    setSelectedLanguage("en");
  };

  const generateSummary = async () => {
    try {
      setSummaryLoading(true);

      const res = await fetch(
        "http://localhost:5000/api/ai/summarize",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            content: blog.content,
            type: "blog",
          }),
        }
      );

      const data = await res.json();

      if (data?.success) {
        setAiSummary(data.summary);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSummaryLoading(false);
    }
  };

  const getImageUrl = (image?: string) => {
    if (!image) return "/placeholder.jpg";
    if (image.startsWith("http")) return image;
    return image;
  };

  const displayBlog = translatedBlog || blog;

  if (loading) {
    return <div style={{ padding: 80, textAlign: "center" }}>{t.loading}</div>;
  }

  if (error || !displayBlog) {
    return (
      <div style={{ padding: 80, textAlign: "center" }}>
        <h2>{error || "Blog not found"}</h2>
      </div>
    );
  }

  return (
    <>
      <section style={{ padding: "80px 20px 40px", textAlign: "center", maxWidth: 900, margin: "auto" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 15, flexWrap: "wrap" }}>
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

          <button onClick={translateBlog}>
            {translating ? t.loading : t.translate}
          </button>

          <button onClick={resetTranslation}>{t.reset}</button>
        </div>

        <p>Thought Leadership</p>
        <h1>{displayBlog.title}</h1>
        <p>{displayBlog.excerpt}</p>
      </section>

      <img
        src={getImageUrl(displayBlog.image)}
        style={{ width: "100%", maxHeight: 550, objectFit: "cover" }}
      />

      <section style={{ maxWidth: 900, margin: "50px auto", padding: "0 20px" }}>
        <button onClick={generateSummary}>
          {summaryLoading ? t.loading : t.blogSummary}
        </button>

        {aiSummary && <p>{aiSummary}</p>}

        <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.9, fontSize: 18 }}>
          {displayBlog.content}
        </div>
      </section>
    </>
  );
}