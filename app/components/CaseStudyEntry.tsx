import React from "react";
import Image from "next/image";
import Link from "next/link";
import styled, { css } from "styled-components";

export interface CaseStudy {
  company: string;
  title: string;
  subtitle?: string;
  href: string;
  external: boolean;
  thumbnail?: { src: string; width: number; height: number };
}

export const caseStudies = {
  limitless: {
    company: "Meta / Limitless",
    title: "Hello\u00A0Pendant, are\u00A0you listening?",
    subtitle: "Fixing trust by surfacing clear recording state and controls",
    href: "/work/limitless-recording",
    external: false,
    thumbnail: {
      src: "/case-studies/limitless-recording/cover/pendant.png",
      width: 807,
      height: 1015,
    },
  },
  bubbles: {
    company: "Bubbles",
    title: "Name your Bubble",
    subtitle: "Encouraging TLDRs for async conversations",
    href: "/work/bubbles-titles",
    external: false,
  },
  cambly: {
    company: "Cambly",
    title: "Aha, that's why I'm here",
    subtitle: "Increasing free-trial conversion by asking the right questions",
    href: "https://informal-music-255821.framer.app/cambly-onboarding",
    external: true,
  },
} satisfies Record<string, CaseStudy>;

const CaseStudyEntry: React.FC<{
  study: CaseStudy;
  darkmode: boolean;
  eyebrow?: string;
  media?: React.ReactNode;
  mediaStartTime?: number;
  largeMedia?: boolean;
}> = ({
  study: { company, title, subtitle, href, external, thumbnail },
  darkmode,
  eyebrow = company,
  media,
  mediaStartTime = 0,
  largeMedia = false,
}) => {
  const content = (
    <>
      <EntryText>
        <Company>{eyebrow}</Company>
        <Title>{title}</Title>
        {subtitle && <Subtitle>{subtitle}</Subtitle>}
      </EntryText>
      {thumbnail && (
        <MediaSlot $large={largeMedia}>
          <Thumbnail $large={largeMedia}>
            <Image
              src={thumbnail.src}
              alt=""
              width={thumbnail.width}
              height={thumbnail.height}
              sizes={`(max-width: 600px) 83px, ${largeMedia ? 139 : 112}px`}
            />
            <Led />
          </Thumbnail>
        </MediaSlot>
      )}
      {media && <MediaSlot $large={largeMedia}>{media}</MediaSlot>}
      <Arrow aria-hidden>{external ? "↗" : "→"}</Arrow>
    </>
  );

  // Media videos sit paused on their first frame until the row is hovered or focused
  const play = (e: React.SyntheticEvent<HTMLElement>) => {
    const video = e.currentTarget.querySelector("video");
    if (!video) return;
    video.currentTime = mediaStartTime;
    video.play().catch(() => {});
  };
  const reset = (e: React.SyntheticEvent<HTMLElement>) => {
    const video = e.currentTarget.querySelector("video");
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };
  const hoverProps = {
    onMouseEnter: play,
    onMouseLeave: reset,
    onFocus: play,
    onBlur: reset,
  };

  return external ? (
    <ExternalEntry
      $darkmode={darkmode}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...hoverProps}
    >
      {content}
    </ExternalEntry>
  ) : (
    <InternalEntry $darkmode={darkmode} href={href} {...hoverProps}>
      {content}
    </InternalEntry>
  );
};

// Same spot as the LED on the case study cover, relative to the Pendant image
const Led = styled.span`
  position: absolute;
  left: 52.97%;
  top: 60.18%;
  width: 4px;
  height: 4px;
  margin: -2px 0 0 -2px;
  border-radius: 50%;
  background: white;
  box-shadow: 0 0 14px 7px rgba(255, 255, 255, 0.35);
  opacity: 0;
  transition: opacity 0.35s ease-out;
`;

const entryStyle = css<{ $darkmode: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 16px;
  border-radius: 14px;
  background: ${({ $darkmode }) =>
    $darkmode ? "rgba(255, 255, 255, 0.04)" : "rgba(255, 255, 255, 0.5)"};
  outline: 1px solid
    ${({ $darkmode }) => ($darkmode ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.05)")};
  transition: background 0.15s ease-out;
  &:hover {
    opacity: 1;
    background: ${({ $darkmode }) =>
      $darkmode ? "rgba(255, 255, 255, 0.09)" : "rgba(255, 255, 255, 0.85)"};
  }
  &:hover ${Led}, &:focus-visible ${Led} {
    opacity: 1;
  }`;

const InternalEntry = styled(Link)<{ $darkmode: boolean }>`
  ${entryStyle}
`;

const ExternalEntry = styled.a<{ $darkmode: boolean }>`
  ${entryStyle}
`;

const EntryText = styled.div`
  flex: 1;
`;

// Fixed-width column so thumbnails and media share a center line across rows
const MediaSlot = styled.div<{ $large: boolean }>`
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  width: ${({ $large }) => ($large ? 200 : 160)}px;
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.25));

  video {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 10px;
  }

  @media (max-width: 600px) {
    width: 104px;
  }
`;

const Thumbnail = styled.div<{ $large: boolean }>`
  position: relative;

  img {
    display: block;
    width: auto;
    height: ${({ $large }) => ($large ? 175 : 140)}px;
    margin: ${({ $large }) => ($large ? -10 : -8)}px 0;

    @media (max-width: 600px) {
      height: 104px;
      margin: 0;
    }
  }
`;

const Company = styled.p`
  font-size: 0.85em;
  opacity: 0.7;
  margin: 0 0 2px;
`;

const Title = styled.p`
  font-family: "Radio Grotesk", sans-serif;
  font-weight: 700;
  font-size: 1.3em;
  line-height: 1.2;
  margin: 0 0 2px;
  text-wrap: balance;

  @media (max-width: 600px) {
    font-size: 1.15em;
  }
`;

const Subtitle = styled.p`
  font-size: 0.9em;
  opacity: 0.7;
  margin: 2px 0 0;
  text-wrap: pretty;
`;

const Arrow = styled.span`
  flex-shrink: 0;
  opacity: 0.6;
`;

export default CaseStudyEntry;
