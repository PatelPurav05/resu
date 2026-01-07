"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import styles from "./PdfPreview.module.scss";
import { IconButton } from "@/components/ui";
import { 
  ZoomInIcon, 
  ZoomOutIcon, 
  ChevronLeftIcon, 
  ChevronRightIcon,
  DownloadIcon 
} from "@/components/icons";

interface PdfPreviewProps {
  pdfUrl?: string;
  pdfData?: ArrayBuffer | null;
  onDownload?: () => void;
}

// Placeholder while PDF loads
const PdfPlaceholder: React.FC = () => (
  <div className={styles.placeholder}>
    <div className={styles.placeholderContent}>
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
      </svg>
      <p>Compile your LaTeX to see the PDF preview</p>
    </div>
  </div>
);

// Inner component that uses react-pdf
const PdfViewerInner: React.FC<PdfPreviewProps & {
  pageNumber: number;
  setPageNumber: (n: number) => void;
  numPages: number;
  setNumPages: (n: number) => void;
  scale: number;
  setScale: (n: number) => void;
  loading: boolean;
  setLoading: (b: boolean) => void;
  error: string | null;
  setError: (s: string | null) => void;
}> = ({
  pdfUrl,
  pdfData,
  onDownload,
  pageNumber,
  setPageNumber,
  numPages,
  setNumPages,
  scale,
  setScale,
  loading,
  setLoading,
  error,
  setError,
}) => {
  const [PdfComponents, setPdfComponents] = useState<{
    Document: React.ComponentType<any>;
    Page: React.ComponentType<any>;
  } | null>(null);

  useEffect(() => {
    // Dynamically import react-pdf only on client
    const loadPdf = async () => {
      try {
        const { Document, Page, pdfjs } = await import("react-pdf");
        pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
        
        // Import styles
        await import("react-pdf/dist/Page/AnnotationLayer.css");
        await import("react-pdf/dist/Page/TextLayer.css");
        
        setPdfComponents({ Document, Page });
      } catch (err) {
        console.error("Failed to load PDF components:", err);
        setError("Failed to load PDF viewer");
      }
    };
    
    loadPdf();
  }, [setError]);

  const onDocumentLoadSuccess = ({ numPages: pages }: { numPages: number }) => {
    setNumPages(pages);
    setLoading(false);
    setError(null);
  };

  const onDocumentLoadError = (err: Error) => {
    console.error("Error loading PDF:", err);
    setError("Failed to load PDF preview");
    setLoading(false);
  };

  const file = pdfData ? { data: pdfData } : pdfUrl;

  if (!file) {
    return <PdfPlaceholder />;
  }

  if (!PdfComponents) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
        <span>Loading PDF viewer...</span>
      </div>
    );
  }

  const { Document, Page } = PdfComponents;

  return (
    <div className={styles.viewer}>
      {loading && (
        <div className={styles.loading}>
          <div className={styles.spinner} />
          <span>Loading preview...</span>
        </div>
      )}
      {error && (
        <div className={styles.error}>
          <p>{error}</p>
        </div>
      )}
      <Document
        file={file}
        onLoadSuccess={onDocumentLoadSuccess}
        onLoadError={onDocumentLoadError}
        loading={null}
        className={styles.document}
      >
        <Page
          pageNumber={pageNumber}
          scale={scale}
          className={styles.page}
          renderTextLayer={true}
          renderAnnotationLayer={true}
        />
      </Document>
    </div>
  );
};

export const PdfPreview: React.FC<PdfPreviewProps> = ({
  pdfUrl,
  pdfData,
  onDownload,
}) => {
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [scale, setScale] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const goToPrevPage = () => {
    setPageNumber((prev) => Math.max(prev - 1, 1));
  };

  const goToNextPage = () => {
    setPageNumber((prev) => Math.min(prev + 1, numPages));
  };

  const zoomIn = () => {
    setScale((prev) => Math.min(prev + 0.25, 2));
  };

  const zoomOut = () => {
    setScale((prev) => Math.max(prev - 0.25, 0.5));
  };

  const file = pdfData ? { data: pdfData } : pdfUrl;

  if (!file) {
    return <PdfPlaceholder />;
  }

  return (
    <div className={styles.container}>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.toolbarGroup}>
          <IconButton
            label="Previous page"
            variant="ghost"
            size="sm"
            onClick={goToPrevPage}
            disabled={pageNumber <= 1}
          >
            <ChevronLeftIcon />
          </IconButton>
          <span className={styles.pageInfo}>
            {pageNumber} / {numPages || "-"}
          </span>
          <IconButton
            label="Next page"
            variant="ghost"
            size="sm"
            onClick={goToNextPage}
            disabled={pageNumber >= numPages}
          >
            <ChevronRightIcon />
          </IconButton>
        </div>
        <div className={styles.toolbarGroup}>
          <IconButton
            label="Zoom out"
            variant="ghost"
            size="sm"
            onClick={zoomOut}
            disabled={scale <= 0.5}
          >
            <ZoomOutIcon />
          </IconButton>
          <span className={styles.zoomInfo}>{Math.round(scale * 100)}%</span>
          <IconButton
            label="Zoom in"
            variant="ghost"
            size="sm"
            onClick={zoomIn}
            disabled={scale >= 2}
          >
            <ZoomInIcon />
          </IconButton>
        </div>
        {onDownload && (
          <IconButton
            label="Download PDF"
            variant="ghost"
            size="sm"
            onClick={onDownload}
          >
            <DownloadIcon />
          </IconButton>
        )}
      </div>

      {/* PDF Viewer - only render on client */}
      {isMounted ? (
        <PdfViewerInner
          pdfUrl={pdfUrl}
          pdfData={pdfData}
          onDownload={onDownload}
          pageNumber={pageNumber}
          setPageNumber={setPageNumber}
          numPages={numPages}
          setNumPages={setNumPages}
          scale={scale}
          setScale={setScale}
          loading={loading}
          setLoading={setLoading}
          error={error}
          setError={setError}
        />
      ) : (
        <div className={styles.loading}>
          <div className={styles.spinner} />
          <span>Loading PDF viewer...</span>
        </div>
      )}
    </div>
  );
};
