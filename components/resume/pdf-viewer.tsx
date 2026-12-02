"use client";

import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { Link } from "@heroui/link";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

const MAX_WIDTH = 850;

interface Props {
  file: string;
}

export default function PdfViewer({ file }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number>();
  const [numPages, setNumPages] = useState(0);

  useEffect(() => {
    const element = containerRef.current;

    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.min(entry.contentRect.width, MAX_WIDTH));
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const fallback = (
    <p className="p-8 text-center">
      The resume could not be displayed.{" "}
      <Link className="text-primary-200" href={file} underline="always">
        Open the PDF
      </Link>
    </p>
  );

  return (
    <div ref={containerRef} className="w-full flex justify-center">
      {width ? (
        <Document
          error={fallback}
          file={file}
          loading={<p className="p-16 text-center">Loading resume…</p>}
          onLoadSuccess={({ numPages: pages }) => setNumPages(pages)}
        >
          {Array.from({ length: numPages }, (_, index) => (
            <Page
              key={index}
              className="shadow-lg mb-4"
              pageNumber={index + 1}
              width={width}
            />
          ))}
        </Document>
      ) : null}
    </div>
  );
}
