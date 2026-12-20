import { Billboard, RoundedBox, useGLTF } from "@react-three/drei";
import { useThree, useFrame } from "@react-three/fiber";
import { useSpring, animated } from "@react-spring/three";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import EngravedBox from "./EngravedBox";
import FloatingGroup from "./FloatingGroup";
import IOSIconShape from "./iOSIconShape";
import { gradientShaderMaterial, textShader, tvScreenShaderMaterial } from "../shaders";
import useIsMobile from "../hooks/useIsMobile";
import { Text } from "@react-three/drei";
import GlassyTVScreen from "./GlassyTVScreen";
import { FeaturedCard } from "./FeaturedCard";

const PEDESTAL_SIZE: [number, number, number] = [1.65, 0.7, 1.65];

// Load the GLTF bird model
function BirdModel(props: any) {
  const { scene } = useGLTF("/models/bird.gltf");
  return <primitive object={scene} {...props} />;
}

// Meta logo model by Elin (https://sketchfab.com/ElinHohler), CC-BY-4.0
function MetaLogoModel({ glowing, ...props }: { glowing: boolean } & any) {
  const { scene } = useGLTF("/models/meta_logo/scene.gltf");
  const gl = useThree((state) => state.gl);

  const reflections = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const texture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    return texture;
  }, [gl]);

  // The model ships with a "Meta" wordmark beside an off-center logo; keep only
  // the logo and recenter it. Its front (the infinity shape) faces +z.
  const { offset, height, logoMaterial } = useMemo(() => {
    const box = new THREE.Box3();
    const logoMaterial = new THREE.MeshPhysicalMaterial({
      color: "#0058e8",
      roughness: 0.4,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.4,
      emissive: "#0a70ff",
      emissiveIntensity: 0.5,
      envMap: reflections,
      envMapIntensity: 0.45,
      side: THREE.DoubleSide,
    });
    scene.updateMatrixWorld(true);
    const sceneInverse = scene.matrixWorld.clone().invert();
    scene.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;
      if ((mesh.material as THREE.Material).name === "MetaFont") {
        mesh.visible = false;
      } else {
        mesh.material = logoMaterial;
        mesh.geometry.computeBoundingBox();
        const toScene = new THREE.Matrix4().multiplyMatrices(sceneInverse, mesh.matrixWorld);
        box.union(mesh.geometry.boundingBox!.clone().applyMatrix4(toScene));
      }
    });
    const center = box.getCenter(new THREE.Vector3());
    return {
      offset: center.negate().toArray() as [number, number, number],
      height: box.max.y - box.min.y,
      logoMaterial,
    };
  }, [scene, reflections]);

  const haloTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext("2d")!;
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
    gradient.addColorStop(0.4, "rgba(255, 255, 255, 0.35)");
    gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(canvas);
  }, []);

  const spinRef = useRef<THREE.Group>(null);
  const haloRef = useRef<THREE.MeshBasicMaterial>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const glow = useRef(0);

  useFrame(({ clock }, delta) => {
    glow.current = THREE.MathUtils.damp(glow.current, glowing ? 1 : 0, 6, delta);
    logoMaterial.emissiveIntensity = 0.5 + glow.current * 0.6;
    if (haloRef.current) haloRef.current.opacity = glow.current * 0.55;
    if (lightRef.current) lightRef.current.intensity = 0.1 + glow.current * 1.5;

    if (!spinRef.current) return;
    const spinDuration = 5;
    const spinInterval = 10;
    const t = Math.min((clock.getElapsedTime() % spinInterval) / spinDuration, 1);
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    spinRef.current.rotation.y = eased * Math.PI * 2;
  });

  return (
    <group {...props}>
      <Billboard position={[0, height / 2, 0]}>
        {/* Sits behind the logo's deepest point so it never cuts through it */}
        <mesh position={[0, 0, -1.5]} raycast={() => null}>
          <planeGeometry args={[4.5, 4.5]} />
          <meshBasicMaterial
            ref={haloRef}
            map={haloTexture}
            color="#0081fb"
            transparent
            opacity={0}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <group ref={spinRef}>
          <primitive object={scene} position={offset} />
        </group>
        <pointLight
          ref={lightRef}
          color="#0081fb"
          intensity={0.1}
          distance={5}
        />
      </Billboard>
    </group>
  );
}

