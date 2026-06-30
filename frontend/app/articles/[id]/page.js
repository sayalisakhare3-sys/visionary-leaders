"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { uiTranslations } from "@/utils/translations";

export default function ArticleDetails() {
  const params = useParams();

  const id = Array.isArray(params?.id)
    ? params.id[0]
    : params?.id;

  const [article, setArticle] = useState(null);
  const [translatedArticle, setTranslatedArticle] =
    useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [summaryLoading, setSummaryLoading] =
    useState(false);

  const [aiSummary, setAiSummary] =
    useState("");

  const [selectedLanguage, setSelectedLanguage] =
    useState("en");

  const [translating, setTranslating] =
    useState(false);

  const t =
    uiTranslations[selectedLanguage] ||
    uiTranslations.en;

  useEffect(() => {
    if (id) fetchArticle();
  }, [id]);

  /* ================= FETCH ARTICLE ================= */
  const fetchArticle = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `http://localhost:5000/api/articles/${id}`
      );

      const data = await res.json();

      if (
        data.success &&
        data.data
      ) {
        const articleData = data.data;

        const isPublished =
          articleData.status === "PUBLISHED";

        const isScheduledReady =
          articleData.status === "SCHEDULED" &&
          articleData.scheduledPublishDate &&
          new Date(
            articleData.scheduledPublishDate
          ) <= new Date();

        if (
          isPublished ||
          isScheduledReady
        ) {
          setArticle(articleData);

          if (articleData.aiSummary) {
            setAiSummary(
              articleData.aiSummary
            );
          }
        } else {
          setError(
            "Article not available yet"
          );
        }
      } else {
        setError("Article not found");
      }
    } catch (error) {
      setError("Unable to load article");
    } finally {
      setLoading(false);
    }
  };

  /* ================= SPLIT CONTENT ================= */
  const splitContent = (
    text,
    size = 300
  ) => {
    const chunks = [];

    for (
      let i = 0;
      i < text.length;
      i += size
    ) {
      chunks.push(
        text.substring(i, i + size)
      );
    }

    return chunks;
  };

  /* ================= TRANSLATE ARTICLE ================= */
  const translateArticle =
    async () => {
      if (!article) return;

      try {
        setTranslating(true);

        const contentChunks =
          splitContent(
            article.content || ""
          );

        let translatedContent = "";

        for (const chunk of contentChunks) {
          const res = await fetch(
            "http://localhost:5000/api/translate",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              body: JSON.stringify({
                content: chunk,
                targetLang:
                  selectedLanguage,
              }),
            }
          );

          const data =
            await res.json();

          if (data.success) {
            translatedContent +=
              (data.translated
                .content || "") + " ";
          }
        }

        const metaRes = await fetch(
          "http://localhost:5000/api/translate",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              title:
                article.title || "",
              description:
                article.summary || "",
              targetLang:
                selectedLanguage,
            }),
          }
        );

        const metaData =
          await metaRes.json();

        setTranslatedArticle({
          ...article,
          title:
            metaData?.translated
              ?.title || article.title,

          summary:
            metaData?.translated
              ?.description ||
            article.summary,

          content:
            translatedContent.trim() ||
            article.content,
        });
      } catch (error) {
        console.error(error);
      } finally {
        setTranslating(false);
      }
    };

  /* ================= RESET ================= */
  const resetTranslation = () => {
    setTranslatedArticle(null);
    setSelectedLanguage("en");
  };

  /* ================= SUMMARY ================= */
  const handleSummarize =
    async () => {
      try {
        setSummaryLoading(true);

        const res = await fetch(
          "http://localhost:5000/api/ai/summarize",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              content:
                article.content,
              type: "article",
              id: article.id,
            }),
          }
        );

        const data =
          await res.json();

        if (data.success) {
          setAiSummary(data.summary);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setSummaryLoading(false);
      }
    };

  /* ================= IMAGE URL ================= */
  const getImageUrl = (image) => {
    if (!image)
      return "/placeholder.jpg";

    if (image.startsWith("http"))
      return image;

    if (image.startsWith("/uploads")) {
      return `http://localhost:5000${image}`;
    }

    return `http://localhost:5000/uploads/articles/${image}`;
  };

  const displayArticle =
    translatedArticle || article;

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div
        style={{
          padding: "80px",
          textAlign: "center",
        }}
      >
        {t.loading}
      </div>
    );
  }

  /* ================= ERROR ================= */
  if (error || !displayArticle) {
    return (
      <div
        style={{
          padding: "80px",
          textAlign: "center",
        }}
      >
        <h2>
          {error ||
            "Article not found"}
        </h2>
      </div>
    );
  }

  return (
    <>
      {/* HEADER */}
      <section
        style={{
          padding: "80px 20px 40px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "15px",
            justifyContent:
              "center",
            flexWrap: "wrap",
            marginBottom: "20px",
          }}
        >
          <select
            value={selectedLanguage}
            onChange={(e) =>
              setSelectedLanguage(
                e.target.value
              )
            }
            style={{
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <option value="en">
              English
            </option>
            <option value="hi">
              Hindi
            </option>
            <option value="mr">
              Marathi
            </option>
            <option value="fr">
              French
            </option>
            <option value="es">
              Spanish
            </option>
            <option value="de">
              German
            </option>
          </select>

          <button
            onClick={translateArticle}
            style={buttonStyle}
          >
            {translating
              ? "Translating..."
              : t.translate}
          </button>

          <button
            onClick={resetTranslation}
            style={{
              ...buttonStyle,
              background:
                "#dc2626",
            }}
          >
            {t.reset}
          </button>
        </div>

        <p>{t.digitalReader}</p>

        <h1>{displayArticle.title}</h1>

        <p>{displayArticle.summary}</p>
      </section>

      {/* IMAGE */}
      <img
        src={getImageUrl(
          displayArticle.featuredImage
        )}
        alt={displayArticle.title}
        style={{
          width: "100%",
          maxHeight: "550px",
          objectFit: "cover",
        }}
      />

      {/* CONTENT */}
      <section
        style={{
          maxWidth: "900px",
          margin: "50px auto",
          padding: "0 20px",
        }}
      >
        <button
          onClick={handleSummarize}
          style={{
            ...buttonStyle,
            background:
              "#f59e0b",
            marginBottom: "20px",
          }}
        >
          {summaryLoading
            ? "Generating..."
            : t.articleSummary}
        </button>

        {aiSummary && (
          <div
            style={{
              background: "#f8fafc",
              padding: "20px",
              borderRadius: "12px",
              marginBottom: "30px",
              border:
                "1px solid #e2e8f0",
            }}
          >
            <h3>
              {t.articleSummary}
            </h3>
            <p>{aiSummary}</p>
          </div>
        )}

        <div
          style={{
            whiteSpace: "pre-wrap",
            lineHeight: "1.9",
            fontSize: "18px",
          }}
        >
          {displayArticle.content}
        </div>
      </section>
    </>
  );
}

/* ================= BUTTON STYLE ================= */
const buttonStyle = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "10px 18px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
};