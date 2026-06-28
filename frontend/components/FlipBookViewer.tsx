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

  /* SAME WIDTH, SMALLER HEIGHT */
  const [bookWidth, setBookWidth] = useState(500);
  const [bookHeight, setBookHeight] = useState(580);

  useEffect(() => {
    const updateSize = () => {
      if (window.innerWidth < 768) {
        setBookWidth(500);
        setBookHeight(520);
      } else {
        setBookWidth(500);
        setBookHeight(580);
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);

    return () =>
      window.removeEventListener("resize", updateSize);
  }, []);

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
    const el = document.getElementById(
      "magazine-reader"
    );
    el?.requestFullscreen();
  };

  const generateSummary = async () => {
    setSummary("Generating summary...");
  };

  const translatePdf = async () => {
    setTranslatedText("Translated PDF content...");
  };

  return (
    <div className="reader-page">
      {/* BLACK BOX */}
      <div
        id="magazine-reader"
        className="flipbook-black-box"
      >
        {/* TOOLBAR */}
        <div className="flipbook-toolbar">
          <button onClick={prevPage}>⬅</button>

          <button onClick={nextPage}>➡</button>

          <button onClick={zoomIn}>➕</button>

          <button onClick={zoomOut}>➖</button>

          <a href={pdfUrl} target="_blank">
            ⬇
          </a>

          <button onClick={handleFullscreen}>
            ⛶
          </button>

          <div className="flipbook-page-number">
            {currentPage} / {numPages}
          </div>
        </div>

        {/* PDF */}
        <div
          className="flipbook-viewer"
          style={{
            minHeight: `${bookHeight}px`,
          }}
        >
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
                onFlip={onFlip}
                showCover={false}
              >
                {Array.from(
                  { length: numPages },
                  (_, index) => (
                    <div
                      key={index}
                      className="flipbook-page"
                    >
                      <Page
                        pageNumber={index + 1}
                        height={bookHeight}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                      />
                    </div>
                  )
                )}
              </FlipBook>
            </div>
          </Document>
        </div>
      </div>

      {/* BELOW PDF */}
      <div className="bottomSection">
        {/* ACTION BUTTONS */}
        <div className="magazine-bottom-actions">
          <button
            className="summary-btn"
            onClick={generateSummary}
          >
            Generate Summary
          </button>

          <button
            className="translate-btn"
            onClick={translatePdf}
          >
            Translate PDF
          </button>

          <a
            href={pdfUrl}
            target="_blank"
            className="download-btn"
          >
            Download PDF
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
    </div>
  );
}