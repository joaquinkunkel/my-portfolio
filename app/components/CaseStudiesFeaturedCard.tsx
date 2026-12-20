import React from "react";
import styled from "styled-components";
import { CardHeader, FeaturedHeading, Row } from "./StyledComponents";
import FeaturedCard from "./FeaturedCard";
import MotionWrapper from "./MotionWrapper";
import CaseStudyEntry, { CaseStudy, caseStudies } from "./CaseStudyEntry";
import { video1Src } from "./BubblesFeaturedCard";

const media = new Map<
  CaseStudy,
  { src: string; startTime?: number; phoneTop?: boolean }
>([
  [caseStudies.bubbles, { src: video1Src, startTime: 1 }],
  [
    caseStudies.cambly,
    {
      src: "https://framerusercontent.com/assets/C3mz6cwHDwrEZ86eK7uVTyQm2I.mp4",
      phoneTop: true,
    },
  ],
]);

// Top half of a full-height iPhone screen recording (886 × 1920), with iPhone-like screen corners
const PhoneTop = styled.div`
  position: relative;
  width: 160px;
  aspect-ratio: 886 / 960;
  overflow: hidden;
  border-radius: 22px 22px 0 0;
  mask-image: linear-gradient(to bottom, #000 55%, transparent);

  && video {
    border-radius: 0;
  }

  @media (max-width: 600px) {
    width: 96px;
    border-radius: 13px 13px 0 0;
  }
`;

// The recording shows the expanded screen-recording island (x 242–629, y 26–107 of 886 × 960);
// paint over it with the status bar white and draw the resting-size island instead
const RestingIsland = styled.div`
  position: absolute;
  top: 1.6%;
  left: 25.4%;
  width: 49.2%;
  height: 11.3%;
  background: #fffeff;

  &::after {
    content: "";
    position: absolute;
    top: 10.2%;
    bottom: 14.8%;
    left: 17.4%;
    right: 17.4%;
    border-radius: 999px;
    background: #000;
  }
`;

interface CaseStudiesCardProps {
  onBackgroundClick: () => void;
  darkmode: boolean;
  isvisible?: boolean;
}

const CaseStudiesFeaturedCard: React.FC<CaseStudiesCardProps> = ({
  onBackgroundClick,
  darkmode,
  isvisible,
}) => {
  return (
    <FeaturedCard
      onBackgroundClick={onBackgroundClick}
      darkmode={darkmode}
      isvisible={isvisible}
      maxWidth={760}
    >
      <CardHeader darkmode={darkmode}>
        <MotionWrapper>
          <Row noWrap>
            <FeaturedHeading>Case studies</FeaturedHeading>
          </Row>
        </MotionWrapper>
      </CardHeader>
      <div className="flex flex-col gap-3 pt-2">
        {Object.values(caseStudies).map((study) => {
          const video = media.get(study);
          const videoEl = video && (
            <video src={video.src} preload="auto" loop muted playsInline />
          );
          return (
            <MotionWrapper key={study.href}>
              <CaseStudyEntry
                study={study}
                darkmode={darkmode}
                media={video?.phoneTop ? <PhoneTop>{videoEl}<RestingIsland /></PhoneTop> : videoEl}
                mediaStartTime={video?.startTime}
                largeMedia
              />
            </MotionWrapper>
          );
        })}
      </div>
    </FeaturedCard>
  );
};

export default React.memo(CaseStudiesFeaturedCard);
