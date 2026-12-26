"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const colours = ["#8d153a", "#eb7400", "#00534e", "#ffbe29"];
/** Launch time in seconds, then where each one bursts as a share of the screen. */
const launches = [[0, .22, .3], [.25, .8, .24], [.7, .5, .18], [1.1, .12, .52], [1.35, .9, .5], [1.8, .34, .24], [2.1, .68, .34], [2.5, .5, .26]];
const RISE = .6, GLOW = 1.7, TOTAL = 4.8;

/** A short celebration drawn behind the page. It never blocks clicks, and is skipped when the visitor prefers reduced motion. */
export function Fireworks() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [finished, setFinished] = useState(false);
  useEffect(() => {
    const element = canvas.current, context = element?.getContext("2d");
    if (!element || !context || matchMedia("(prefers-reduced-motion: reduce)").matches) { setFinished(true); return; }
    let width = 0, height = 0, frame = 0, start = 0;
    const resize = () => {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      width = innerWidth; height = innerHeight;
      element.width = width * ratio; element.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.lineCap = "round";
    };
    const sparks = launches.map(() => Array.from({ length: 64 }, (_, index) => ({ angle: index / 64 * Math.PI * 2 + Math.random() * .1, speed: index % 2 ? .55 + Math.random() * .15 : .9 + Math.random() * .15 })));
    const line = (x1: number, y1: number, x2: number, y2: number) => { context.beginPath(); context.moveTo(x1, y1); context.lineTo(x2, y2); context.stroke(); };
    const draw = (now: number) => {
      start ||= now;
      const elapsed = (now - start) / 1000;
      context.clearRect(0, 0, width, height);
      if (elapsed >= TOTAL) { setFinished(true); return; }
      const radius = Math.min(260, Math.max(130, width * .17));
      launches.forEach(([delay, px, py], index) => {
        const time = elapsed - delay, x = px * width, y = py * height;
        if (time < 0 || time > RISE + GLOW) return;
        context.strokeStyle = colours[index % colours.length];
        if (time < RISE) {
          const rise = (at: number) => height - (height - y) * (1 - (1 - Math.max(0, at) / RISE) ** 2);
          context.globalAlpha = .8; context.lineWidth = 3;
          line(x, rise(time - .07), x, rise(time));
          return;
        }
        const age = time - RISE;
        context.globalAlpha = Math.min(1, (1 - age / GLOW) * 1.6);
        sparks[index].forEach(({ angle, speed }, spark) => {
          const at = (moment: number) => {
            const reach = radius * speed * (1 - Math.exp(-3.2 * moment));
            return [x + Math.cos(angle) * reach, y + Math.sin(angle) * reach + 55 * moment * moment] as const;
          };
          context.strokeStyle = colours[(index + spark % 2) % colours.length];
          context.lineWidth = spark % 2 ? 2.4 : 3.2;
          line(...at(Math.max(0, age - .14)), ...at(age));
        });
      });
      frame = requestAnimationFrame(draw);
    };
    resize();
    addEventListener("resize", resize);
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", resize); };
  }, []);
  return finished ? null : createPortal(<canvas ref={canvas} className="fireworks" aria-hidden="true"/>, document.body);
}
