import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { useIsMobile, usePrefersReducedMotion } from "../hooks/useMediaQueries";

const FRAME_COUNT = 60;

function framePath(index: number) {
  return `/frames/frame-${String(index + 1).padStart(3, "0")}.jpg`;
}

function drawImageCover(context: CanvasRenderingContext2D, image: HTMLImageElement, width: number, height: number) {
  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const x = (width - image.naturalWidth * scale) / 2;
  const y = (height - image.naturalHeight * scale) / 2;

  context.drawImage(image, x, y, image.naturalWidth * scale, image.naturalHeight * scale);
}

function drawRotatedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  angle: number,
  color: string,
  radius = 2,
) {
  context.save();
  context.translate(x, y);
  context.rotate(angle);
  context.fillStyle = color;
  context.beginPath();
  context.roundRect(-width / 2, -height / 2, width, height, radius);
  context.fill();
  context.restore();
}

function drawGazeboFallback(context: CanvasRenderingContext2D, width: number, height: number, frameIndex: number) {
  const progress = frameIndex / (FRAME_COUNT - 1);
  const burst = Math.sin(progress * Math.PI);
  const scale = Math.min(width / 1120, height / 760);
  const centerX = width / 2;
  const centerY = height * 0.54;
  const pine = "#D4A574";
  const oak = "#6B4226";
  const terracotta = "#A0522D";
  const forest = "#3D5A3D";

  context.clearRect(0, 0, width, height);

  const gradient = context.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#F5F0E8");
  gradient.addColorStop(0.55, "rgba(212, 165, 116, 0.2)");
  gradient.addColorStop(1, "#F5F0E8");
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);

  context.save();
  context.globalAlpha = 0.08;
  context.strokeStyle = oak;
  context.lineWidth = 1;
  for (let y = 40; y < height; y += 42) {
    context.beginPath();
    for (let x = -20; x < width + 20; x += 26) {
      const wave = Math.sin(x * 0.011 + y * 0.035 + progress * 2.4) * 7;
      if (x === -20) context.moveTo(x, y + wave);
      else context.lineTo(x, y + wave);
    }
    context.stroke();
  }
  context.restore();

  context.save();
  context.translate(centerX, centerY);
  context.scale(scale, scale);
  context.shadowColor = "rgba(107, 66, 38, 0.16)";
  context.shadowBlur = 28;
  context.shadowOffsetY = 16;

  const piece = (baseX: number, baseY: number, driftX: number, driftY: number, rotation: number) => ({
    x: baseX + driftX * burst,
    y: baseY + driftY * burst,
    r: rotation * burst,
  });

  const roof = piece(0, -188, 0, -138, 0.08);
  context.save();
  context.translate(roof.x, roof.y);
  context.rotate(roof.r);
  context.fillStyle = terracotta;
  context.beginPath();
  context.moveTo(-345, 68);
  context.lineTo(0, -112);
  context.lineTo(345, 68);
  context.closePath();
  context.fill();
  context.fillStyle = oak;
  context.globalAlpha = 0.92;
  context.beginPath();
  context.moveTo(-270, 52);
  context.lineTo(0, -70);
  context.lineTo(270, 52);
  context.lineTo(220, 76);
  context.lineTo(-220, 76);
  context.closePath();
  context.fill();
  context.restore();

  const floor = piece(0, 210, 0, 118, -0.05);
  drawRotatedRect(context, floor.x, floor.y, 550, 42, floor.r, oak, 3);
  drawRotatedRect(context, floor.x, floor.y + 42, 470, 28, floor.r * 0.8, pine, 3);

  const posts = [
    { x: -214, driftX: -118, rot: -0.16 },
    { x: -78, driftX: -44, rot: 0.1 },
    { x: 78, driftX: 44, rot: -0.1 },
    { x: 214, driftX: 118, rot: 0.16 },
  ];

  posts.forEach((post, index) => {
    const p = piece(post.x, 26, post.driftX, index % 2 ? -64 : 68, post.rot);
    drawRotatedRect(context, p.x, p.y, 34, 324, p.r, pine, 3);
    drawRotatedRect(context, p.x, p.y - 16, 12, 290, p.r, "rgba(107, 66, 38, 0.3)", 2);
  });

  [-145, 0, 145].forEach((railX, index) => {
    const rail = piece(railX, 104, (index - 1) * 84, 76, index === 1 ? 0 : (index - 1) * 0.12);
    drawRotatedRect(context, rail.x, rail.y, 128, 18, rail.r, oak, 2);
    drawRotatedRect(context, rail.x, rail.y + 50, 128, 16, -rail.r * 0.4, pine, 2);
  });

  const braces = [
    { x: -142, y: -62, driftX: -90, driftY: -76, rot: -0.42 },
    { x: 142, y: -62, driftX: 90, driftY: -76, rot: 0.42 },
    { x: -142, y: 142, driftX: -80, driftY: 90, rot: 0.36 },
    { x: 142, y: 142, driftX: 80, driftY: 90, rot: -0.36 },
  ];

  braces.forEach((brace) => {
    const p = piece(brace.x, brace.y, brace.driftX, brace.driftY, brace.rot);
    drawRotatedRect(context, p.x, p.y, 178, 16, p.r, forest, 2);
  });

  context.restore();

  context.save();
  context.globalAlpha = 0.5;
  context.fillStyle = oak;
  context.font = "12px JetBrains Mono, monospace";
  context.letterSpacing = "2px";
  context.fillText(`test sequence / frame-${String(frameIndex + 1).padStart(3, "0")}`, 28, height - 30);
  context.restore();
}

