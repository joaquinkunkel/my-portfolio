import { Text, useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import React, { useMemo, useRef, useState } from "react";
import * as THREE from "three";

// The colored Meta logo turned into a white silhouette, so it can be tinted to match the text
function useMetaWordmark() {
  const source = useTexture("/img/meta-wordmark.png");

  return useMemo(() => {
    const image = source.image as HTMLImageElement;
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(image, 0, 0);
    ctx.globalCompositeOperation = "source-in";
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return { texture, aspect: image.width / image.height };
  }, [source]);
}

const TITLE = "Hi. I'm Joaquín.";
const INTRO = "I’m a product designer for AI and wearables. I prototype with live models and ship production\u00A0UI.";
const LEAD = "Now at ";
const TRAIL =
  " Reality Labs, designing for emerging wearables. Before that: Limitless (acquired by Meta), Bubbles and Cambly.";
// Non-breaking spaces reserve room for the logo and keep it from wrapping mid-logo
const NBSP = "\u00A0";
const COLUMNS_MIN_WIDTH = 1000;
// Matches the desktop left offset of the dark mode toggle (DarkModeToggleLink)
const COLUMNS_LEFT_PX = 60;

const blockSize = (troika: any) => {
  const [minX, minY, maxX, maxY] = troika.textRenderInfo.blockBounds;
  return { width: maxX - minX, height: maxY - minY };
};

function HeroText({
  darkmode,
  isMobile,
  textMaterial,
}: {
  darkmode: boolean;
  isMobile: boolean;
  textMaterial?: THREE.Material;
}) {
  const canvasWidth = useThree((state) => state.size.width);
  const columns = !isMobile && canvasWidth >= COLUMNS_MIN_WIDTH;

  const titleSize = isMobile ? 1 : 0.65;
  const fontSize = isMobile ? 0.42 : 0.3;
  const maxWidth = 7;
  const lineHeight = 1.45;
  const paragraphGap = fontSize * 0.8;
  const columnGap = 0.9;

  const textColor = darkmode ? "#fcfdff" : "#383842";
  // Solid equivalent of the dark mode text shader (white at 60% over the page)
  const logoColor = darkmode ? "#a6a7ab" : "#383842";
  const wordmark = useMetaWordmark();
  const logoHeight = fontSize * 0.85;
  const logoWidth = logoHeight * wordmark.aspect;

  const [spaceCount, setSpaceCount] = useState(20);
  const [slot, setSlot] = useState<{ x: number; y: number } | null>(null);
  const [titleWidth, setTitleWidth] = useState(0);
  const [introSize, setIntroSize] = useState({ width: 0, height: 0 });
  // Stacked: centered title above centered paragraphs. Columns: title left, paragraphs right.
  const titleY = columns ? 6.2 : isMobile ? 10.7 : 6.5;
  const paragraphsTop = columns ? 6.2 : isMobile ? 10 : 6.05;
  const titleX = 0;
  const paragraphsX = columns ? titleWidth + columnGap : 0;

  // In columns, pin the composition's left edge to a fixed screen offset as the camera moves
  const groupRef = useRef<THREE.Group>(null);
  const scratch = useMemo(
    () => ({ origin: new THREE.Vector3(), forward: new THREE.Vector3(), scale: new THREE.Vector3() }),
    [],
  );
  useFrame(({ camera, size }) => {
    const group = groupRef.current;
    const parent = group?.parent;
    if (!group || !parent) return;
    if (!columns) {
      group.position.x = 0;
      return;
    }
    const { origin, forward, scale } = scratch;
    parent.getWorldPosition(origin);
    camera.getWorldDirection(forward);
    const depth = origin.clone().sub(camera.position).dot(forward);
    const fov = THREE.MathUtils.degToRad((camera as THREE.PerspectiveCamera).fov);
    const unitsPerPx = (2 * depth * Math.tan(fov / 2)) / size.height;
    const originPx = ((origin.project(camera).x + 1) / 2) * size.width;
    parent.getWorldScale(scale);
    group.position.x = ((COLUMNS_LEFT_PX - originPx) * unitsPerPx) / scale.x;
  });
  const secondTop = paragraphsTop - introSize.height - paragraphGap;

  const align = columns ? ("left" as const) : ("center" as const);
  const paragraphProps = {
    fontSize,
    color: textColor,
    font: "/fonts/SF-Pro-Text-Regular.otf",
    material: textMaterial,
    maxWidth,
    textAlign: align,
    anchorX: align,
    anchorY: "top" as const,
    lineHeight,
  };

  const handleSecondSync = (troika: any) => {
    const carets: Float32Array | undefined = troika.textRenderInfo?.caretPositions;
    if (!carets) return;
    const first = LEAD.length;
    const last = first + spaceCount - 1;
    const startX = carets[first * 4];
    const endX = carets[last * 4 + 1];
    const bottom = carets[first * 4 + 2];
    const topY = carets[first * 4 + 3];

    const needed = Math.ceil(logoWidth / ((endX - startX) / spaceCount));
    if (needed !== spaceCount) {
      setSpaceCount(needed);
      return;
    }
    setSlot({ x: (startX + endX) / 2, y: (bottom + topY) / 2 });
  };

  const ready = slot !== null && introSize.height > 0 && (!columns || titleWidth > 0);

  return (
    <group ref={groupRef} visible={ready}>
      <Text
        position={[titleX, titleY, 0]}
        fontSize={titleSize}
        anchorX={align}
        anchorY={columns ? "top" : "middle"}
        font="/fonts/COOPBL.TTF"
        color={darkmode ? "#ffffff" : "#383842"}
        onSync={(troika: any) => setTitleWidth(blockSize(troika).width)}
      >
        {TITLE}
      </Text>

      <Text
        {...paragraphProps}
        position={[paragraphsX, paragraphsTop, 0]}
        onSync={(troika: any) => setIntroSize(blockSize(troika))}
      >
        {INTRO}
      </Text>

      <Text
        {...paragraphProps}
        position={[paragraphsX, secondTop, 0]}
        onSync={handleSecondSync}
      >
        {LEAD + NBSP.repeat(spaceCount) + TRAIL}
      </Text>

      {slot && (
        <mesh position={[paragraphsX + slot.x, secondTop + slot.y, 0]}>
          <planeGeometry args={[logoWidth, logoHeight]} />
          <meshBasicMaterial
            map={wordmark.texture}
            color={logoColor}
            transparent
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      )}
    </group>
  );
}

export default React.memo(HeroText);
