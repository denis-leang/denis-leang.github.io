"use client";

import type { Chrono as ChronoType } from "react-chrono";

import React from "react";
import dynamic from "next/dynamic";
import { Image } from "@heroui/image";
import { Spacer } from "@heroui/spacer";

import { Country, CountryFlag } from "../icons/countries-icons";

interface Props {
  timelineContent: {
    alt: string;
    src: string;
    url: string;
    location: string;
    country: Country;
  }[];
  timelineItems: { title: string; cardTitle: string; cardSubtitle: string }[];
}

const Chrono = dynamic(() => import("react-chrono").then((lib) => lib.Chrono), {
  ssr: false,
}) as typeof ChronoType;

export const Timeline = ({ timelineContent, timelineItems }: Props) => {
  return (
    <div className="education-timeline w-full">
      <Chrono
        disableClickOnCircle={true}
        disableToolbar={true}
        items={timelineItems}
        mode="VERTICAL_ALTERNATING"
        theme={{
          primary: "#2D353D",
          secondary: "",
          cardBgColor: "#D8DDE3",
          cardForeColor: "#828B90",
          cardSubtitleColor: "#1F2833",
          cardTitleColor: "#828B90",
          titleColor: "#828B90",
        }}
        timelinePointDimension={12}
        timelinePointShape="diamond"
        useReadMore={false}
      >
        {timelineContent.map((content) => (
          <React.Fragment key={content.url}>
            <a href={content.url} rel="noopener noreferrer" target="_blank">
              <Image
                isZoomed
                alt={content.alt}
                className="object-cover w-full max-w-[400px] h-[200px] sm:h-[230px]"
                src={content.src}
              />
            </a>
            <Spacer y={2} />
            <div className="flex flex-row items-center gap-2">
              <CountryFlag country={content.country} />
              <span className="text-[#131C29]">{content.location}</span>
            </div>
          </React.Fragment>
        ))}
      </Chrono>
    </div>
  );
};