const LivingRoom = ({
  controlsRef,
  darkmode,
  setFeaturedCard,
  shouldStartAnimation,
  setShouldStartAnimation,
  isAnimationDone,
  setIsAnimationDone,
}: {
  onProjectClick: (project: any) => void;
  onProjectHover: (project: any) => void;
  controlsRef: React.MutableRefObject<any>;
  darkmode: boolean;
  setFeaturedCard: React.Dispatch<React.SetStateAction<FeaturedCard>>;
  shouldStartAnimation: boolean;
  setShouldStartAnimation: React.Dispatch<React.SetStateAction<boolean>>;
  isAnimationDone: boolean;
  setIsAnimationDone: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const tvScreenRef = useRef<THREE.ShaderMaterial | null>(null);
  const sphereRef = useRef<THREE.ShaderMaterial | null>(null);
  const textShaderRef = useRef<THREE.ShaderMaterial | null>(null);
  const gradientShaderRef = useRef<THREE.ShaderMaterial | null>(null);
  const [textVisible, setTextVisible] = useState(false);
  const [hoveredObject, setHoveredObject] = useState<string | null>(null);
  const isMobile = useIsMobile();
  const pedestalColor = darkmode ? "#2a2d35" : "white";
  const darkPedestalFinish = { metalness: 0.2, roughness: 0.6 };
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const { size } = useThree();

  const handleBubblesClick = useCallback(() => {
    setFeaturedCard("bubbles");
  }, [setFeaturedCard]);

  const handleCamblyClick = useCallback(() => {
    setFeaturedCard("cambly");
  }, [setFeaturedCard]);

  const handleFreelanceClick = useCallback(() => {
    setFeaturedCard("freelance")
  }, [setFeaturedCard]);

  const handleMetaClick = useCallback(() => {
    setFeaturedCard("meta");
  }, [setFeaturedCard]);

  useEffect(() => {
    gradientShaderRef.current = gradientShaderMaterial;
    textShaderRef.current = textShader;
  }, []);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMouse({
        x: (event.clientX / size.width) * 2 - 1,
        y: -(event.clientY / size.height) * 2 + 1,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [size]);

  // The room only mounts once its assets have loaded. When they're already cached (e.g. navigating
  // back from a case study) the loading fallback never renders, so its onLoaded never fires.
  useEffect(() => {
    setShouldStartAnimation(true);
  }, [setShouldStartAnimation]);

  useEffect(() => {
    if (shouldStartAnimation) {
      const animationDuration = isMobile ? 2000 : 1000; // Adjust based on your intro animation duration
      const timer = setTimeout(() => {
        setIsAnimationDone(true);
      }, animationDuration);

      return () => clearTimeout(timer);
    }
  }, [shouldStartAnimation, isMobile, setIsAnimationDone]);

  
  const { position } = useSpring({
    from: {
      position: [isMobile ? 9 : 10, isMobile ? 4 : -10, isMobile ? 0 : 10],
    },
    to: { position: [-13.49, isMobile ? 5 : 2.8, 8.06] },
    config: {
      duration: isMobile ? 2000 : 1000,
      easing: (t) => (isMobile ? --t * t * t + 1 : --t * t + 1),
    },
    onRest: () => setTextVisible(true),
  });

  const birdSpring = useSpring({
    scale: hoveredObject === "bird" ? [1.1, 1.1, 1.1] : [1, 1, 1],
    config: { duration: 250, easing: (t) => t * t * (3 - 2 * t) },
    position: hoveredObject === "bird" ? [3, 0.55, -3] : [3, 0.55, -3],
  });

  const lampSpring = useSpring({
    scale: hoveredObject === "lamp" ? [1.1, 1.1, 1.1] : [1, 1, 1],
    config: { duration: 250, easing: (t) => t * t * (3 - 2 * t) },
  });

  const tvSpring = useSpring({
    scale: hoveredObject === "tv" ? [1.1, 1.1, 1.1] : [1, 1, 1],
    config: { duration: 250, easing: (t) => t * t * (3 - 2 * t) },
  });

  const metaSpring = useSpring({
    scale: hoveredObject === "meta" ? [1.1, 1.1, 1.1] : [1, 1, 1],
    config: { duration: 250, easing: (t) => t * t * (3 - 2 * t) },
  });

  useFrame((state) => {
    const controls = controlsRef.current;
    controls.object.position.set(...position.get());
    if (controls && isAnimationDone) {
      controlsRef.current.enabled = true; // Enable controls only after animation
      const targetX = mouse.x * 0.2;
      const targetY = Math.pow(mouse.y, 1) * 1; // Exaggerate the effect based on the Y position
      controls.target.lerp(
        new THREE.Vector3(targetX * 2.0, targetY * 0.1, -targetY * 0.2),
        0.06,
      );
      controls.update();
    }

    if (tvScreenRef.current) {
      tvScreenRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
    if (textShaderRef.current) {
      textShaderRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
    if (sphereRef.current?.uniforms?.utime) {
      sphereRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
    if (gradientShaderRef.current?.uniforms?.uTime) {
      gradientShaderRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });
  
  return (
    <group position={[0, -1, 0]} scale={[1.1, 1.1, 1.1]}>
      <group position={[0, -0.8, 0]}>
      <IOSIconShape />

      { /*
      <group position={[-3, 0.5, 3]} scale={[1.1, 1.1, 1.1]}>
        <animated.mesh
          castShadow
          scale={coursedogSpring.scale.to((s) => [s, s, s])}
          onPointerOver={() => {
            setHoveredObject("coursedog");
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHoveredObject(null);
            document.body.style.cursor = "auto";
          }}
          onClick={() => console.log("Coursedog clicked")}
        >
          {(hoveredObject === "coursedog" || isMobile) && (
            <Billboard>
              <Text
                position={[0, isMobile ? 3 : 3.5, 0]}
                fontSize={isMobile ? 0.6 : 0.4}
                color={darkmode ? "#5a67d8" : "#4c51bf"} // Blue-indigo color for both themes
                font="/fonts/COOPBL.TTF"
              >
                Coursedog
              </Text>
              <Text
                position={[0, isMobile ? 2.5 : 3, 0]}
                fontSize={isMobile ? 0.35 : 0.24}
                color={darkmode ? "white" : "#383842"}
                font="/fonts/SF-Pro-Text-Regular.otf"
              >
                UI Designer
              </Text>
              {!isMobile && (
                <Text
                  position={[0, 2.3, 0]}
                  fontSize={0.24}
                  color={darkmode ? "#b4b6bc" : "#777777"}
                  font="/fonts/SF-Pro-Text-Regular.otf"
                >
                  2018 - 2019
                </Text>
              )}
            </Billboard>
          )}
          <RoundedBox args={[1.5, 1, 1.5]} radius={0.2} smoothness={10}>
            <meshStandardMaterial color="white" metalness={0.4} roughness={0.3} />
          </RoundedBox>
          <FloatingGroup active={false}>
            <mesh scale={2.0} castShadow>
              <DogTrophyModel position={[0, 0.39, 0]} />
            </mesh>
          </FloatingGroup>
          <pointLight
            position={[0, 2, 0]}
            intensity={hoveredObject === "coursedog" ? 25 : 0.1}
            distance={60}
            color="lightblue"
            castShadow
          />
        </animated.mesh>
      </group>
      */}

      <animated.mesh
        position={[-3.0, 0, -3.6]}
        castShadow
        scale={lampSpring.scale.to((s) => [s, s, s])}
        onPointerOver={() => {
          setHoveredObject("lamp");
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHoveredObject(null);
          document.body.style.cursor = "default";
        }}
        onClick={handleBubblesClick}
      >
        {(hoveredObject === "lamp" || isMobile) && (
          <Billboard>
            <Text
              position={[0, isMobile ? 3.45 : 3.7, 0]}
              fontSize={isMobile ? 0.6 : 0.4}
              color={darkmode ? '#ffffff' : "#383842"}
              font="/fonts/RadioGrotesk-Bold.otf"
            >
              Bubbles
            </Text>
            <Text
              position={[0, isMobile ? 2.85 : 3.3, 0]}
              fontSize={isMobile ? 0.35 : 0.24}
              color={darkmode ? '#e2e3e7' : "#383842"}
              font="/fonts/SF-Pro-Text-Regular.otf"
            >
              Founding Product Designer
            </Text>
            {!isMobile && (
              <Text
                position={[0, 2.95, 0]}
                fontSize={0.24}
                color={darkmode ? "#b4b6bc" : "#777777"}
                font="/fonts/SF-Pro-Text-Regular.otf"
              >
                2021 - 2024
              </Text>
            )}
          </Billboard>
        )}
        <FloatingGroup active>
          <mesh position={[0, 1.5, 0]}>
            <sphereGeometry args={[0.6, 32, 32]} />
            <meshStandardMaterial
              color="white"
              transparent
              opacity={0.4}
              metalness={0.9}
              roughness={0.1}
              envMapIntensity={0.5}
            />
            <primitive object={gradientShaderRef.current || new THREE.ShaderMaterial} ref={sphereRef} />
          </mesh>

          <mesh position={[0, 1.5, 0]}>
            <sphereGeometry args={[0.608, 33, 33]} />
            <meshStandardMaterial
              color="gray"
              metalness={1}
              roughness={0.3}
              transparent
              opacity={0.1}
              envMapIntensity={1}
            />
          </mesh>
        </FloatingGroup>
        <EngravedBox
          text=""
          position={[0, 0.4, 0]}
          args={PEDESTAL_SIZE}
          color={pedestalColor}
          {...(darkmode && darkPedestalFinish)}
        />
        <pointLight
          position={[0, 1.3, 0]}
          intensity={hoveredObject === "lamp" ? 2 : 0.1}
          distance={10}
          color="pink"
          castShadow
        />
      </animated.mesh>

      {/* TV */}

      <animated.mesh
        position={[3, 0, 3]}
        rotation={[0, -Math.PI / 2, 0]}
        castShadow
        scale={tvSpring.scale.to((s) => [s, s, s])}
        onPointerOver={() => {
          setHoveredObject("tv");
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHoveredObject(null);
          document.body.style.cursor = "default";
        }}
        onClick={handleFreelanceClick}
      >
        {(hoveredObject === "tv" || isMobile) && (
          <Billboard>
            <Text
              position={[0, isMobile ? 3.6 : 3.6, 0]}
              fontSize={isMobile ? 0.6 : 0.4}
              color={darkmode ? '#ffffff' : "#383842"}
              font="/fonts/RadioGrotesk-Bold.otf"
            >
              Freelance
            </Text>
            <Text
              position={[0, isMobile ? 3 : 3.15, 0]}
              fontSize={isMobile ? 0.35 : 0.24}
              color={darkmode ? '#e2e3e7' : "#383842"}
              font="/fonts/SF-Pro-Text-Regular.otf"
            >
              Design, motion & art
            </Text>
            {!isMobile && (
              <Text
                position={[0, 2.76, 0]}
                fontSize={0.24}
                color={darkmode ? "#b4b6bc" : "#777777"}
                font="/fonts/SF-Pro-Text-Regular.otf"
              >
                Since 2011
              </Text>
            )}
          </Billboard>
        )}
        <RoundedBox
          args={PEDESTAL_SIZE}
          radius={0.2}
          smoothness={10}
          position={[0, 0.4, 0.1]}
        >
          <meshStandardMaterial
            color={pedestalColor}
            metalness={0.3}
            roughness={0.4}
            {...(darkmode && darkPedestalFinish)}
          />
        </RoundedBox>
        <FloatingGroup active={false}>
          <GlassyTVScreen active={hoveredObject === 'tv'} />
          <mesh position={[0, 1.3, 0.1]}>
            <boxGeometry args={[1.5, 1.6, 1]} />
            <meshStandardMaterial
              color="#333333"
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>

          <mesh position={[0.55, 0.92, 0.15]}>
            <boxGeometry args={[0.15, 0.15, 1]} />
            <meshStandardMaterial
              color="#fa6600"
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0.35, 0.92, 0.15]}>
            <boxGeometry args={[0.17, 0.15, 1]} />
            <meshStandardMaterial
              color="#555555"
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0.15, 0.92, 0.15]}>
            <boxGeometry args={[0.17, 0.15, 1]} />
            <meshStandardMaterial
              color="#555555"
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[-0.05, 0.92, 0.15]}>
            <boxGeometry args={[0.17, 0.15, 1]} />
            <meshStandardMaterial
              color="#555555"
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 1.55, 0.61]} castShadow>
            <planeGeometry args={[1.2, 0.9]} />
            {hoveredObject === "tv" && <primitive object={tvScreenShaderMaterial} ref={tvScreenRef} />}
          </mesh>
        </FloatingGroup>
        <pointLight
          position={[-1.2, 1.8, 1.0]}
          intensity={hoveredObject === "tv" ? 1.0 : 0.2}
          distance={100}
          color="#444400"
          castShadow
        />
      </animated.mesh>

      {/* Bird */}
      <animated.mesh
        position={birdSpring.position.to((x, y, z) => [x, y, z])}
        scale={birdSpring.scale.to((s) => [s, s, s])}
        onPointerOver={() => {
          setHoveredObject("bird");
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHoveredObject(null);
          document.body.style.cursor = "default";
        }}
        onClick={handleCamblyClick}
        castShadow
      >
        {(hoveredObject === "bird" || isMobile) && (
          <Billboard>
            <Text
              position={[0, 2.7, 0]}
              fontSize={isMobile ? 0.6 : 0.43}
              color={darkmode ? '#ffffff' : "#383842"}
              font="/fonts/RadioGrotesk-Bold.otf"
            >
              Cambly
            </Text>
            <Text
              position={[0, isMobile ? 2.1 : 2.28, 0]}
              fontSize={isMobile ? 0.35 : 0.27}
              color={darkmode ? '#e2e3e7' : "#383842"}
              font="/fonts/SF-Pro-Text-Regular.otf"
            >
              Product Designer who Codes
            </Text>
            {!isMobile && (
              <Text
                position={[0, 1.9, 0]}
                fontSize={0.27}
                color={darkmode ? "#b4b6bc" : "#777777"}
                font="/fonts/SF-Pro-Text-Regular.otf"
              >
                2019 - 2021
              </Text>
            )}
          </Billboard>
        )}
        <RoundedBox args={PEDESTAL_SIZE} radius={0.2} smoothness={10} position={[0, -0.15, 0]}>
          <meshStandardMaterial
            color={pedestalColor}
            metalness={0.4}
            roughness={0.3}
            {...(darkmode && darkPedestalFinish)}
          />
        </RoundedBox>
        <pointLight
          position={[12.1, 2, -7.2]}
          intensity={hoveredObject === "bird" ? 25 : 0.1}
          distance={59}
          color="orange"
          castShadow
        />
        <FloatingGroup active={false}>
          <mesh scale={3.0} castShadow>
            <BirdModel position={[0, 0.29, 0]} />
          </mesh>
        </FloatingGroup>
      </animated.mesh>

      {/* Meta */}
      <animated.mesh
        position={[-3, 0.55, 3]}
        scale={metaSpring.scale.to((s) => [s, s, s])}
        onPointerOver={() => {
          setHoveredObject("meta");
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHoveredObject(null);
          document.body.style.cursor = "default";
        }}
        onClick={handleMetaClick}
        castShadow
      >
        {(hoveredObject === "meta" || isMobile) && (
          <Billboard>
            <Text
              position={[0, isMobile ? 2.2 : 2.6, 0]}
              fontSize={isMobile ? 0.5 : 0.34}
              color={darkmode ? '#ffffff' : "#383842"}
              font="/fonts/RadioGrotesk-Bold.otf"
            >
              Meta
            </Text>
            <Text
              position={[0, isMobile ? 1.72 : 2.26, 0]}
              fontSize={isMobile ? 0.3 : 0.2}
              color={darkmode ? '#e2e3e7' : "#383842"}
              font="/fonts/SF-Pro-Text-Regular.otf"
            >
              Product Designer
            </Text>
            {!isMobile && (
              <Text
                position={[0, 1.96, 0]}
                fontSize={0.2}
                color={darkmode ? "#b4b6bc" : "#777777"}
                font="/fonts/SF-Pro-Text-Regular.otf"
              >
                2025 - now
              </Text>
            )}
          </Billboard>
        )}
        <EngravedBox
          text="CURRENT"
          position={[0, -0.15, 0]}
          args={PEDESTAL_SIZE}
          rotation={[0, -Math.PI / 2, 0]}
          color={pedestalColor}
          {...(darkmode && darkPedestalFinish)}
          textColor={darkmode ? "#9a9eab" : "#86868f"}
          textSize={0.16}
        />
        <FloatingGroup active={false}>
          <MetaLogoModel position={[0, 0.35, 0]} scale={0.6} glowing={hoveredObject === "meta"} />
        </FloatingGroup>
      </animated.mesh>
      </group>
    </group>
  );
};

  export default React.memo(LivingRoom)