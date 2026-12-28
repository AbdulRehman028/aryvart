"use client";
import Image from "next/image";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { RibbonId } from "@/lib/ring";
import still from "../../public/images/ring-hero.webp";

const Scene = lazy(() => import("./RingScene"));

/** True when a graphics card can draw the scene without slowing the page. */
function canRender3D() {
  const gl = document
    .createElement("canvas")
    .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name = String(
    gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER),
  );
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
}

/** The logo's ring in 3D, loaded near the viewport, over a still image of itself. */
export function Ring3D({ active }: { active?: RibbonId }) {
  const host = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setNear(canRender3D());
      },
      { rootMargin: "200px" },
    );
    if (host.current) observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="ring3d" ref={host} aria-hidden="true">
      <Image
        className="ring3d-still"
        src={still}
        alt=""
        sizes="(max-width: 900px) 100vw, 700px"
        priority
      />
      {near && (
        <Suspense fallback={null}>
          <Scene active={active} />
        </Suspense>
      )}
    </div>
  );
}
