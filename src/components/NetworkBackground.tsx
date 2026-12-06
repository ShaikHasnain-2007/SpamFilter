import React, { useEffect, useRef } from 'react';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isHub: boolean;
  label?: string;
  pulsePhase: number;
}

interface Packet {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  color: string;
}

interface Particle {
  x: number;
  y: number;
  alpha: number;
  radius: number;
  driftY: number;
}

export const NetworkBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    const hubLabels = ['RMI-REG', 'NODE-A', 'NODE-B', 'NODE-C', 'CLIENT', 'BAYES'];
    const nodes: NodePoint[] = [];
    const packets: Packet[] = [];
    const particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initScene = () => {
      nodes.length = 0;
      packets.length = 0;
      particles.length = 0;

      const nodeCount = width < 768 ? 16 : 26;
      for (let i = 0; i < nodeCount; i++) {
        const isHub = i < hubLabels.length;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isHub ? 0.22 : 0.35),
          vy: (Math.random() - 0.5) * (isHub ? 0.22 : 0.35),
          radius: isHub ? 4.5 : 2.2 + Math.random() * 1.4,
          isHub,
          label: isHub ? hubLabels[i] : undefined,
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }

      for (let i = 0; i < 40; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          alpha: 0.1 + Math.random() * 0.32,
          radius: 0.8 + Math.random() * 1.2,
          driftY: -0.12 - Math.random() * 0.24,
        });
      }

      const packetColors = ['#22D3EE', '#3B82F6', '#94A3B8'];
      for (let i = 0; i < 12; i++) {
        packets.push({
          fromIdx: Math.floor(Math.random() * nodeCount),
          toIdx: Math.floor(Math.random() * nodeCount),
          progress: Math.random(),
          speed: 0.004 + Math.random() * 0.006,
          color: packetColors[i % packetColors.length],
        });
      }
    };

    const maxDist = 210;

    const drawFrame = (stepMotion: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (stepMotion) {
          p.y += p.driftY;
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(125, 211, 252, ${p.alpha})`;
        ctx.fill();
      }

      if (stepMotion) {
        for (const node of nodes) {
          node.x += node.vx;
          node.y += node.vy;
          node.pulsePhase += 0.03;

          if (node.x < 24 || node.x > width - 24) node.vx *= -1;
          if (node.y < 24 || node.y > height - 24) node.vy *= -1;
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const strength = 1 - dist / maxDist;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.isHub || b.isHub
                ? `rgba(56, 189, 248, ${0.24 * strength})`
                : `rgba(59, 130, 246, ${0.15 * strength})`;
            ctx.lineWidth = a.isHub && b.isHub ? 1.2 : 0.8;
            ctx.stroke();
          }
        }
      }

      if (stepMotion) {
        for (const pkt of packets) {
          const from = nodes[pkt.fromIdx];
          const to = nodes[pkt.toIdx];
          if (!from || !to) continue;

          const dx = to.x - from.x;
          const dy = to.y - from.y;
          const dist = Math.hypot(dx, dy);

          if (dist > maxDist * 1.35 || pkt.fromIdx === pkt.toIdx) {
            const candidates: number[] = [];
            for (let k = 0; k < nodes.length; k++) {
              if (k === pkt.fromIdx) continue;
              if (Math.hypot(nodes[k].x - from.x, nodes[k].y - from.y) < maxDist) {
                candidates.push(k);
              }
            }
            if (candidates.length > 0) {
              pkt.toIdx = candidates[Math.floor(Math.random() * candidates.length)];
              pkt.progress = 0;
            } else {
              pkt.fromIdx = Math.floor(Math.random() * nodes.length);
              pkt.toIdx = Math.floor(Math.random() * nodes.length);
            }
            continue;
          }

          pkt.progress += pkt.speed;
          if (pkt.progress >= 1) {
            pkt.fromIdx = pkt.toIdx;
            pkt.progress = 0;
            const nextCandidates: number[] = [];
            for (let k = 0; k < nodes.length; k++) {
              if (k === pkt.fromIdx) continue;
              if (
                Math.hypot(
                  nodes[k].x - nodes[pkt.fromIdx].x,
                  nodes[k].y - nodes[pkt.fromIdx].y
                ) < maxDist
              ) {
                nextCandidates.push(k);
              }
            }
            if (nextCandidates.length > 0) {
              pkt.toIdx =
                nextCandidates[Math.floor(Math.random() * nextCandidates.length)];
            }
          }

          const px = from.x + dx * pkt.progress;
          const py = from.y + dy * pkt.progress;

          const grad = ctx.createRadialGradient(px, py, 0, px, py, 9);
          grad.addColorStop(0, pkt.color);
          grad.addColorStop(1, 'rgba(34, 211, 238, 0)');
          ctx.beginPath();
          ctx.arc(px, py, 9, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(px, py, 2.1, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
        }
      }

      for (const node of nodes) {
        if (node.isHub) {
          const pulseRadius = node.radius + 7 + (stepMotion ? Math.sin(node.pulsePhase) * 2.5 : 0);
          ctx.beginPath();
          ctx.arc(node.x, node.y, pulseRadius, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(34, 211, 238, 0.25)';
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
          ctx.fillStyle = '#22D3EE';
          ctx.fill();

          if (node.label) {
            ctx.font = '500 10px "JetBrains Mono", monospace';
            ctx.fillStyle = 'rgba(186, 230, 253, 0.65)';
            ctx.fillText(node.label, node.x + 9, node.y + 3);
          }
        } else {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(96, 165, 250, 0.55)';
          ctx.fill();
        }
      }
    };

    const tick = () => {
      drawFrame(true);
      animationFrameId = requestAnimationFrame(tick);
    };

    resize();
    initScene();

    if (prefersReduced) {
      drawFrame(false);
    } else {
      animationFrameId = requestAnimationFrame(tick);
    }

    const handleResize = () => {
      resize();
      initScene();
      if (prefersReduced) {
        drawFrame(false);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      cancelAnimationFrame(animationFrameId);
      if (prefersReduced) {
        drawFrame(false);
      } else {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('resize', handleResize);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
      aria-hidden="true"
    />
  );
};
