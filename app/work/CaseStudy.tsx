"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";

interface CaseStudyProps {
  eyebrow: string;
  title: string;
  summary: string;
  meta: { label: string; value: string }[];
  stats?: { value: string; label: string }[];
  children: React.ReactNode;
}

export function CaseStudy({ eyebrow, title, summary, meta, stats, children }: CaseStudyProps) {
  return (
    <Page>
      <Article>
        <BackLink href="/">← Joaquín Kunkel</BackLink>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Title>{title}</Title>
        <Summary>{summary}</Summary>
        <MetaGrid>
          {meta.map(({ label, value }) => (
            <div key={label}>
              <MetaLabel>{label}</MetaLabel>
              <MetaValue>{value}</MetaValue>
            </div>
          ))}
        </MetaGrid>
        {stats && (
          <Stats>
            {stats.map(({ value, label }) => (
              <Stat key={label}>
                <StatValue>{value}</StatValue>
                <StatLabel>{label}</StatLabel>
              </Stat>
            ))}
          </Stats>
        )}
        {children}
        <Footer>
          <BackLink href="/">← Back to portfolio</BackLink>
        </Footer>
      </Article>
    </Page>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <StyledSection>
      <SectionTitle>{title}</SectionTitle>
      {children}
    </StyledSection>
  );
}

export function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <StyledFigure>
      <Image src={src} alt={alt} width={1600} height={900} sizes="(max-width: 860px) 100vw, 860px" />
      {caption && <figcaption>{caption}</figcaption>}
    </StyledFigure>
  );
}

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
  background: #1c1e24;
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

const Title = styled.h1`
  font-family: "Cooper Black", serif;
  font-size: clamp(36px, 6vw, 56px);
  line-height: 1.1;
  color: #fcfdff;
  margin: 0 0 20px;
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
  font-weight: 700;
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

const Footer = styled.footer`
  margin-top: 80px;
`;
