"use client";

import { useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useRef, type PointerEvent } from "react";

const ringSteps = 72;
const tubeSteps = 18;
const spring = { stiffness: 130, damping: 24, mass: 0.6 };

type Point = { x: number; y: number; z: number };

const mesh = Array.from({ length: ringSteps }, (_, ring) => {
  const angle = (ring / ringSteps) * 2 * Math.PI;
  const ripple = Math.cos(angle * 3);
  return Array.from({ length: tubeSteps }, (_, tube) => {
    const twist = (tube / tubeSteps) * 2 * Math.PI + angle * 2;
    const radius = 1.07 + (0.34 + 0.07 * ripple) * Math.cos(twist);
    return {
      x: radius * Math.cos(angle),
      y: radius * Math.sin(angle),
      z: 0.43 * Math.sin(twist) + 0.16 * ripple,
    };
  });
});

function drawMesh(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  pitch: number,
  yaw: number,
  violet: string,
  lime: string,
) {
  const roll = -0.47;
  const sinPitch = Math.sin(pitch);
  const cosPitch = Math.cos(pitch);
  const sinYaw = Math.sin(yaw);
  const cosYaw = Math.cos(yaw);
  const sinRoll = Math.sin(roll);
  const cosRoll = Math.cos(roll);
  const scale = Math.min(width, height) * 0.285;

  const projected = mesh.map((ring) => ring.map(({ x, y, z }) => {
    const tiltedY = y * cosPitch - z * sinPitch;
    const tiltedZ = y * sinPitch + z * cosPitch;
    const rotatedX = x * cosYaw + tiltedZ * sinYaw;
    const depth = tiltedZ * cosYaw - x * sinYaw;
    const perspective = 4.8 / (4.8 - depth);
    return {
      x: width * 0.5 + (rotatedX * cosRoll - tiltedY * sinRoll) * scale * perspective,
      y: height * 0.5 - (rotatedX * sinRoll + tiltedY * cosRoll) * scale * perspective,
      z: depth,
    };
  }));

  const faces: { corners: [Point, Point, Point, Point]; depth: number; facing: number }[] = [];
  for (let ring = 0; ring < ringSteps; ring += 1) {
    const nextRing = (ring + 1) % ringSteps;
    for (let tube = 0; tube < tubeSteps; tube += 1) {
      const nextTube = (tube + 1) % tubeSteps;
      const a = projected[ring][tube];
      const b = projected[nextRing][tube];
      const c = projected[nextRing][nextTube];
      const d = projected[ring][nextTube];
      const ab = Math.hypot(b.x - a.x, b.y - a.y);
      const ad = Math.hypot(d.x - a.x, d.y - a.y);
      const cross = (b.x - a.x) * (d.y - a.y) - (b.y - a.y) * (d.x - a.x);
      if (cross >= 0) continue;

      faces.push({
        corners: [a, b, c, d],
        depth: (a.z + b.z + c.z + d.z) / 4,
        facing: -cross / (ab * ad),
      });
    }
  }

  // Paint the farther faces first so the mesh hides its own far side.
  faces.sort((a, b) => a.depth - b.depth);
  context.clearRect(0, 0, width, height);
  context.lineWidth = 0.72;

  for (const { corners: [a, b, c, d], depth, facing } of faces) {
    const accent = depth > 0.11 ? lime : violet;
    context.beginPath();
    context.moveTo(a.x, a.y);
    context.lineTo(b.x, b.y);
    context.lineTo(c.x, c.y);
    context.lineTo(d.x, d.y);
    context.closePath();
    context.fillStyle = "rgb(15, 18, 14)";
    context.fill();
    context.fillStyle = accent;
    context.globalAlpha = 0.015 + facing * 0.13;
    context.fill();
    context.strokeStyle = accent;
    context.globalAlpha = 0.17 + facing * 0.35 + Math.max(0, depth) * 0.13;
    context.stroke();
    context.globalAlpha = 1;
  }
}

export function HeroGraphic() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();
  const pitch = useSpring(0.76, spring);
  const yaw = useSpring(-0.3, spring);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const tokens = getComputedStyle(canvas);
    const violet = tokens.getPropertyValue("--color-secondary").trim();
    const lime = tokens.getPropertyValue("--color-primary").trim();
    let width = 0;
    let height = 0;
    let frame = 0;

    const queueDraw = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (width && height) {
          drawMesh(context, width, height, pitch.get(), yaw.get(), violet, lime);
        }
      });
    };

    const observer = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      const resolution = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * resolution);
      canvas.height = Math.round(height * resolution);
      context.setTransform(resolution, 0, 0, resolution, 0, 0);
      queueDraw();
    });

    observer.observe(canvas);
    const stopPitch = pitch.on("change", queueDraw);
    const stopYaw = yaw.on("change", queueDraw);

    return () => {
      observer.disconnect();
      stopPitch();
      stopYaw();
      cancelAnimationFrame(frame);
    };
  }, [pitch, yaw]);

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    yaw.set(-0.3 + ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.65);
    pitch.set(0.76 + ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.55);
  }

  function resetTilt() {
    pitch.set(0.76);
    yaw.set(-0.3);
  }

  return (
    <div className="hero-graphic" aria-hidden="true" onPointerMove={tilt} onPointerLeave={resetTilt}>
      <div className="hero-graphic__orbit" />
      <canvas ref={canvasRef} />
    </div>
  );
}

