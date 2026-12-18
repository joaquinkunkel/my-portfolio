import React from "react";
import styled from "styled-components";
import {
  faArrowTrendUp,
  faComments,
  faGlasses,
  faHandPointer,
  faMicrochip,
  faShapes,
  faSliders,
} from "@fortawesome/free-solid-svg-icons";
import FeaturedCard from "./FeaturedCard";
import {
  Caption,
  CardHeader,
  CaseStudyLink,
  FeaturedHeading,
  GridList,
  QuoteType,
  Row,
  Section,
} from "./StyledComponents";
import CVListItem from "./CVListItem";
import MotionWrapper from "./MotionWrapper";

interface MetaCardProps {
  onBackgroundClick: () => void;
  darkmode: boolean;
  isvisible?: boolean;
}

const MetaFeaturedCard: React.FC<MetaCardProps> = ({
  onBackgroundClick,
  darkmode,
  isvisible,
}) => {
  return (
    <FeaturedCard
      onBackgroundClick={onBackgroundClick}
      darkmode={darkmode}
      isvisible={isvisible}
    >
      <CardHeader darkmode={darkmode}>
        <MotionWrapper>
          <Row noWrap>
            <div>
              <FeaturedHeading>Meta</FeaturedHeading>
              <Caption>Product Designer • Reality Labs • 2025 - now</Caption>
            </div>
          </Row>
        </MotionWrapper>
      </CardHeader>

      <MotionWrapper>
        <CaseStudyLink href="/work/limitless-recording" $darkmode={darkmode}>
          Case study: Fixing trust in recording controls at Limitless →
        </CaseStudyLink>
      </MotionWrapper>

      <Row spaceBetween noWrap>
        <MotionWrapper style={{ flexShrink: 0 }}>
          <CircleVideo>
            <video src="/img/meta_animation.mp4" autoPlay loop muted playsInline />
          </CircleVideo>
        </MotionWrapper>
        <MotionWrapper fullWidth>
          <QuoteType>
            I joined Meta when it acquired Limitless in December 2025. I
            design for Emerging Devices at Meta Reality Labs, shaping how
            people interact with new wearable hardware and AI.
          </QuoteType>
        </MotionWrapper>
      </Row>

      <MotionWrapper>
        <Row extraPadding>
          <Section>
            <GridList>
              <Caption>Highlights</Caption>
              <CVListItem icon={faGlasses}>
                Shaping the core UX of two unreleased wearables, guiding which
                advance through product development.
              </CVListItem>
              <CVListItem icon={faMicrochip}>
                Building AI-coded prototypes wired to live sensor data and LLMs.
              </CVListItem>
              <CVListItem icon={faComments}>
                Presenting in crits with Design VPs, helping reframe a
                device&apos;s positioning and hero use cases.
              </CVListItem>
              <CVListItem icon={faHandPointer}>
                Exploring and introducing new hardware input and output UX
                patterns for Meta&apos;s wearables and agentic AI.
              </CVListItem>
            </GridList>
          </Section>
        </Row>
      </MotionWrapper>

      <MotionWrapper>
        <Row extraPadding>
          <Section>
            <CompanyHeader>
              <CompanyLogo
                src="/img/limitless-logo.svg"
                alt="Limitless"
                $darkmode={darkmode}
              />
              <div>
                <CompanyName>Limitless</CompanyName>
                <Caption>
                  Product Design Lead • Jul 2025 - Dec 2025 • Acquired by Meta
                </Caption>
              </div>
            </CompanyHeader>
            <GridList>
              <CVListItem icon={faArrowTrendUp}>
                <>
                  Lifted new-user conversion 1.6× with a gamified onboarding flow
                  built in <b>React Native</b>.
                </>
              </CVListItem>
              <CVListItem icon={faShapes}>
                Created a cross-platform design system with a 150+ icon library.
              </CVListItem>
              <CVListItem icon={faSliders}>
                Designed the in-app controls for the Pendant, Limitless&apos;s
                wearable recorder.
              </CVListItem>
            </GridList>
          </Section>
        </Row>
      </MotionWrapper>
    </FeaturedCard>
  );
};

const CircleVideo = styled.div`
  width: 70px;
  height: 70px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;

  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.2);
  }
`;

const CompanyHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
`;

const CompanyLogo = styled.img<{ $darkmode?: boolean }>`
  width: 36px;
  height: 36px;
  border-radius: 8px;
  object-fit: contain;
  flex-shrink: 0;
  ${({ $darkmode }) => $darkmode && "filter: grayscale(1) brightness(2.4);"}
`;

const CompanyName = styled.p`
  font-size: 18px;
  font-weight: 700;
`;

export default React.memo(MetaFeaturedCard);
