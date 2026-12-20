"use client";

import Image from "next/image";
import styled, { css, keyframes } from "styled-components";
import { Reveal, STAGGER } from "../CaseStudy";

// Laid out in the Figma frame's coordinates (1961 × 833), scaled to the container width
const FRAME_W = 1961;
const FRAME_H = 833;
const u = (n: number) => `calc(${n} * 100cqw / ${FRAME_W})`;

const src = (name: string) => `/case-studies/limitless-recording/cover/${name}`;

const ICON_TOP = 430.093;
const tabs = [
  {
    icon: "icon-lifelog.svg",
    x: 906.297,
    w: 108,
    h: 88,
    label: "Lifelog",
    active: true,
  },
  { icon: "icon-ask.svg", x: 1265.2, w: 107, h: 85, label: "Ask" },
  { icon: "icon-pendant.svg", x: 1624.1, w: 107, h: 93, label: "Settings" },
];

export function LimitlessCover() {
  return (
    <Frame>
      <Layer delay={2 * STAGGER}>
        <TabBarMask>
          <TabBar />
        </TabBarMask>
      </Layer>

      <Layer delay={3 * STAGGER}>
        {tabs.map((tab) => (
          <Icon
            key={tab.label}
            src={src(tab.icon)}
            alt=""
            width={tab.w}
            height={tab.h}
            style={{ left: u(tab.x), width: u(tab.w), height: u(tab.h) }}
          />
        ))}
        <Glow
          src={src("icon-pendant-glow.svg")}
          alt=""
          width={107}
          height={91}
          style={{ left: u(1624.1), width: u(107), height: u(91) }}
        />
        {tabs.map((tab) => (
          <Label
            key={tab.label}
            $active={tab.active}
            style={{ left: u(tab.x + 53.03 - 100) }}
          >
            {tab.label}
          </Label>
        ))}
      </Layer>

      <Layer delay={STAGGER}>
        <PendantShadow>
          <Pendant
            src={src("pendant.png")}
            alt="The Limitless Pendant next to the app's tab bar, where the Settings tab is the Pendant icon; both glow while listening"
            width={807}
            height={1015}
            sizes="(max-width: 900px) 28vw, 233px"
            quality={90}
            priority
          />
        </PendantShadow>
        <Led />
      </Layer>
    </Frame>
  );
}

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
`;

const glowAnimation = css`
  animation: ${pulse} 3.2s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Frame = styled.div`
  container-type: inline-size;
  position: relative;
  margin-top: 32px;
  aspect-ratio: ${FRAME_W} / ${FRAME_H};
  pointer-events: none;
`;

const Layer = styled(Reveal)`
  position: absolute;
  inset: 0;
`;

// Alpha mask that fades the top of the tab bar (and its shadow) into the frame
const TabBarMask = styled.div`
  position: absolute;
  left: ${u(773 - 346)};
  top: ${u(104 - 121)};
  width: ${u(1566)};
  height: ${u(1095)};
  mask-image: linear-gradient(
    to bottom,
    transparent 11.1%,
    rgba(0, 0, 0, 0.04) 13.6%,
    rgba(0, 0, 0, 0.32) 18.4%,
    rgba(0, 0, 0, 0.77) 23.8%,
    #000 30%
  );
`;

const TabBar = styled.div`
  position: absolute;
  left: ${u(346)};
  top: ${u(121)};
  width: ${u(1094)};
  height: ${u(554)};
  background: #24232c;
  border-radius: 0 0 ${u(157.84)} ${u(157.84)};
  box-shadow: ${u(-50)} ${u(104)} ${u(174)} ${u(40)} rgba(22, 21, 28, 0.7);

  &::before,
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
  }

  &::before {
    border: ${u(22.72)} solid #0e0d14;
    border-top: 0;
  }

  /* Figma paints the inner shadow over the stroke, giving the bar a light rim */
  &::after {
    box-shadow: inset ${u(3)} ${u(-3)} ${u(20)} ${u(-3)}
      rgba(255, 255, 255, 0.9);
  }
`;

const Icon = styled(Image)`
  position: absolute;
  top: ${u(ICON_TOP)};
`;

const Glow = styled(Icon)`
  ${glowAnimation}
`;

const Label = styled.span<{ $active?: boolean }>`
  position: absolute;
  top: ${u(ICON_TOP + 93)};
  width: ${u(200)};
  text-align: center;
  font-family:
    "SF Pro Text",
    -apple-system,
    BlinkMacSystemFont,
    system-ui,
    sans-serif;
  font-size: ${u(32.632)};
  font-weight: 500;
  line-height: ${u(39)};
  color: ${({ $active }) => ($active ? "#9056f3" : "rgba(255, 255, 255, 0.5)")};
`;

// A regular <img> rather than an image inside an SVG, so small screens get a properly resized copy.
// The PNG is pre-rotated: WebKit aliases the edges of images rotated with CSS.
const PendantShadow = styled.div`
  position: absolute;
  inset: 0;
  filter: drop-shadow(0 ${u(46.41)} ${u(128.32)} rgba(0, 0, 0, 0.25));
`;

const Pendant = styled(Image)`
  position: absolute;
  left: ${u(110.56)};
  top: ${u(48)};
  width: ${u(530.35)};
  height: ${u(667.04)};
`;

const Led = styled.div`
  position: absolute;
  left: ${u(391.5 - 6.5)};
  top: ${u(449.4 - 6.5)};
  width: ${u(13)};
  height: ${u(13)};
  border-radius: 50%;
  background: white;
  box-shadow: 0 0 ${u(30.95)} ${u(17.68)} rgba(255, 255, 255, 0.2);
  ${glowAnimation}
`;
