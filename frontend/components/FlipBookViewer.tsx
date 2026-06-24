"use client";

import { useState, useRef, useEffect } from "react";
import HTMLFlipBook from "react-pageflip";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

interface Props {
  pdfUrl: string;
  title?: string;
  description?: string;
}

export default function FlipBookViewer({
  pdfUrl,
  title,
  description,
}: Props) {
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const [zoom, setZoom] = useState(1);

  const [bookWidth, setBookWidth] = useState(500);
  const [bookHeight, setBookHeight] = useState(700);

  const [summary, setSummary] = useState("");
  const [summaryLoading, setSummaryLoading] =
    useState(false);

  const flipBookRef = useRef<any>(null);

  /* Viewport-fit sizing */
  useEffect(() => {
    const updateSize = () => {
      const screenHeight = window.innerHeight;

      // Fit inside viewport with toolbar/header spacing
      const calculatedHeight = screenHeight - 220;

      // Standard magazine ratio
      const calculatedWidth = calculatedHeight * 0.72;

      setBookHeight(calculatedHeight);
      setBookWidth(calculatedWidth);
    };

    updateSize();

    window.addEventListener("resize", updateSize);

    return () =>
      window.removeEventListener(
        "resize",
        updateSize
      );
  }, []);

  const onDocumentLoadSuccess = ({
    numPages,
  }: {
    numPages: number;
  }) => {
    setNumPages(numPages);
    setLoading(false);
  };

  const onFlip = (e: any) => {
    setCurrentPage(e.data + 1);
  };

  const previousPage = () => {
    flipBookRef.current?.pageFlip()?.flipPrev();
  };

  const nextPage = () => {
    flipBookRef.current?.pageFlip()?.flipNext();
  };

  const zoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.2, 2));
  };

  const zoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.2, 0.8));
  };

  const fullscreen = () => {
    const element =
      document.getElementById(
        "flipbook-container"
      );

    if (
      element &&
      element.requestFullscreen
    ) {
      element.requestFullscreen();
    }
  };

  const generateSummary = async () => {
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
            title: title || "",
            description:
              description || "",
            pdfUrl,
          }),
        }
      );

      const data = await res.json();

      if (data.success) {
        setSummary(data.summary);
      } else {
        setSummary(
          "Failed to generate summary."
        );
      }
    } catch (error) {
      console.error(error);
      setSummary(
        "Failed to generate summary."
      );
    } finally {
      setSummaryLoading(false);
    }
  };

  return (
    <div
      id="flipbook-container"
      style={{
        width: "100%",
        textAlign: "center",
        padding: "20px",
        overflow: "hidden",
      }}
    >
      {/* Controls */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "20px",
        }}
      >
        <button
          onClick={previousPage}
          style={buttonStyle}
        >
          ❮ Previous
        </button>

        <button
          onClick={nextPage}
          style={buttonStyle}
        >
          Next ❯
        </button>

        <button
          onClick={zoomOut}
          style={buttonStyle}
        >
          ➖ Zoom Out
        </button>

        <button
          onClick={zoomIn}
          style={buttonStyle}
        >
          ➕ Zoom In
        </button>

        <button
          onClick={generateSummary}
          style={{
            ...buttonStyle,
            background: "#f59e0b",
          }}
        >
          📝 Summary
        </button>

        <button
          onClick={fullscreen}
          style={{
            ...buttonStyle,
            background: "#7c3aed",
          }}
        >
          ⛶ Fullscreen
        </button>

        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            ...buttonStyle,
            background: "#16a34a",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
          }}
        >
          ⬇ Download PDF
        </a>
      </div>

      {/* Summary */}
      {(summaryLoading || summary) && (
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto 25px",
            padding: "20px",
            background: "#f8fafc",
            border:
              "1px solid #e2e8f0",
            borderRadius: "12px",
            textAlign: "left",
          }}
        >
          <h3
            style={{
              marginBottom: "10px",
            }}
          >
            Magazine Summary
          </h3>

          {summaryLoading ? (
            <p>Generating summary...</p>
          ) : (
            <p>{summary}</p>
          )}
        </div>
      )}

      {/* Page Counter */}
      {!loading && (
        <div
          style={{
            marginBottom: "20px",
            fontSize: "18px",
            fontWeight: "700",
          }}
        >
          Page {currentPage} of{" "}
          {numPages}
        </div>
      )}

      {/* Flipbook */}
      <Document
        file={pdfUrl}
        onLoadSuccess={
          onDocumentLoadSuccess
        }
        loading={
          <h2>Loading Magazine...</h2>
        }
        error={
          <h2>Failed to load PDF</h2>
        }
      >
        {!loading &&
          numPages > 0 && (
            <div
              style={{
                display: "flex",
                justifyContent:
                  "center",
              }}
            >
              <div
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin:
                    "center top",
                  transition:
                    "transform 0.3s ease",
                }}
              >
                <HTMLFlipBook
                  width={bookWidth}
                  height={bookHeight}
                  ref={flipBookRef}
                  onFlip={onFlip}
                  showCover={true}
                  drawShadow={true}
                  flippingTime={900}
                  usePortrait={true}
                  startPage={0}
                  mobileScrollSupport={
                    false
                  }
                  className=""
                  style={{}}
                  minWidth={bookWidth}
                  maxWidth={bookWidth}
                  minHeight={bookHeight}
                  maxHeight={bookHeight}
                  size="fixed"
                  maxShadowOpacity={0.5}
                  autoSize={false}
                  clickEventForward={
                    true
                  }
                  useMouseEvents={true}
                  swipeDistance={30}
                  showPageCorners={true}
                  disableFlipByClick={
                    false
                  }
                  startZIndex={0}
                >
                  {Array.from(
                    {
                      length: numPages,
                    },
                    (_, index) => (
                      <div
                        key={index}
                        style={{
                          width: `${bookWidth}px`,
                          height: `${bookHeight}px`,
                          background:
                            "#fff",
                          display:
                            "flex",
                          justifyContent:
                            "center",
                          alignItems:
                            "center",
                          overflow:
                            "hidden",
                        }}
                      >
                        <Page
                          pageNumber={
                            index + 1
                          }
                          height={
                            bookHeight - 20
                          }
                          renderTextLayer={
                            false
                          }
                          renderAnnotationLayer={
                            false
                          }
                        />
                      </div>
                    )
                  )}
                </HTMLFlipBook>
              </div>
            </div>
          )}
      </Document>
    </div>
  );
}

const buttonStyle = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "10px 18px",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600",
};