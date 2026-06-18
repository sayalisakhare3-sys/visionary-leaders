"use client";

import {
  useState,
  useRef,
  useEffect,
} from "react";
import HTMLFlipBook from "react-pageflip";
import {
  Document,
  Page,
  pdfjs,
} from "react-pdf";

import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

// PDF Worker
pdfjs.GlobalWorkerOptions.workerSrc =
  "/pdf.worker.min.mjs";

interface Props {
  pdfUrl: string;
}

export default function FlipBookViewer({
  pdfUrl,
}: Props) {
  const [numPages, setNumPages] =
    useState<number>(0);

  const [currentPage, setCurrentPage] =
    useState<number>(1);

  const [loading, setLoading] =
    useState<boolean>(true);

  const [zoom, setZoom] =
    useState<number>(1);

  const [bookWidth, setBookWidth] =
    useState<number>(500);

  const [bookHeight, setBookHeight] =
    useState<number>(700);

  const flipBookRef = useRef<any>(null);

  // RESPONSIVE BOOK SIZE
  useEffect(() => {
    const updateSize = () => {
      if (window.innerWidth < 768) {
        setBookWidth(320);
        setBookHeight(450);
      } else if (
        window.innerWidth < 1100
      ) {
        setBookWidth(400);
        setBookHeight(580);
      } else {
        setBookWidth(500);
        setBookHeight(700);
      }
    };

    updateSize();

    window.addEventListener(
      "resize",
      updateSize
    );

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
    setZoom((prev) =>
      Math.min(prev + 0.2, 2)
    );
  };

  const zoomOut = () => {
    setZoom((prev) =>
      Math.max(prev - 0.2, 0.8)
    );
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

  return (
    <div
      id="flipbook-container"
      style={{
        width: "100%",
        textAlign: "center",
        padding: "20px",
      }}
    >
      {/* CONTROLS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          flexWrap: "wrap",
          marginBottom: "25px",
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

      {/* PAGE COUNTER */}
      {!loading && (
        <div
          style={{
            marginBottom: "25px",
            fontSize: "18px",
            fontWeight: "700",
          }}
        >
          Page {currentPage} of {numPages}
        </div>
      )}

      {/* PDF */}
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
                overflow: "auto",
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
                  mobileScrollSupport={true}
                  className=""
                  style={{}}
                  minWidth={280}
                  maxWidth={1000}
                  minHeight={400}
                  maxHeight={1500}
                  size="stretch"
                  maxShadowOpacity={0.5}
                  autoSize={true}
                  clickEventForward={true}
                  useMouseEvents={true}
                  swipeDistance={30}
                  showPageCorners={true}
                  disableFlipByClick={false}
                  startZIndex={0}
                >
                  {Array.from(
                    { length: numPages },
                    (_, index) => (
                      <div
                        key={index}
                        className="page"
                        style={{
                          background:
                            "#fff",
                          display: "flex",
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
                          width={bookWidth}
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