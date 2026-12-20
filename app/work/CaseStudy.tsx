"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import styled from "styled-components";
import LogoVideo from "../components/LogoVideo";

// One shade lighter than the Figma deck's slide background (#1c1b24)
const PAGE_BG = "#1e1d26";

interface CaseStudyProps {
  eyebrow?: string;
  title: string;
  summary: string;
  cover?: React.ReactNode;
  company?: { name: string; logoVideo?: string };
  meta: { label: string; value: string }[];
  stats?: { value: string; label: string }[];
  children: React.ReactNode;
}

const EASE = [0.22, 1, 0.36, 1] as const;
export const STAGGER = 0.08;

// Fades and slides its content up the first time it scrolls into view
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

// The cover's own layers stagger in over the first few steps, so the header follows them
const COVER_STEPS = 4;

export function CaseStudy({
  eyebrow,
  title,
  summary,
  cover,
  company,
  meta,
  stats,
  children,
}: CaseStudyProps) {
  const step = (n: number) => (n + (cover ? COVER_STEPS : 1)) * STAGGER;
  const afterCompany = company ? 1 : 0;

  return (
    <MotionConfig reducedMotion="user">
      <Page>
        <Article>
          <Reveal>
            <BackLink href="/">← Joaquín Kunkel</BackLink>
          </Reveal>
          {cover}
          {eyebrow && (
            <Reveal delay={step(0)}>
              <Eyebrow>{eyebrow}</Eyebrow>
            </Reveal>
          )}
          <Reveal delay={step(1)}>
            <Title $spaced={!eyebrow}>{title}</Title>
          </Reveal>
          <Reveal delay={step(2)}>
            <Summary>{summary}</Summary>
          </Reveal>
          {company && (
            <Reveal delay={step(3)}>
              <Company>
                {company.logoVideo && (
                  // Plays once and holds on the final logo
                  <LogoVideo src={company.logoVideo} />
                )}
                <span>{company.name}</span>
              </Company>
            </Reveal>
          )}
          <Reveal delay={step(3 + afterCompany)}>
            <MetaGrid>
              {meta.map(({ label, value }) => (
                <div key={label}>
                  <MetaLabel>{label}</MetaLabel>
                  <MetaValue>{value}</MetaValue>
                </div>
              ))}
            </MetaGrid>
          </Reveal>
          {stats && (
            <Reveal delay={step(4 + afterCompany)}>
              <Stats>
                {stats.map(({ value, label }) => (
                  <Stat key={label}>
                    <StatValue>{value}</StatValue>
                    <StatLabel>{label}</StatLabel>
                  </Stat>
                ))}
              </Stats>
            </Reveal>
          )}
          {children}
          <Reveal>
            <Footer>
              <BackLink href="/">← Back to portfolio</BackLink>
            </Footer>
          </Reveal>
        </Article>
      </Page>
    </MotionConfig>
  );
}

export function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <StyledSection>
      <Reveal>
        <SectionTitle>{title}</SectionTitle>
      </Reveal>
      {React.Children.toArray(children).map((child, i) => (
        <Reveal key={i} delay={Math.min(i + 1, 3) * STAGGER}>
          {child}
        </Reveal>
      ))}
    </StyledSection>
  );
}

export function Figure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <StyledFigure>
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={900}
        sizes="(max-width: 860px) 100vw, 860px"
      />
      {caption && <figcaption>{caption}</figcaption>}
    </StyledFigure>
  );
}

// Phone recording cropped like the deck: rounded top corners, status bar hidden, and the deck's fade overlay at the bottom
export function PhoneVideo({
  src,
  caption,
}: {
  src: string;
  caption?: string;
}) {
  return (
    <MediaFigure>
      <PhoneCrop>
        <PhoneScreen>
          <video src={src} autoPlay loop muted playsInline />
          <StatusBarCover />
        </PhoneScreen>
      </PhoneCrop>
      {caption && <figcaption>{caption}</figcaption>}
    </MediaFigure>
  );
}

export function IconVideo({
  src,
  caption,
  playbackRate = 1,
}: {
  src: string;
  caption?: string;
  playbackRate?: number;
}) {
  return (
    <MediaFigure>
      <IconFrame>
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          ref={(video) => {
            if (video) video.playbackRate = playbackRate;
          }}
          onLoadedMetadata={(e) =>
            (e.currentTarget.playbackRate = playbackRate)
          }
        />
      </IconFrame>
      {caption && <figcaption>{caption}</figcaption>}
    </MediaFigure>
  );
}

