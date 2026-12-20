import React from "react";
import {
  faVideo,
  faCode,
  faPaintBrush,
  faHeadset,
} from "@fortawesome/free-solid-svg-icons";
import FeaturedCard from "./FeaturedCard";
import {
  Row,
  Weblink,
  CompanyHeading,
  Caption,
  BadgeCard,
  ProductHuntBadge,
  QuoteType,
  Section,
  GridList,
  CardHeader,
} from "./StyledComponents"; // Ensure to import all the necessary styles and components
import CaseStudyEntry, { caseStudies } from "./CaseStudyEntry";
import VideoWithPlaceholder from "./VideoWithPlaceholder";
import CVListItem from "./CVListItem";
import MotionWrapper from "./MotionWrapper";

const video0Src =
  "https://framerusercontent.com/assets/9pblVpezInUsm3k7hitYccREWE.mp4";
export const video1Src =
  "https://cdn.prod.website-files.com/63cc43d53b100d36f4967cc3/63d2f441daf96d163e51ee8b_Powerful%20(large)-transcode.mp4";
const video2Src =
  "https://cdn.prod.website-files.com/63cc43d53b100d36f4967cc3/63dcda70e1e0cef9efc2262f_use-case_cta-2-transcode.mp4";
const video3Src =
  "https://cdn.prod.website-files.com/63cc43d53b100d36f4967cc3/63d2f5972af4b3b10917e14d_Q%20on%20priorities%20(large-transcode.mp4";
const video4Src =
  "https://cdn.prod.website-files.com/63cc43d53b100d36f4967cc3/63dcdaf3a88f45abce7f9225_share-inspo-transcode.mp4";

interface BubblesCardProps {
  onBackgroundClick: () => void;
  darkmode: boolean;
  isvisible?: boolean;
}

const BubblesFeaturedCard: React.FC<BubblesCardProps> = ({
  onBackgroundClick,
  darkmode,
  isvisible,
}) => {
  return (
    <FeaturedCard
      onBackgroundClick={onBackgroundClick}
      isvisible={isvisible}
      darkmode={darkmode}
    >
      <CardHeader darkmode={darkmode}>
        <MotionWrapper>
          <Row noWrap>
            <div>
              <CompanyHeading>Bubbles</CompanyHeading>
              <Caption>Founding Product Designer • 2021 - 2024</Caption>
            </div>
            <Weblink
              href="https://usebubbles.com"
              target="_blank"
              darkmode={darkmode}
              rel="noopener noreferrer"
            >
              Visit website
            </Weblink>
          </Row>
        </MotionWrapper>
      </CardHeader>

      <MotionWrapper>
        <CaseStudyEntry
          study={caseStudies.bubbles}
          darkmode={darkmode}
          eyebrow="Case study"
        />
      </MotionWrapper>

      <Row spaceBetween>
        <MotionWrapper fullWidth>
          <VideoWithPlaceholder src={video0Src} />
        </MotionWrapper>
      </Row>
      <Row spaceBetween>
        <MotionWrapper fullWidth>
          <QuoteType>
            Bubbles is a set of async workspace tools to help teams feel
            confident about their use of time. Bubbles lets you cut down on
            unnecessary meetings and stop thinking: 😒 ...this call could have
            been an email.
          </QuoteType>
        </MotionWrapper>
      </Row>
      <Row spaceBetween extraPadding>
        <MotionWrapper fullWidth>
          <Section noPadding>
            <VideoWithPlaceholder src={video3Src} />
          </Section>
        </MotionWrapper>
        <MotionWrapper fullWidth>
          <QuoteType>
            Our main user personas include management, marketers, and designers.
          </QuoteType>
        </MotionWrapper>
      </Row>
      <Row spaceBetween extraPadding>
        <MotionWrapper fullWidth>
          <QuoteType>
            Bubbles started out as a video-commenting tool for time-based
            feedback...
          </QuoteType>
        </MotionWrapper>
        <MotionWrapper fullWidth>
          <Section noPadding>
            <VideoWithPlaceholder src={video1Src} />
          </Section>
        </MotionWrapper>
      </Row>
      <Row spaceBetween extraPadding>
        <MotionWrapper fullWidth>
          <Section noPadding>
            <VideoWithPlaceholder src={video2Src} />
          </Section>
        </MotionWrapper>
        <MotionWrapper fullWidth>
          <QuoteType>...helpful for any type of visual media.</QuoteType>
        </MotionWrapper>
      </Row>
      <Row spaceBetween extraPadding>
        <MotionWrapper fullWidth>
          <QuoteType>
            I made these motion graphics here for our marketing website.
          </QuoteType>
        </MotionWrapper>
        <MotionWrapper fullWidth>
          <Section noPadding>
            <VideoWithPlaceholder src={video4Src} />
          </Section>
        </MotionWrapper>
      </Row>
      <Row extraPadding>
        <MotionWrapper>
          <Section>
            <GridList>
              <Caption>Highlights</Caption>
              <CVListItem icon={faVideo}>
                <>
                  Led the end-to-end UI development of 20+ features for an
                  conversational-AI-based productivity platform, building
                  mobile-responsive components in <b>React + Redux</b>.
                </>
              </CVListItem>
              <CVListItem icon={faCode}>
                Reduced user churn and boosted activation, building in-product
                onboarding flows and email marketing campaigns on Drip with
                dynamic user data.
              </CVListItem>
              <CVListItem icon={faPaintBrush}>
                Implemented a full rebrand and visual guidelines for a scalable
                design system.
              </CVListItem>
              <CVListItem icon={faHeadset}>
                Led user testing and interviews to improve UX, while managing
                customer support to address product pain points.
              </CVListItem>
            </GridList>
          </Section>
        </MotionWrapper>
      </Row>
      <Row extraPadding>
        {/* Product Hunt Badge */}
        <MotionWrapper fullWidth>
          <BadgeCard>
            <a
              href="https://www.producthunt.com/products/bubbles#bubbles-for-teams"
              target="_blank"
            >
              <ProductHuntBadge
                src="/img/producthunt-badge.png"
                alt="Product Hunt product of the day"
              />
            </a>
          </BadgeCard>
        </MotionWrapper>
      </Row>
    </FeaturedCard>
  );
};

export default React.memo(BubblesFeaturedCard);
