import { RoundedBox } from "@react-three/drei";
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { Font, FontLoader } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";

function EngravedBox({
  text,
  position,
  rotation,
  args = [1.8, 0.4, 1.8],
  color = "#6a60ab",
  textColor = "#732e44",
  textSize = 0.2,
  metalness = 0.3,
  roughness = 0.4,
}: {
  text: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  args?: [number, number, number];
  color?: string;
  textColor?: string;
  textSize?: number;
  metalness?: number;
  roughness?: number;
}) {
  const [font, setFont] = useState<Font | null>(null);

  useEffect(() => {
    const loader = new FontLoader();
    loader.load("/fonts/Supply_Bold.json", (loadedFont) => {
      setFont(loadedFont);
    });
  }, []);

  const textGeometry = useMemo(() => {
    if (!font || !text) return null;
    const geometry = new TextGeometry(text, {
      font,
      size: textSize,
      depth: 0.02,
      curveSegments: 12,
    });
    geometry.center();
    return geometry;
  }, [font, text, textSize]);

  const textMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: textColor,
        metalness: 0.2,
        roughness: 0.7,
      }),
    [textColor],
  );

  return (
    <group position={position} rotation={rotation}>
      <RoundedBox args={args} radius={0.2} smoothness={10}>
        <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} />
      </RoundedBox>

      {/* Sunk into the front face so only a sliver protrudes */}
      {textGeometry && (
        <mesh
          geometry={textGeometry}
          material={textMaterial}
          position={[0, 0, args[2] / 2 - 0.005]}
        />
      )}
    </group>
  );
}

export default React.memo(EngravedBox);
