"use client";

import React, { Suspense, useRef, useState, useEffect, useMemo, useSyncExternalStore } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  useGLTF,
  PerspectiveCamera,
  Environment,
  Float,
  Center,
  ContactShadows,
  useAnimations,
  TransformControls,
  useProgress,
} from "@react-three/drei";
import * as THREE from "three";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  EffectComposer,
  Bloom,
  Vignette,
  SMAA,
} from "@react-three/postprocessing";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useLessonStore } from "@/features/lessons/store/useLessonStore";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

// follows the system "reduce motion" setting, also when it changes while the page is open
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(REDUCED_MOTION_QUERY);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

// watches the class next-themes puts on <html>, so the scene follows the applied theme
const subscribeToThemeClass = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
};

// the page background token, so the scene background matches the interface in both themes
function useThemeBackground() {
  const background = useSyncExternalStore(
    subscribeToThemeClass,
    () => getComputedStyle(document.documentElement).getPropertyValue("--background").trim(),
    () => "",
  );
  const isPaper = useSyncExternalStore(
    subscribeToThemeClass,
    () => !document.documentElement.classList.contains("dark"),
    () => false,
  );
  return { background, isPaper };
}

// materials lightened in the papel theme, and the white they move toward
const PAPER_LIGHTENED_MATERIALS = new Set(["mat21"]);
const PAPER_WHITE = new THREE.Color("white");

// where the draggable light starts, also shown in the inspector until it moves
const LIGHT_START: [number, number, number] = [-0.2, 0.9, -0.5];

const LIGHT_INITIAL = { color: "#ffcc00", intensity: 12, position: LIGHT_START };

const AXES = [
  { axis: "x", className: "text-axis-x-fg" },
  { axis: "y", className: "text-axis-y-fg" },
  { axis: "z", className: "text-axis-z-fg" },
] as const;

type Vec3 = [number, number, number];

type LightState = {
  color: string;
  intensity: number;
  position: Vec3;
};

interface ClassroomSceneProps {
  // tells the page that the suspense boundary resolved
  onLoaded: () => void;
  reducedMotion: boolean;
  light: LightState;
  // reports where the light was dragged, for the inspector
  onLightMove: (position: Vec3) => void;
}

function ClassroomScene({ onLoaded, reducedMotion, light, onLightMove }: ClassroomSceneProps) {
  const { background, isPaper } = useThemeBackground();
  const groupRef = useRef<THREE.Group>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const sphereRef = useRef<THREE.Mesh>(null!);

  const { size } = useThree();
  const { scene, animations } = useGLTF("/3d/classroom.glb");
  const { actions } = useAnimations(animations, groupRef);
  const [isDragging, setIsDragging] = useState(false);

  const { color: lightColor, intensity: lightIntensity } = light;

  const movementAmplitude = 0.5;
  const basePosition = { x: 0.9, y: 1.2, z: 2.8 };

  const responsiveFov = useMemo(() => {
    return size.width < 768 ? 55 : 35;
  }, [size.width]);

  // reports the end of loading as soon as the scene mounts
  useEffect(() => {
    onLoaded();
  }, [onLoaded]);

  useEffect(() => {
    if (animations.length > 0) {
      const firstAction = actions[Object.keys(actions)[0] as string];
      if (firstAction) firstAction.fadeIn(0.5).play();
    }
  }, [actions, animations]);

  useMemo(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;

        const mesh = child as THREE.Mesh;
        const material = mesh.material as THREE.MeshStandardMaterial;

        if (material.emissive) {
          material.emissive.setHex(0x000000);
        }

        material.envMapIntensity = 0.4;
        material.needsUpdate = true;
      }

      if ((child as THREE.Light).isLight) {
        (child as THREE.Light).intensity = 0.5;
      }
    });
  }, [scene]);

  // papel: the floor and walls share the dark gray "mat21"; it is lightened so the room sits on paper.
  // the scene is cached by useGLTF, so the original color is kept to restore it in the viewport theme
  useEffect(() => {
    scene.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;
      const material = mesh.material as THREE.MeshStandardMaterial;
      if (!PAPER_LIGHTENED_MATERIALS.has(material.name)) return;
      material.userData.baseColor ??= material.color.clone();
      material.color.copy(material.userData.baseColor);
      if (isPaper) material.color.lerp(PAPER_WHITE, 0.55);
    });
  }, [scene, isPaper]);

  // the camera drifts with the mouse; reduced motion keeps it still
  useFrame((state) => {
    if (!cameraRef.current || isDragging) return;

    // the camera still has to aim at the room, it just stops following the mouse
    if (reducedMotion) {
      cameraRef.current.lookAt(0, 0.4, 0);
      return;
    }

    const targetX = basePosition.x + state.mouse.x * movementAmplitude;
    const targetY = basePosition.y + state.mouse.y * movementAmplitude;

    cameraRef.current.position.x = THREE.MathUtils.lerp(
      cameraRef.current.position.x,
      targetX,
      0.05,
    );
    cameraRef.current.position.y = THREE.MathUtils.lerp(
      cameraRef.current.position.y,
      targetY,
      0.05,
    );

    cameraRef.current.lookAt(0, 0.4, 0);
  });

  return (
    <>
      <PerspectiveCamera
        makeDefault
        ref={cameraRef}
        position={[basePosition.x, basePosition.y, basePosition.z]}
        fov={responsiveFov}
      />

      {/* the postprocessing output is opaque, so the scene paints the page background itself */}
      {background && <color attach="background" args={[background]} />}

      <Environment preset="apartment" />

      {/* papel: a white sky light lifts the room, so shadows read light gray instead of black */}
      {isPaper && <hemisphereLight args={["white", "white", 0.6]} />}

      <TransformControls
        mode="translate"
        position={LIGHT_START}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onObjectChange={() => {
          const { x, y, z } = sphereRef.current.getWorldPosition(new THREE.Vector3());
          onLightMove([x, y, z]);
        }}
      >
        <mesh ref={sphereRef} castShadow>
          <sphereGeometry args={[0.18, 32, 32]} />
          <meshStandardMaterial
            color={lightColor}
            emissive={lightColor}
            emissiveIntensity={2}
          />
          <pointLight
            castShadow
            intensity={lightIntensity}
            distance={10}
            color={lightColor}
            shadow-mapSize={[2048, 2048]}
            shadow-bias={0.0005}
            shadow-normalBias={0.02}
            shadow-radius={4}
          />
        </mesh>
      </TransformControls>

      <directionalLight
        position={[5, 10, 5]}
        intensity={0.5}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={0.0001}
      />

      <Float enabled={!reducedMotion} speed={1.5} rotationIntensity={0.1} floatIntensity={0.4}>
        <Center top position={[0, -0.5, 0]}>
          <group ref={groupRef}>
            <primitive
              object={scene}
              scale={1}
              rotation={[0, -Math.PI / 12, 0]}
              position={[-0.25, 0.05, 0.25]}
            />
          </group>
        </Center>
      </Float>

      <ContactShadows
        position={[0, -0.5, 0]}
        opacity={isPaper ? 0.08 : 0.15}
        scale={10}
        blur={2.5}
        far={1}
      />

      {/* no depth of field: it blurred most of the room. the dark vignette only fits the viewport theme */}
      <EffectComposer multisampling={0}>
        <SMAA />
        <Bloom
          luminanceThreshold={1.2}
          mipmapBlur
          // papel already has bright whites, so the glow is softer there
          intensity={isPaper ? 0.5 : 1.4}
        />
        <Vignette
          eskil={false}
          offset={0.1}
          darkness={isPaper ? 0 : 1.1}
        />
      </EffectComposer>
    </>
  );
}

