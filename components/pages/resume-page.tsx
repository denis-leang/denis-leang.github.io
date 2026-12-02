"use client";

import dynamic from "next/dynamic";
import { Spacer } from "@heroui/spacer";

import { DownloadButton } from "@/components/buttons/download-button";

const PdfViewer = dynamic(() => import("@/components/resume/pdf-viewer"), {
  ssr: false,
});

export default function ResumePageComponent() {
  return (
    <>
      <div className="container mx-auto max-w-7xl pt-16 px-4 flex-grow">
        <div className="flex flex-col items-center">
          <PdfViewer file="/resume/resume.pdf" />
          <Spacer y={5} />
          <DownloadButton
            download="Denis_Leang_Resume.pdf"
            href="/resume/resume.pdf"
            text="Download"
          />
          <Spacer y={5} />
        </div>
      </div>
    </>
  );
}