export default function GazeboScroll() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const framesRef = useRef<(HTMLImageElement | undefined)[]>([]);
  const hasFrameSequenceRef = useRef(false);
  const currentFrameRef = useRef(0);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const shouldScrub = !prefersReducedMotion && !isMobile;

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const render = (frameIndex = currentFrameRef.current) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const frame = framesRef.current[frameIndex];

      if (hasFrameSequenceRef.current && frame?.complete && frame.naturalWidth > 0) {
        context.clearRect(0, 0, width, height);
        drawImageCover(context, frame, width, height);
        return;
      }

      drawGazeboFallback(context, width, height, frameIndex);
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(bounds.width * pixelRatio);
      canvas.height = Math.floor(bounds.height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      render();
    };

    const loadFrameSequence = () => {
      const firstFrame = new Image();
      firstFrame.onload = () => {
        hasFrameSequenceRef.current = true;
        framesRef.current[0] = firstFrame;
        render(0);

        for (let index = 1; index < FRAME_COUNT; index += 1) {
          const image = new Image();
          image.onload = () => {
            if (index === Math.round(currentFrameRef.current)) render(index);
          };
          image.src = framePath(index);
          framesRef.current[index] = image;
        }
      };
      firstFrame.onerror = () => {
        hasFrameSequenceRef.current = false;
        render();
      };
      firstFrame.src = framePath(0);
    };

    resize();
    loadFrameSequence();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(section);
    window.addEventListener("resize", resize);

    if (!shouldScrub) {
      currentFrameRef.current = FRAME_COUNT - 1;
      render(FRAME_COUNT - 1);
      if (textRef.current) textRef.current.style.opacity = "1";

      return () => {
        resizeObserver.disconnect();
        window.removeEventListener("resize", resize);
      };
    }

    const proxy = { frame: 0 };
    const contextGsap = gsap.context(() => {
      gsap.to(proxy, {
        frame: FRAME_COUNT - 1,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=300%",
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          const nextFrame = Math.round(proxy.frame);
          currentFrameRef.current = nextFrame;
          render(nextFrame);
        },
      });

      if (textRef.current) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "+=300%",
              scrub: 1,
            },
          })
          .fromTo(textRef.current, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.18 }, 0.22)
          .to(textRef.current, { autoAlpha: 1, duration: 0.2 }, 0.42)
          .to(textRef.current, { autoAlpha: 0, y: -18, duration: 0.18 }, 0.7);
      }
    }, section);

    return () => {
      contextGsap.revert();
      resizeObserver.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [shouldScrub]);

  return (
    <section
      id="gazebo"
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-[#F5F0E8]"
      aria-label="Foișor animat"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="wood-grain-overlay absolute inset-0" aria-hidden="true" />
      <div
        ref={textRef}
        className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 text-center font-display text-[34px] leading-tight text-[#6B4226] opacity-0 sm:text-[48px] lg:text-[64px]"
      >
        30 de ani. Două mâini. O pasiune.
      </div>
    </section>
  );
}