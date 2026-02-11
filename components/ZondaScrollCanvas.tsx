"use client";

import { useScroll, useTransform, MotionValue, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface ZondaScrollCanvasProps {
  scrollYProgress: MotionValue<number>;
  totalFrames: number;
  imageFolderPath: string;
}

export default function ZondaScrollCanvas({
  scrollYProgress,
  totalFrames,
  imageFolderPath,
}: ZondaScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Transform scroll progress (0-1) to frame index (0 to totalFrames - 1)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, totalFrames - 1]);

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    const loadImages = async () => {
      for (let i = 0; i < totalFrames; i++) {
        const img = new Image();
        const frameNumber = (i + 1).toString().padStart(3, "0");
        img.src = `${imageFolderPath}/ezgif-frame-${frameNumber}.jpg`;

        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
        });

        loadedImages[i] = img;
        loadedCount++;
      }
      setImages(loadedImages);
      setIsLoaded(true);
    };

    loadImages();
  }, [totalFrames, imageFolderPath]);

  // Draw frame on canvas when scroll acts
  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (!isLoaded || !canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const frameIdx = Math.min(
      totalFrames - 1,
      Math.max(0, Math.round(latest))
    );
    const img = images[frameIdx];

    if (!img) return;

    // Calculate scaling to "contain" logic
    // Canvas size is set by CSS (w-full h-full), but internal resolution needs DPr
    const dpr = window.devicePixelRatio || 1;
    // We only set canvas dimensions ONCE in a separate effect or if they change, 
    // to avoid clearing the canvas unnecessarily, but here we redraw every frame anyway.
    // Ideally, resize handler sets width/height.

    // Simple draw
    const draw = () => {
      const cw = canvas.width;
      const ch = canvas.height;

      // Clear
      ctx.clearRect(0, 0, cw, ch);

      // Contain logic
      const imgRatio = img.width / img.height;
      const canvasRatio = cw / ch;

      let drawW, drawH, offsetX, offsetY;

      if (canvasRatio > imgRatio) {
        // Canvas is wider than image -> fit height
        drawH = ch;
        drawW = ch * imgRatio;
        offsetX = (cw - drawW) / 2;
        offsetY = 0;
      } else {
        // Canvas is taller than image -> fit width
        drawW = cw;
        drawH = cw / imgRatio;
        offsetX = 0;
        offsetY = (ch - drawH) / 2;
      }

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    }

    requestAnimationFrame(draw);
  });

  // Handle Resize and Initial Setup
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      // Redraw current frame if possible
      const currentFrame = Math.round(frameIndex.get());
      if (images[currentFrame]) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          // Re-use draw logic (duplicated for now to avoid ref deps issues, or extract)
          // For simplicity, we just rely on next scroll event or force render, 
          // but let's just let the scroll event handle it or trigger a redraw if we needed.
        }
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial size

    return () => window.removeEventListener('resize', handleResize);
  }, [images, frameIndex, isLoaded]); // Images dependency ensures we redraw if images load late? No, useMotionValueEvent handles updates.


  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full object-contain pointer-events-none"
    />
  );
}
