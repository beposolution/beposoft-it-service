"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function FlowAnimation() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const ballRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      gsap.to(ballRef.current, {
        x: "70vw",
        y: "55vh",
        rotate: 360,
        scale: 1.25,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          pin: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative h-[240vh] overflow-hidden bg-black text-white"
    >
      <div className="relative flex h-screen items-center justify-center">
        <div className="absolute left-[8%] top-[25%] rounded-3xl border border-white/10 bg-white/5 p-8">
          <p className="text-sm text-cyan-400">Step 01</p>
          <h3 className="mt-2 text-2xl font-bold">Requirement</h3>
        </div>

        <div className="absolute right-[8%] bottom-[20%] rounded-3xl border border-white/10 bg-white/5 p-8">
          <p className="text-sm text-cyan-400">Step 05</p>
          <h3 className="mt-2 text-2xl font-bold">Launch</h3>
        </div>

        <div
          ref={ballRef}
          className="absolute left-[10%] top-[32%] h-24 w-24 rounded-3xl bg-cyan-400 shadow-[0_0_80px_rgba(34,211,238,0.8)]"
        />

        <div className="max-w-3xl text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-cyan-400">
            Our Process
          </p>
          <h2 className="mt-5 text-5xl font-black md:text-7xl">
            From Idea to Final Product
          </h2>
        </div>
      </div>
    </section>
  );
}