export const MediaRow = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 48px;
  margin: 32px 0;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

export const P = styled.p`
  margin: 0 0 16px;
`;

export const List = styled.ul`
  margin: 0 0 16px;

  li {
    padding-left: 20px;
    text-indent: 0;
    margin-bottom: 10px;

    &::before {
      content: "→";
      position: absolute;
      left: 0;
      opacity: 0.5;
    }
  }
`;

export const Quote = styled.blockquote`
  margin: 24px 0;
  padding-left: 18px;
  border-left: 2px solid rgba(255, 255, 255, 0.2);
  font-size: 1.15em;
  color: #fcfdff;

  cite {
    display: block;
    margin-top: 6px;
    font-size: 0.75em;
    font-style: normal;
    opacity: 0.6;
  }
`;

const Page = styled.main`
  min-height: 100svh;
  overflow-x: clip;
  background: ${PAGE_BG};
  color: rgba(255, 255, 255, 0.8);
  font-family: "Radio Grotesk", "Supply", sans-serif;
  line-height: 1.6;
  padding: 72px 24px 96px;

  @media (max-width: 600px) {
    padding: 32px 20px 64px;
  }
`;

const Article = styled.article`
  max-width: 860px;
  margin: 0 auto;
  font-size: 17px;
`;

const BackLink = styled(Link)`
  font-family: "Cooper Black", sans-serif;
  font-size: 14px;
  color: #383842;
  background: white;
  border-radius: 20px;
  padding: 2px 10px;
`;

const Eyebrow = styled.p`
  margin: 56px 0 12px;
  font-size: 14px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.6;
`;

const Title = styled.h1<{ $spaced?: boolean }>`
  font-family: "Cooper Black", serif;
  font-size: clamp(40px, 8vw, 72px);
  line-height: 1.05;
  text-wrap: balance;
  color: #fcfdff;
  margin: ${({ $spaced }) => ($spaced ? "56px" : "0")} 0 20px;
`;

const Summary = styled.p`
  font-size: 1.25em;
  line-height: 1.45;
  max-width: 680px;
  margin: 0 0 40px;
`;

const MetaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 20px;
  padding: 20px 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const MetaLabel = styled.p`
  font-size: 13px;
  opacity: 0.55;
`;

const Company = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin: -16px 0 24px;
  color: #fcfdff;
`;

const MetaValue = styled.p`
  color: #fcfdff;
`;

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-top: 32px;
`;

const Stat = styled.div`
  background: rgba(255, 255, 255, 0.04);
  outline: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 20px;
`;

const StatValue = styled.p`
  font-family: "Cooper Black", serif;
  font-size: 40px;
  line-height: 1.1;
  color: #fcfdff;
`;

const StatLabel = styled.p`
  margin-top: 6px;
  font-size: 15px;
  line-height: 1.4;
`;

const StyledSection = styled.section`
  margin-top: 64px;
`;

const SectionTitle = styled.h2`
  font-family: "Neue Machina", sans-serif;
  font-weight: 800;
  font-size: 26px;
  color: #fcfdff;
  margin-bottom: 16px;
`;

const StyledFigure = styled.figure`
  margin: 28px 0 32px;

  img {
    width: 100%;
    height: auto;
    border-radius: 16px;
    outline: 1px solid rgba(255, 255, 255, 0.08);
  }

  figcaption {
    margin-top: 10px;
    font-size: 14px;
    opacity: 0.6;
  }
`;

const MediaFigure = styled.figure`
  margin: 0;
  width: 280px;
  max-width: 100%;

  figcaption {
    margin-top: 10px;
    font-size: 14px;
    opacity: 0.6;
    text-align: center;
  }
`;

const PhoneCrop = styled.div`
  position: relative;
  aspect-ratio: 567 / 770;
  overflow: hidden;
  border-radius: 34px 34px 0 0;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to bottom,
      rgba(30, 29, 38, 0) 73.1%,
      rgba(30, 29, 38, 0.2) 84.1%,
      ${PAGE_BG} 100%
    );
  }
`;

const PhoneScreen = styled.div`
  position: relative;
  aspect-ratio: 567 / 1222;

  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const StatusBarCover = styled.div`
  position: absolute;
  top: 0.9%;
  left: 7.6%;
  width: 84.8%;
  height: 6.2%;
  background: #f0f0f5;
`;

const IconFrame = styled.div`
  aspect-ratio: 472 / 475;
  border-radius: 17%;
  overflow: hidden;

  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Footer = styled.footer`
  margin-top: 80px;
`;
