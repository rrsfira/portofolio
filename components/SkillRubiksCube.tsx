"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Html, OrbitControls, RoundedBox } from "@react-three/drei";
import { MathUtils, type Group } from "three";
import { skills } from "@/lib/data";

const CUBELET_SIZE = 0.96;
const CUBELET_STEP = 1.04;
const FACE_OFFSET = CUBELET_STEP + CUBELET_SIZE / 2 + 0.018;

type Skill = (typeof skills)[number];

type Props = {
  selectedIndex: number | null;
  onSelect: (index: number) => void;
};

type Face = "front" | "right" | "top";

type FaceAssignment = {
  skill: Skill;
  index: number;
  face: Face;
  row: number;
  column: number;
};

const faces: Face[] = ["front", "right", "top"];

const assignments: FaceAssignment[] = skills.slice(0, 27).map((skill, index) => {
  const faceIndex = Math.floor(index / 9);
  const localIndex = index % 9;
  return {
    skill,
    index,
    face: faces[faceIndex],
    row: Math.floor(localIndex / 3),
    column: localIndex % 3,
  };
});

const faceColors = ["#08b8d3", "#1f65e8", "#13a85d", "#f0bf18", "#ef332b"];

function getTileTransform(face: Face, row: number, column: number) {
  const coordinate = (value: number) => (value - 1) * CUBELET_STEP;

  if (face === "front") {
    return {
      position: [coordinate(column), -coordinate(row), FACE_OFFSET] as [
        number,
        number,
        number,
      ],
      rotation: [0, 0, 0] as [number, number, number],
    };
  }

  if (face === "right") {
    return {
      position: [FACE_OFFSET, -coordinate(row), -coordinate(column)] as [
        number,
        number,
        number,
      ],
      rotation: [0, Math.PI / 2, 0] as [number, number, number],
    };
  }

  return {
    position: [coordinate(column), FACE_OFFSET, coordinate(row)] as [
      number,
      number,
      number,
    ],
    rotation: [-Math.PI / 2, 0, 0] as [number, number, number],
  };
}

