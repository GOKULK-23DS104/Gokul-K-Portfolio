"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { ArrowUpRight, Sparkles, Terminal } from "lucide-react";

const BG_IMAGE_1 = "/images/hero_base.jpg";
const BG_IMAGE_2 = "/images/hero_reveal.jpg";


interface ArcData {
  r: number;
  startDeg: number;
  endDeg: number;
  dotDeg: number;
  statNum: string;
  statSuffix: string;
  label: string;
}

const ARC_CONFIGS: ArcData[] = [
  {
    r: 330,
    startDeg: -92,
    endDeg: 16,
    dotDeg: -46,
    statNum: "80",
    statSuffix: "%",
    label: "RAG RELEVANCE",
  },
  {
    r: 395,
    startDeg: -56,
    endDeg: 60,
    dotDeg: 2,
    statNum: "40",
    statSuffix: "%+",
    label: "DATA QUALITY BOOST",
  },
  {
    r: 460,
    startDeg: -14,
    endDeg: 72,
    dotDeg: 44,
    statNum: "98",
    statSuffix: "%",
    label: "GENAI DISTINCTION",
  },
];

const CENTER_X = -110;
const CENTER_Y = 300;

function degToRad(deg: number) {
  return (deg * Math.PI) / 180;
}

function polarToCartesian(cx: number, cy: number, r: number, deg: number) {
  const rad = degToRad(deg);
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

export default function Hero() {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const revealDivRef = useRef<HTMLDivElement | null>(null);
  const gridPatternRef = useRef<SVGPatternElement | null>(null);

  const [maskDataUrl, setMaskDataUrl] = useState<string>("");

  useEffect(() => {
    let animFrameId: number;
    let isComponentMounted = true;

    const mouse = {
      x: -999,
      y: -999,
      targetX: -999,
      targetY: -999,
      normX: 0.5,
      normY: 0.5,
    };

    const grid = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
    };

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    const updateDimensions = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      canvas.width = rect.width || window.innerWidth;
      canvas.height = rect.height || window.innerHeight;
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();

      let clientX = 0;
      let clientY = 0;

      if ("touches" in e) {
        if (e.touches.length > 0) {
          clientX = e.touches[0].clientX;
          clientY = e.touches[0].clientY;
        }
      } else {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      const relX = clientX - rect.left;
      const relY = clientY - rect.top;

      mouse.targetX = relX;
      mouse.targetY = relY;
      mouse.normX = Math.max(0, Math.min(1, relX / rect.width));
      mouse.normY = Math.max(0, Math.min(1, relY / rect.height));

      // Grid parallax target: (normalized - 0.5) * 16px
      grid.targetX = (mouse.normX - 0.5) * 16;
      grid.targetY = (mouse.normY - 0.5) * 16;
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    window.addEventListener("touchmove", handlePointerMove, { passive: true });

    const handlePointerLeave = () => {
      mouse.targetX = -999;
      mouse.targetY = -999;
    };

    window.addEventListener("mouseleave", handlePointerLeave);

    const renderLoop = () => {
      if (!isComponentMounted) return;

      // Smooth cursor lerp factor 0.1
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;

      // Parallax lerp factor 0.06
      grid.x += (grid.targetX - grid.x) * 0.06;
      grid.y += (grid.targetY - grid.y) * 0.06;

      if (gridPatternRef.current) {
        gridPatternRef.current.setAttribute("x", grid.x.toFixed(2));
        gridPatternRef.current.setAttribute("y", grid.y.toFixed(2));
      }

      // Draw canvas spotlight radial mask
      if (ctx && canvas.width > 0 && canvas.height > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (mouse.x > -200 && mouse.y > -200) {
          const radius = 260;
          const gradient = ctx.createRadialGradient(
            mouse.x,
            mouse.y,
            0,
            mouse.x,
            mouse.y,
            radius
          );

          // stops: 0->1, 0.4->1, 0.6->0.75, 0.75->0.4, 0.88->0.12, 1->0
          gradient.addColorStop(0, "rgba(0, 0, 0, 1)");
          gradient.addColorStop(0.4, "rgba(0, 0, 0, 1)");
          gradient.addColorStop(0.6, "rgba(0, 0, 0, 0.75)");
          gradient.addColorStop(0.75, "rgba(0, 0, 0, 0.4)");
          gradient.addColorStop(0.88, "rgba(0, 0, 0, 0.12)");
          gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(mouse.x, mouse.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        const dataUrl = canvas.toDataURL();
        if (revealDivRef.current) {
          revealDivRef.current.style.maskImage = `url(${dataUrl})`;
          revealDivRef.current.style.webkitMaskImage = `url(${dataUrl})`;
        }
      }

      animFrameId = requestAnimationFrame(renderLoop);
    };

    animFrameId = requestAnimationFrame(renderLoop);

    return () => {
      isComponentMounted = false;
      cancelAnimationFrame(animFrameId);
      window.removeEventListener("resize", updateDimensions);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("touchmove", handlePointerMove);
      window.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[100dvh] w-full overflow-hidden bg-black select-none"
    >
      {/* 1. Grid Background (z-0) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.14]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="hero-grid-pattern"
              ref={gridPatternRef}
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="#64748b"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid-pattern)" />
        </svg>
      </div>

      {/* 2. Base Image Layer (z-10) with Ken Burns animation */}
      <div
        className="absolute inset-0 z-10 bg-center bg-cover animate-ken-burns"
        style={{
          backgroundImage: `url(${BG_IMAGE_1})`,
        }}
      >
        {/* Subtle Cyberpunk Vignette & Lighting */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-900/20 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* 3. Cursor Spotlight Reveal Layer (z-30) */}
      <div
        ref={revealDivRef}
        className="absolute inset-0 z-30 bg-center bg-cover pointer-events-none transition-[mask-image]"
        style={{
          backgroundImage: `url(${BG_IMAGE_2})`,
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* 4. Stats on a fading circular arc (z-50, hidden below sm) */}
      <div className="absolute inset-y-0 right-0 z-50 pointer-events-none hidden sm:block w-full max-w-[420px] md:max-w-[480px] lg:max-w-[560px]">
        <svg
          viewBox="0 0 380 700"
          preserveAspectRatio="xMaxYMid meet"
          className="h-full w-auto ml-auto"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {ARC_CONFIGS.map((arc, i) => {
              const start = polarToCartesian(
                CENTER_X,
                CENTER_Y,
                arc.r,
                arc.startDeg
              );
              const end = polarToCartesian(
                CENTER_X,
                CENTER_Y,
                arc.r,
                arc.endDeg
              );
              return (
                <linearGradient
                  key={`grad-${i}`}
                  id={`arc-grad-${i}`}
                  gradientUnits="userSpaceOnUse"
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                >
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="22%" stopColor="#ffffff" stopOpacity="0.5" />
                  <stop offset="55%" stopColor="#ffffff" stopOpacity="0.5" />
                  <stop offset="85%" stopColor="#ffffff" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              );
            })}
          </defs>

          {ARC_CONFIGS.map((arc, i) => {
            const start = polarToCartesian(
              CENTER_X,
              CENTER_Y,
              arc.r,
              arc.startDeg
            );
            const end = polarToCartesian(CENTER_X, CENTER_Y, arc.r, arc.endDeg);
            const dot = polarToCartesian(CENTER_X, CENTER_Y, arc.r, arc.dotDeg);

            const arcAngleRad = Math.abs(degToRad(arc.endDeg - arc.startDeg));
            const arcLength = Math.round(arc.r * arcAngleRad);

            const lineDelay = 0.4 + i * 0.22;
            const markDelay = lineDelay + 0.9;

            const pathD = `M ${start.x.toFixed(1)} ${start.y.toFixed(
              1
            )} A ${arc.r} ${arc.r} 0 0 1 ${end.x.toFixed(1)} ${end.y.toFixed(
              1
            )}`;

            return (
              <g key={`arc-group-${i}`}>
                {/* Arc Line */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={`url(#arc-grad-${i})`}
                  strokeWidth="1.1"
                  className="arc-line"
                  style={
                    {
                      "--len": `${arcLength}px`,
                      strokeDasharray: arcLength,
                      animationDelay: `${lineDelay}s`,
                    } as React.CSSProperties
                  }
                />

                {/* Dot */}
                <circle
                  cx={dot.x}
                  cy={dot.y}
                  r="3.4"
                  fill="#ffffff"
                  className="arc-dot"
                  style={{ animationDelay: `${markDelay}s` }}
                />

                {/* Pulsing Ring */}
                <circle
                  cx={dot.x}
                  cy={dot.y}
                  r="7"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.2"
                  className="arc-ring"
                  style={{ animationDelay: `${markDelay + 0.3}s` }}
                />

                {/* Stat Number */}
                <text
                  x={dot.x + 16}
                  y={dot.y + 4}
                  fill="#ffffff"
                  fontSize="32"
                  fontWeight="700"
                  className="arc-text font-mono"
                  style={{ animationDelay: `${markDelay + 0.15}s` }}
                >
                  {arc.statNum}
                  <tspan dy="-10" fontSize="19" letterSpacing="-1px">
                    {arc.statSuffix}
                  </tspan>
                </text>

                {/* Stat Label */}
                <text
                  x={dot.x + 18}
                  y={dot.y + 22}
                  fill="#ffffff"
                  fontSize="8.5"
                  fontWeight="600"
                  letterSpacing="2px"
                  opacity="0.8"
                  className="arc-text font-mono"
                  style={{ animationDelay: `${markDelay + 0.3}s` }}
                >
                  {arc.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* 5. Hero Text Block (z-50) */}
      <div className="absolute bottom-10 sm:bottom-14 md:bottom-20 left-5 sm:left-8 md:left-12 max-w-[340px] sm:max-w-xl lg:max-w-2xl z-50 text-left pointer-events-auto">
        {/* Eyebrow */}
        <div
          className="hero-rise flex items-center gap-2 text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-white/90 uppercase"
          style={{ animationDelay: "0.15s" }}
        >
          <span className="inline-block h-2 w-2 rounded-full bg-rose-500 animate-pulse" />
          <span>
            AI &amp; AGENTIC SYSTEMS /{" "}
            <span className="italic font-bold text-white tracking-normal lowercase">
              gokul k
            </span>
          </span>
        </div>

        {/* H1 Title */}
        <h1
          className="hero-rise mt-3 sm:mt-4 text-3xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-[-0.07em] text-white"
          style={{ animationDelay: "0.3s" }}
        >
          Building Practical
          <br />
          GenAI &amp; Agentic
          <br />
          Applications
        </h1>

        {/* Paragraph Description */}
        <p
          className="hero-rise mt-4 text-sm sm:text-base text-white/90 leading-relaxed font-light max-w-lg"
          style={{ animationDelay: "0.5s" }}
        >
          AI Engineer turning data, knowledge, and agentic workflows into useful
          products. Systems that retrieve information, analyze data, use tools,
          and automate real-world workflows with Python, LLMs, and RAG.
        </p>

        {/* Call to Actions */}
        <div
          className="hero-rise mt-7 flex flex-wrap items-center gap-3 sm:gap-4"
          style={{ animationDelay: "0.7s" }}
        >
          <a
            href="#projects"
            className="group relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-white px-7 sm:px-8 py-3 sm:py-3.5 text-sm font-semibold text-gray-950 shadow-xl shadow-black/40 transition-transform duration-200 hover:scale-[1.04] active:scale-95"
          >
            {/* Shine Sweep */}
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 pointer-events-none" />
            <span>Explore Projects</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/40 backdrop-blur-md px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-medium text-white transition-all duration-200 hover:bg-white/10 hover:border-white/50"
          >
            <span>Connect</span>
            <Terminal className="h-3.5 w-3.5 text-rose-400" />
          </a>
        </div>
      </div>
    </section>
  );
}
