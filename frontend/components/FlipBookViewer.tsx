"use client";

import { useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "@/styles/magazines.css";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

const FlipBook = HTMLFlipBook as any;

interface Props {
  pdfUrl: string;
  title?: string;
}

export default function FlipBookViewer({
  pdfUrl,
}: Props) {
  const flipBookRef = useRef<any>(null);

  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1);

  const [summary, setSummary] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [rating, setRating] = useState(0);

  const [bookWidth, setBookWidth] = useState(320);
  const [bookHeight, setBookHeight] = useState(480);

  const [autoFlip, setAutoFlip] = useState(false);

  useEffect(() => {
    const updateSize = () => {
      if (window.innerWidth < 768) {
        setBookWidth(150);
        setBookHeight(220);
      } else {
        setBookWidth(320);
        setBookHeight(480);
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);

    return () =>
      window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (autoFlip) {
      interval = setInterval(() => {
        flipBookRef.current?.pageFlip()?.flipNext();
      }, 2500);
    }

    return () => clearInterval(interval);
  }, [autoFlip]);

  const onDocumentLoadSuccess = ({
    numPages,
  }: {
    numPages: number;
  }) => {
    setNumPages(numPages);
  };

  const onFlip = (e: any) => {
    setCurrentPage(e.data + 1);
  };

  const prevPage = () =>
    flipBookRef.current?.pageFlip()?.flipPrev();

  const nextPage = () =>
    flipBookRef.current?.pageFlip()?.flipNext();

  const zoomIn = () =>
    setZoom((prev) => Math.min(prev + 0.2, 2));

  const zoomOut = () =>
    setZoom((prev) => Math.max(prev - 0.2, 0.8));

  const handleFullscreen = () => {
    const el = document.getElementById("magazine-reader");
    el?.requestFullscreen();
  };

  const generateSummary = async () => {
    setSummary("Generating summary...");
  };

  const translatePdf = async () => {
    setTranslatedText("Translated PDF content...");
  };

  const topIconBtn = {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "#2a2a2a",
    color: "#fff",
    cursor: "pointer",
    fontSize: "18px",
    fontWeight: "600",
  };

  const pageCounterStyle = {
    background: "#2a2a2a",
    color: "#fff",
    padding: "10px 18px",
    borderRadius: "999px",
    fontWeight: "700",
    fontSize: "14px",
    minWidth: "90px",
    textAlign: "center" as const,
  };

  const bottomBtn = {
    padding: "14px 24px",
    borderRadius: "999px",
    border: "none",
    background: "#111827",
    color: "#fff",
    fontWeight: "600",
    fontSize: "14px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  };

  return (
    <div className="reader-page">
      <div
        id="magazine-reader"
        style={{
          background: "#1b1b1b",
          minHeight: "100vh",
          width: "100%",
          padding: "0",
        }}
      >
        {/* TOP TOOLBAR */}
        <div
          style={{
            height: "70px",
            background: "#111",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 30px",
            color: "#fff",
            position: "sticky",
            top: 0,
            zIndex: 999,
          }}
        >
          {/* LEFT */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              alignItems: "center",
            }}
          >
            <button onClick={prevPage} style={topIconBtn}>
              ❮
            </button>

            <button onClick={nextPage} style={topIconBtn}>
              ❯
            </button>

            <button onClick={zoomOut} style={topIconBtn}>
              −
            </button>

            <button onClick={zoomIn} style={topIconBtn}>
              +
            </button>
          </div>

          {/* PAGE NUMBER */}
          <div style={pageCounterStyle}>
            {currentPage} / {numPages}
          </div>

          {/* RIGHT */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              alignItems: "center",
            }}
          >
            <button
              onClick={handleFullscreen}
              style={topIconBtn}
            >
              ⛶
            </button>

            <button
              onClick={() =>
                setAutoFlip(!autoFlip)
              }
              style={topIconBtn}
            >
              ⟳
            </button>

            <a
              href={pdfUrl}
              target="_blank"
              style={{
                ...topIconBtn,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ⬇
            </a>
          </div>
        </div>

        {/* VIEWER SECTION */}
<div
  style={{
    minHeight: "700px",
    paddingBottom: "40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    background:
      "linear-gradient(to right, #4a4a4a, #3b3b3b, #4a4a4a)",
  }}
>
          {/* LEFT ARROW */}
          <button
            onClick={prevPage}
            style={{
              position: "absolute",
              left: "30px",
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 100,
              width: "60px",
              height: "120px",
              background: "rgba(255,255,255,0.15)",
              border: "none",
              color: "#fff",
              fontSize: "30px",
              cursor: "pointer",
            }}
          >
            ❮
          </button>

          <Document
            file={pdfUrl}
            onLoadSuccess={onDocumentLoadSuccess}
          >
            <div
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: "center center",
              }}
            >
              <FlipBook
                ref={flipBookRef}
                width={bookWidth}
                height={bookHeight}
                size="fixed"
                minWidth={bookWidth}
                maxWidth={bookWidth}
                minHeight={bookHeight}
                maxHeight={bookHeight}
                drawShadow={true}
                flippingTime={700}
                usePortrait={false}
                startZIndex={0}
                autoSize={false}
                maxShadowOpacity={0.5}
                showCover={false}
                mobileScrollSupport={true}
                onFlip={onFlip}
              >
                {Array.from(
                  { length: numPages },
                  (_, index) => (
                    <div
                      key={index}
                      style={{
                        background: "#fff",
                        overflow: "hidden",
                      }}
                    >
                      <Page
                        pageNumber={index + 1}
                        width={bookWidth}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                      />
                    </div>
                  )
                )}
              </FlipBook>
            </div>
          </Document>

          {/* RIGHT ARROW */}
          <button
            onClick={nextPage}
            style={{
              position: "absolute",
              right: "30px",
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 100,
              width: "60px",
              height: "120px",
              background: "rgba(255,255,255,0.15)",
              border: "none",
              color: "#fff",
              fontSize: "30px",
              cursor: "pointer",
            }}
          >
            ❯
          </button>
        </div>
      </div>

      {/* BOTTOM ACTIONS */}
      <div
        style={{
          display: "flex",
          gap: "16px",
          justifyContent: "center",
          padding: "30px",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={generateSummary}
          style={bottomBtn}
        >
          ✨ Generate Summary
        </button>

        <button
          onClick={translatePdf}
          style={bottomBtn}
        >
          🌍 Translate PDF
        </button>

        <a
          href={pdfUrl}
          target="_blank"
          style={{
            ...bottomBtn,
            textDecoration: "none",
          }}
        >
          ⬇ Download PDF
        </a>
      </div>

      {/* RATING */}
      <div className="magazine-rating-section">
        <h3>Rate this magazine</h3>

        <div className="rating-stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => setRating(star)}
              style={{
                color:
                  star <= rating
                    ? "#f59e0b"
                    : "#d1d5db",
                cursor: "pointer",
                fontSize: "28px",
              }}
            >
              ★
            </span>
          ))}
        </div>
      </div>

      {/* SUMMARY */}
      {summary && (
        <div className="summary-box">
          <h3>Summary</h3>
          <p>{summary}</p>
        </div>
      )}

      {/* TRANSLATION */}
      {translatedText && (
        <div className="translate-box">
          <h3>Translated PDF</h3>
          <p>{translatedText}</p>
        </div>
      )}
    </div>
  );
}