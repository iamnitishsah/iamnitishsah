"use client";

import { useEffect, useRef } from "react";

// A calm layered network behind the hero. Nodes drift slowly, faint edges join
// neighbouring layers, and an occasional pulse travels left to right the way an
// activation would. Columns are labelled with the stages of how I build systems.

const LAYERS = ["ingest", "retrieve", "reason", "verify", "ship"];
const COUNTS = [5, 7, 8, 7, 4];

export default function NeuralField() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(document.documentElement);
    const mono = css.getPropertyValue("--font-mono-stack").trim() || "monospace";

    let W = 0;
    let H = 0;
    let dpr = 1;
    let raf = 0;
    let nodes = [];
    let edges = [];
    let pulses = [];
    let lastPulse = 0;
    const mouse = { x: -999, y: -999 };

    const rnd = (a, b) => a + Math.random() * (b - a);

    const build = () => {
      const r = wrap.getBoundingClientRect();
      W = r.width;
      H = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const left = W * 0.08;
      const right = W * 0.94;
      const top = H * 0.16;
      const bottom = H * 0.8;
      nodes = [];
      LAYERS.forEach((_, l) => {
        const x = left + ((right - left) * l) / (LAYERS.length - 1);
        const c = COUNTS[l];
        for (let k = 0; k < c; k++) {
          const y = top + ((bottom - top) * (k + 0.5)) / c;
          nodes.push({
            l,
            hx: x + rnd(-8, 8),
            hy: y + rnd(-8, 8),
            x,
            y,
            ph: rnd(0, Math.PI * 2),
            sp: rnd(0.18, 0.4),
            amp: rnd(4, 10),
            glow: 0,
          });
        }
      });
      edges = [];
      nodes.forEach((a, i) => {
        nodes.forEach((b, j) => {
          if (b.l === a.l + 1 && Math.random() < 0.42) edges.push([i, j]);
        });
      });
    };

    const firePulse = () => {
      const starts = nodes.map((n, i) => (n.l === 0 ? i : -1)).filter((i) => i >= 0);
      let cur = starts[Math.floor(Math.random() * starts.length)];
      const path = [cur];
      for (let l = 1; l < LAYERS.length; l++) {
        const outs = edges.filter(([a]) => a === cur).map(([, b]) => b);
        if (!outs.length) break;
        cur = outs[Math.floor(Math.random() * outs.length)];
        path.push(cur);
      }
      pulses.push({ path, seg: 0, t: 0 });
    };

    let time = 0;
    const draw = (dt) => {
      time += dt;
      ctx.clearRect(0, 0, W, H);

      nodes.forEach((n) => {
        if (!reduced) {
          n.x = n.hx + Math.sin(time * n.sp + n.ph) * n.amp;
          n.y = n.hy + Math.cos(time * n.sp * 0.8 + n.ph) * n.amp;
        }
        const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        const near = d < 120 ? 1 - d / 120 : 0;
        n.glow = Math.max(near * 0.8, n.glow * 0.94);
      });

      ctx.lineWidth = 1;
      edges.forEach(([a, b]) => {
        const A = nodes[a];
        const B = nodes[b];
        const hi = Math.max(A.glow, B.glow);
        ctx.strokeStyle = `rgba(124,140,255,${0.1 + hi * 0.4})`;
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(B.x, B.y);
        ctx.stroke();
      });

      pulses = pulses.filter((p) => p.seg < p.path.length - 1);
      pulses.forEach((p) => {
        const A = nodes[p.path[p.seg]];
        const B = nodes[p.path[p.seg + 1]];
        p.t += dt * 0.9;
        if (p.t >= 1) {
          p.t = 0;
          p.seg += 1;
          B.glow = 1;
        }
        const x = A.x + (B.x - A.x) * p.t;
        const y = A.y + (B.y - A.y) * p.t;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 12);
        g.addColorStop(0, "rgba(90,209,230,0.9)");
        g.addColorStop(1, "rgba(90,209,230,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 12, 0, Math.PI * 2);
        ctx.fill();
      });

      nodes.forEach((n) => {
        const r = 3 + n.glow * 2.5;
        ctx.fillStyle = n.glow > 0.05 ? `rgba(90,209,230,${0.5 + n.glow * 0.5})` : "rgba(124,140,255,0.75)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.font = `10px ${mono}`;
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(136,146,171,0.8)";
      LAYERS.forEach((label, l) => {
        const x = W * 0.08 + ((W * 0.94 - W * 0.08) * l) / (LAYERS.length - 1);
        ctx.fillText(label, x, H * 0.9);
      });
    };

    let prev = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      if (!reduced && now - lastPulse > 1700 && pulses.length < 3) {
        lastPulse = now;
        firePulse();
      }
      draw(dt);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -999;
      mouse.y = -999;
    };

    build();
    const ro = new ResizeObserver(() => {
      build();
      if (reduced) draw(0);
    });
    ro.observe(wrap);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);

    let io;
    if (reduced) {
      draw(0);
    } else {
      // only animate while the hero is on screen
      io = new IntersectionObserver(([e]) => {
        cancelAnimationFrame(raf);
        if (e.isIntersecting) {
          prev = performance.now();
          raf = requestAnimationFrame(loop);
        }
      });
      io.observe(wrap);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      if (io) io.disconnect();
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="field" ref={wrapRef} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