// light inspector, docked at the top left near the light; hidden below 900px, where it would cover the scene
function LightInspector({ light, onChange }: { light: LightState; onChange: (light: LightState) => void }) {
  return (
    <section
      aria-labelledby="light-inspector-title"
      className="surface-card pointer-events-auto absolute left-8 top-8 flex w-56 flex-col gap-4 rounded-xl p-4 max-[900px]:hidden"
    >
      <h2 id="light-inspector-title" className="font-mono text-sm font-normal tracking-normal">pointLight</h2>

      <div className="flex items-center justify-between gap-3">
        <Label htmlFor="light-color">Cor</Label>
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-muted-foreground">{light.color}</span>
          <input
            id="light-color"
            type="color"
            value={light.color}
            onChange={(e) => onChange({ ...light, color: e.target.value })}
            className="h-7 w-10 cursor-pointer rounded-sm border border-input bg-transparent p-0.5"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="light-intensity">Intensidade</Label>
          <span className="font-mono text-xs text-muted-foreground">{light.intensity.toFixed(1)}</span>
        </div>
        <input
          id="light-intensity"
          type="range"
          min="6"
          max="18"
          step="0.5"
          value={light.intensity}
          onChange={(e) => onChange({ ...light, intensity: parseFloat(e.target.value) })}
          className="w-full cursor-pointer"
          style={{ accentColor: light.color }}
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-medium text-foreground">Posição</span>
        <p className="sr-only">Arraste a esfera de luz na cena para mudar a posição.</p>
        <div className="grid grid-cols-3 gap-1.5">
          {AXES.map(({ axis, className }, index) => (
            <span
              key={axis}
              className={cn("surface-tint flex items-baseline justify-between rounded-sm px-2 py-1 font-mono text-xs", className)}
            >
              {axis}
              <span className="text-foreground">{light.position[index].toFixed(2)}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const EXTERNAL_LINK = "underline underline-offset-2 transition-colors duration-fast ease-out hover:text-foreground";

// authors and version, shown in a small floating pill
function Credits({ className }: { className?: string }) {
  return (
    <footer className={cn("flex-col gap-0.5 text-xs text-muted-foreground", className)}>
      <p>
        Desenvolvido por <span className="font-medium text-foreground">João Paulo Militão</span> (
        <a href="https://github.com/jaopaulomilitao" target="_blank" rel="noreferrer" className={EXTERNAL_LINK}>
          GitHub<span className="sr-only"> (abre em nova aba)</span>
        </a>
        ,{" "}
        <a href="https://www.linkedin.com/in/joao-paulo-militao/" target="_blank" rel="noreferrer" className={EXTERNAL_LINK}>
          LinkedIn<span className="sr-only"> (abre em nova aba)</span>
        </a>
        )
      </p>
      <p>
        Orientado por <span className="font-medium text-foreground">Iális Cavalcante de Paula Junior</span> (
        <a href="https://www.linkedin.com/in/ialis-cavalcante-046b3513/" target="_blank" rel="noreferrer" className={EXTERNAL_LINK}>
          LinkedIn<span className="sr-only"> (abre em nova aba)</span>
        </a>
        )
      </p>
      <span className="font-mono text-[11px]">v0.2.0</span>
    </footer>
  );
}

export default function HomePage() {
  const [hasMounted, setHasMounted] = useState(false);
  // tracks the 3d model loading, to fade the loading screen out
  const [isSceneLoaded, setIsSceneLoaded] = useState(false);
  const { progress } = useProgress();
  const reducedMotion = usePrefersReducedMotion();
  const [light, setLight] = useState<LightState>(LIGHT_INITIAL);

  // "start with the first lesson" goes straight to it once the list is in; until then, to /learn
  const lessons = useLessonStore((state) => state.lessons);
  const loadLessons = useLessonStore((state) => state.loadLessons);
  const firstLesson = lessons.find((lesson) => lesson.visible !== false && lesson.id);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (lessons.length === 0) loadLessons();
  }, [lessons.length, loadLessons]);

  if (!hasMounted) return null;

  const percent = Math.round(progress);

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-background">
      {/* loading screen with the real gltf progress */}
      <div
        aria-hidden={isSceneLoaded}
        className={cn(
          "absolute inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-background transition-opacity duration-slow ease-out",
          isSceneLoaded && "pointer-events-none opacity-0",
        )}
      >
        <div
          role="progressbar"
          aria-label="Carregando a cena 3D"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="surface-field h-1.5 w-32 overflow-hidden rounded-full"
        >
          <div
            className="h-full rounded-full bg-foreground transition-[width] duration-base ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="font-mono text-xs text-muted-foreground">carregando cena · {percent}%</span>
      </div>

      {/* interface over the scene; only its controls take the pointer, so the light stays draggable */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 z-20 transition-[opacity,translate] duration-slow ease-out",
          isSceneLoaded ? "opacity-100" : "translate-y-2 opacity-0",
        )}
      >
        <LightInspector light={light} onChange={setLight} />

        {/* credits: a small pill at the top center, moving to the bottom center on wide screens */}
        <Credits className="surface-card pointer-events-auto absolute left-1/2 top-4 flex w-[calc(100%-2rem)] -translate-x-1/2 rounded-xl px-4 py-2.5 text-center sm:w-max xl:bottom-6 xl:top-auto" />

        {/* hero: a compact card in the corner, so the scene keeps the screen */}
        <section className="surface-card pointer-events-auto absolute inset-x-4 bottom-4 flex flex-col gap-3 rounded-xl p-5 sm:inset-x-auto sm:bottom-8 sm:right-8 sm:w-96 sm:gap-4 md:p-8">
          {/* eslint-disable-next-line @next/next/no-img-element -- small svg, same as the sidebar */}
          <img src="/ui/logo-horizontal.svg" alt="Graphics is Cool" className="h-7 self-start sm:mb-2 sm:h-9" />
          <h1 className="text-2xl leading-[1.05] sm:text-3xl md:text-4xl">Aprenda computação gráfica mexendo na luz.</h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            Lições práticas de Three.js da disciplina de Computação Gráfica da UFC Sobral. Arraste a luz da cena e veja a sombra responder.
          </p>
          <div className="flex flex-col gap-2 sm:mt-2">
            <Button variant="practice" size="lg" asChild className="w-full">
              <Link href={firstLesson ? `/learn/${firstLesson.id}` : "/learn"}>
                Começar pela primeira lição
                <ArrowRight />
              </Link>
            </Button>
            <Button variant="ghost" size="lg" asChild className="w-full">
              <Link href="/login">Já tenho conta</Link>
            </Button>
          </div>
        </section>
      </div>

      {/* the canvas paints its own background and sits below the interface */}
      <div className="absolute inset-0 z-10">
        <Canvas
          shadows
          dpr={[1, 2]}
          gl={{
            antialias: false,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.0,
          }}
        >
          <Suspense fallback={null}>
            <ClassroomScene
              onLoaded={() => setIsSceneLoaded(true)}
              reducedMotion={reducedMotion}
              light={light}
              onLightMove={(position) => setLight((current) => ({ ...current, position }))}
            />
          </Suspense>
        </Canvas>
      </div>
    </main>
  );
}

useGLTF.preload("/3d/classroom.glb");