function SkillTile({
  assignment,
  selected,
  onSelect,
}: {
  assignment: FaceAssignment;
  selected: boolean;
  onSelect: (index: number) => void;
}) {
  const Icon = assignment.skill.icon;
  const { position, rotation } = getTileTransform(
    assignment.face,
    assignment.row,
    assignment.column,
  );
  const pointerDown = useRef<{ x: number; y: number } | null>(null);
  const popRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  const accent = assignment.skill.accent || faceColors[assignment.index % faceColors.length];

  useFrame((_, delta) => {
    if (!popRef.current) return;
    const targetZ = selected ? 0.14 : hovered ? 0.08 : 0;
    const targetScale = selected ? 1.07 : hovered ? 1.04 : 1;
    const step = 1 - Math.exp(-12 * delta);

    popRef.current.position.z = MathUtils.lerp(popRef.current.position.z, targetZ, step);
    const nextScale = MathUtils.lerp(popRef.current.scale.x, targetScale, step);
    popRef.current.scale.setScalar(nextScale);
  });

  return (
    <group
      position={position}
      rotation={rotation}
      onPointerDown={(event) => {
        event.stopPropagation();
        pointerDown.current = { x: event.clientX, y: event.clientY };
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={(event) => {
        event.stopPropagation();
        setHovered(false);
      }}
      onClick={(event) => {
        event.stopPropagation();
        const start = pointerDown.current;
        const moved = start
          ? Math.hypot(event.clientX - start.x, event.clientY - start.y)
          : 0;
        pointerDown.current = null;
        if (moved < 8) onSelect(assignment.index);
      }}
    >
      <group ref={popRef}>
        <RoundedBox
          args={[CUBELET_SIZE, CUBELET_SIZE, 0.11]}
          radius={0.1}
          smoothness={5}
          position={[0, 0, 0.03]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color={accent}
            roughness={0.2}
            metalness={0.02}
            clearcoat={0.85}
            clearcoatRoughness={0.16}
            emissive={accent}
            emissiveIntensity={selected ? 0.22 : hovered ? 0.09 : 0}
          />
        </RoundedBox>

        <Html
          position={[0, 0, 0.085]}
          center
          occlude
          style={{
            width: "32px",
            height: "32px",
            display: "grid",
            placeItems: "center",
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          <Icon
            aria-hidden="true"
            size={27}
            color="#fff"
            strokeWidth={1.8}
            style={{
              display: "block",
              width: "27px",
              height: "27px",
              filter: "drop-shadow(0 1px 2px rgba(0,0,0,.4))",
            }}
          />
        </Html>
      </group>
    </group>
  );
}

function CubeModel({
  selectedIndex,
  onSelect,
  isDragging,
  isHovered,
}: Props & { isDragging: boolean; isHovered: boolean }) {
  const groupRef = useRef<Group>(null);
  const cubelets = useMemo(() => {
    const values: [number, number, number][] = [];
    for (let x = -1; x <= 1; x += 1) {
      for (let y = -1; y <= 1; y += 1) {
        for (let z = -1; z <= 1; z += 1) {
          values.push([x * CUBELET_STEP, y * CUBELET_STEP, z * CUBELET_STEP]);
        }
      }
    }
    return values;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const targetY = Math.sin(t * 1.45) * 0.085;
    groupRef.current.position.y = MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      1 - Math.exp(-6 * delta)
    );

    if (!isDragging && !isHovered && selectedIndex === null) {
      groupRef.current.rotation.y += delta * 0.18;
      groupRef.current.rotation.x = 0.08 + Math.sin(t * 0.7) * 0.04;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.08, -0.22, -0.04]}>
      {cubelets.map(([x, y, z], index) => (
        <RoundedBox
          key={`cubelet-${index}`}
          args={[CUBELET_SIZE, CUBELET_SIZE, CUBELET_SIZE]}
          radius={0.09}
          smoothness={4}
          position={[x, y, z]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color="#080a0e"
            roughness={0.3}
            metalness={0.12}
            clearcoat={0.35}
            clearcoatRoughness={0.22}
          />
        </RoundedBox>
      ))}

      {assignments.map((assignment) => (
        <SkillTile
          key={`${assignment.face}-${assignment.index}`}
          assignment={assignment}
          selected={selectedIndex === assignment.index}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

function Scene({
  selectedIndex,
  onSelect,
  isHovered,
}: Props & { isHovered: boolean }) {
  const [isDragging, setIsDragging] = useState(false);

  return (
    <>
      <ambientLight intensity={0.48} />
      <hemisphereLight color="#dcecff" groundColor="#05060a" intensity={0.7} />
      <directionalLight
        position={[-4, 6, 5]}
        intensity={2.2}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0002}
      />
      <pointLight position={[-4, 2, 3]} intensity={8} distance={9} color="#258bff" />
      <pointLight position={[4, 2, -2]} intensity={7} distance={8} color="#ff6d38" />

      <CubeModel
        selectedIndex={selectedIndex}
        onSelect={onSelect}
        isDragging={isDragging}
        isHovered={isHovered}
      />

      <ContactShadows
        position={[0, -1.75, 0]}
        scale={5.5}
        opacity={0.5}
        blur={2.4}
        far={3.5}
        resolution={256}
        color="#000000"
      />

      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={false}
        minDistance={6}
        maxDistance={10}
        dampingFactor={0.08}
        enableDamping
        rotateSpeed={0.75}
        onStart={() => setIsDragging(true)}
        onEnd={() => setIsDragging(false)}
      />
    </>
  );
}

export function SkillRubiksCube(props: Props) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="skill-rubiks-cube"
      role="group"
      aria-label="Interactive 3D Rubik's cube of development skills"
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
    >
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [4.92, 4.25, 5.85], fov: 37.5, near: 0.1, far: 100 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <Scene {...props} isHovered={isHovered} />
      </Canvas>
      <div className="sr-only">
        {skills.map((skill, index) => (
          <button
            key={skill.name}
            type="button"
            onClick={() => props.onSelect(index)}
          >
            Select {skill.name}
          </button>
        ))}
      </div>
    </div>
  );
}
