"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { uiTranslations } from "@/utils/translations";

type Language =
  | "en"
  | "hi"
  | "mr"
  | "fr"
  | "es"
  | "de";

export default function BlogDetailsPage() {
  const params = useParams();

  const id = Array.isArray(params?.id)
    ? params.id[0]
    : params?.id;

  const [blog, setBlog] = useState<any>(null);
  const [translatedBlog, setTranslatedBlog] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [aiSummary, setAiSummary] =
    useState("");

  const [summaryLoading, setSummaryLoading] =
    useState(false);

  const [selectedLanguage, setSelectedLanguage] =
    useState<Language>("en");

  const [translating, setTranslating] =
    useState(false);

  const t =
    uiTranslations[selectedLanguage] ||
    uiTranslations.en;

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
    } catch (error) {
      console.error(error);
      setError("Unable to load blog");
    } finally {
      setLoading(false);
    }
  };

  /* SPLIT CONTENT INTO CHUNKS */
  const splitContent = (
    text: string,
    size = 1000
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

  /* TRANSLATE FULL BLOG */
  const translateBlog = async () => {
    if (!blog) return;

    try {
      setTranslating(true);

      const contentChunks = splitContent(
        blog.content || "",
        1000
      );

      let translatedContent = "";

      for (const chunk of contentChunks) {
        const response = await fetch(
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
          await response.json();

        if (data.success) {
          translatedContent +=
            (data?.translated
              ?.content || "") + " ";
        }
      }

      const metaResponse =
        await fetch(
          "http://localhost:5000/api/translate",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              title: blog.title || "",
              description:
                blog.excerpt || "",
              content: "",
              targetLang:
                selectedLanguage,
            }),
          }
        );

      const metaData =
        await metaResponse.json();

      setTranslatedBlog({
        ...blog,
        title:
          metaData?.translated
            ?.title || blog.title,

        excerpt:
          metaData?.translated
            ?.description ||
          blog.excerpt,

        content:
          translatedContent.trim() ||
          blog.content,
      });
    } catch (error) {
      console.error(
        "Translation error:",
        error
      );
    } finally {
      setTranslating(false);
    }
  };

  const resetTranslation = () => {
    setTranslatedBlog(null);
    setSelectedLanguage("en");
  };

  /* BLOG SUMMARY */
  const generateSummary = async () => {
    try {
      setSummaryLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/ai/summarize",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            content: blog.content,
            type: "blog",
          }),
        }
      );

      const data =
        await response.json();

      if (data?.success) {
        setAiSummary(data.summary);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSummaryLoading(false);
    }
  };

  const getImageUrl = (
    image: string | undefined
  ) => {
    if (!image || image.trim() === "")
      return "/placeholder.jpg";

    if (image.startsWith("http"))
      return image;

    return image;
  };

  const displayBlog =
    translatedBlog || blog;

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

  if (error || !displayBlog) {
    return (
      <div
        style={{
          padding: "80px",
          textAlign: "center",
        }}
      >
        <h2>
          {error || "Blog not found"}
        </h2>
      </div>
    );
  }

  return (
    <>
      <section
        style={{
          padding: "80px 20px 40px",
          textAlign: "center",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        {/* TRANSLATION CONTROLS */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            marginBottom: "25px",
            flexWrap: "wrap",
          }}
        >
          <select
            value={selectedLanguage}
            onChange={(e) =>
              setSelectedLanguage(
                e.target.value as Language
              )
            }
            style={{
              padding: "10px 14px",
              borderRadius: "8px",
              border:
                "1px solid #d1d5db",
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
            onClick={translateBlog}
            style={{
              background: "#2563eb",
              color: "#fff",
              border: "none",
              padding: "10px 18px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            {translating
              ? t.loading
              : t.translate}
          </button>

          <button
            onClick={resetTranslation}
            style={{
              background: "#dc2626",
              color: "#fff",
              border: "none",
              padding: "10px 18px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            {t.reset}
          </button>
        </div>

        <p>Thought Leadership</p>

        <h1>{displayBlog.title}</h1>

        <p>{displayBlog.excerpt}</p>
      </section>

      <img
        src={getImageUrl(
          displayBlog.image
        )}
        alt={displayBlog.title}
        style={{
          width: "100%",
          maxHeight: "550px",
          objectFit: "cover",
        }}
      />

      <section
        style={{
          maxWidth: "900px",
          margin: "50px auto",
          padding: "0 20px",
        }}
      >
        {/* SUMMARY BUTTON */}
        <button
          onClick={generateSummary}
          style={{
            background: "#f59e0b",
            color: "#fff",
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "700",
            marginBottom: "20px",
          }}
        >
          {summaryLoading
            ? t.loading
            : t.blogSummary}
        </button>

        {/* SUMMARY BOX */}
        {aiSummary && (
          <div
            style={{
              background: "#fff7ed",
              padding: "20px",
              borderRadius: "12px",
              marginBottom: "30px",
              border:
                "1px solid #fed7aa",
            }}
          >
            <h3
              style={{
                marginBottom: "10px",
              }}
            >
              {t.blogSummary}
            </h3>
            <p>{aiSummary}</p>
          </div>
        )}

        {/* BLOG CONTENT */}
        <div
          style={{
            whiteSpace: "pre-wrap",
            lineHeight: "1.9",
            fontSize: "18px",
          }}
        >
          {displayBlog.content}
        </div>
      </section>
    </>
  );
}