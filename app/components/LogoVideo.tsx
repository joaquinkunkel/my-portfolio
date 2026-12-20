"use client";

import styled from "styled-components";

// Small rounded tile for an animated company logo; the white matches the video's background
export default function LogoVideo({ src, loop }: { src: string; loop?: boolean }) {
  return (
    <Tile>
      <video src={src} autoPlay loop={loop} muted playsInline />
    </Tile>
  );
}

const Tile = styled.div`
  width: 48px;
  height: 48px;
  padding: 4px;
  box-sizing: border-box;
  flex-shrink: 0;
  overflow: hidden;
  border-radius: 12px;
  background: white;

  video {
    display: block;
    width: 100%;
    height: 100%;
  }
`;
