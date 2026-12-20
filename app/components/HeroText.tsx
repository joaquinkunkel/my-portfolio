import { motion } from "framer-motion";
import React from "react";
import styled from "styled-components";

const TITLE = "Hi. I'm Joaquín.";
const INTRO = "Product designer who ships code, designing AI products across SW and HW\u00A0surfaces.";
const LEAD = "Currently at ";
const TRAIL =
  ", designing for emerging wearables. Before that: Limitless (acquired by Meta), Bubbles and Cambly.";

// Title beside the paragraphs on wide screens, and on short landscape screens to save height
const COLUMNS = "@media (min-width: 1000px), (min-width: 640px) and (max-height: 600px)";

const Hero = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
  pointer-events: none;

  ${COLUMNS} {
    flex-direction: row;
    align-items: flex-start;
    gap: 58px;
    text-align: left;
  }
  @media (max-height: 600px) {
    gap: 8px 32px;
  }
`;

const Title = styled.h1<{ $darkmode: boolean }>`
  margin: 0;
  font-family: "Cooper Black", serif;
  font-weight: normal;
  font-size: 40px;
  line-height: 1.1;
  white-space: nowrap;
  color: ${({ $darkmode }) => ($darkmode ? "#ffffff" : "#383842")};
  transition: color 0.3s ease-out;

  @media (max-width: 768px) {
    font-size: 36px;
  }
  @media (min-width: 1000px) {
    font-size: 42px;
  }
  @media (max-height: 600px) {
    font-size: 30px;
  }
  @media (max-height: 450px) {
    font-size: 26px;
  }
`;

const Paragraphs = styled.div<{ $darkmode: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 0.8em;
  max-width: 23.3em;
  font-family: "Radio Grotesk", sans-serif;
  font-weight: normal;
  font-size: 17px;
  line-height: 1.45;
  color: ${({ $darkmode }) => ($darkmode ? "rgba(255, 255, 255, 0.6)" : "#383842")};
  transition: color 0.3s ease-out;
  text-wrap: pretty;

  p {
    margin: 0;
  }

  @media (max-width: 768px) {
    max-width: 16.7em;
    font-size: 15.5px;
  }
  ${COLUMNS} {
    max-width: 23.3em;
    padding-top: 0.2em;
  }
  @media (min-width: 1000px) {
    font-size: 19px;
  }
  @media (max-height: 600px) {
    font-size: 14px;
  }
  @media (max-height: 450px) {
    font-size: 13px;
  }
`;

// The colored Meta wordmark used as a mask, so it takes the text color
const MetaWordmark = styled.span`
  display: inline-block;
  width: 4.25em;
  height: 0.85em;
  vertical-align: -0.1em;
  background-color: currentColor;
  mask: url("/img/meta-wordmark.png") center / contain no-repeat;
  -webkit-mask: url("/img/meta-wordmark.png") center / contain no-repeat;
`;

function HeroText({ darkmode, visible }: { darkmode: boolean; visible: boolean }) {
  return (
    <Hero
      initial={{ opacity: 0, y: 8 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <Title $darkmode={darkmode}>{TITLE}</Title>
      <Paragraphs $darkmode={darkmode}>
        <p>{INTRO}</p>
        <p>
          {LEAD}
          <span style={{ whiteSpace: "nowrap" }}>
            <MetaWordmark role="img" aria-label="Meta" />
            {TRAIL.slice(0, 1)}
          </span>
          {TRAIL.slice(1)}
        </p>
      </Paragraphs>
    </Hero>
  );
}

export default React.memo(HeroText);
