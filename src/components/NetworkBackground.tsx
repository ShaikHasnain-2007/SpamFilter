import React, { useEffect, useRef } from 'react';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isHub: boolean;
  label?: string;
  color: string;
}

interface Packet {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  color: string;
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

    const hubLabels = ['RMI-REG', 'NODE-01', 'NODE-02', 'NODE-03', 'CLIENT', 'BAYES'];
    const hubColors = ['#2563EB', '#0D9488', '#D97706', '#E11D48', '#0F172A', '#4F46E5'];
    const nodes: NodePoint[] = [];
    const packets: Packet[] = [];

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

      const nodeCount = width < 768 ? 14 : 22;
      for (let i = 0; i < nodeCount; i++) {
        const isHub = i < hubLabels.length;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isHub ? 0.2 : 0.3),
          vy: (Math.random() - 0.5) * (isHub ? 0.2 : 0.3),
          radius: isHub ? 4.5 : 2.5,
          isHub,
          label: isHub ? hubLabels[i] : undefined,
          color: isHub ? hubColors[i] : '#94A3B8',
        });
      }

      const packetColors = ['#2563EB', '#10B981', '#F59E0B', '#E11D48'];
      for (let i = 0; i < 10; i++) {
        packets.push({
          fromIdx: Math.floor(Math.random() * nodeCount),
          toIdx: Math.floor(Math.random() * nodeCount),
          progress: Math.random(),
          speed: 0.004 + Math.random() * 0.005,
          color: packetColors[i % packetColors.length],
        });
      }
    };

    const maxDist = 210;

    const drawFrame = (stepMotion: boolean) => {
      ctx.clearRect(0, 0, width, height);

      if (stepMotion) {
        for (const node of nodes) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < 24 || node.x > width - 24) node.vx *= -1;
          if (node.y < 24 || node.y > height - 24) node.vy *= -1;
        }
      }

      // Crisp subtle geometric connections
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
                ? `rgba(37, 99, 235, ${0.18 * strength})`
                : `rgba(148, 163, 184, ${0.26 * strength})`;
            ctx.lineWidth = a.isHub && b.isHub ? 1.2 : 0.85;
            ctx.stroke();
          }
        }
      }

      // Crisp colored data packets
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

          ctx.beginPath();
          ctx.arc(px, py, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = pkt.color;
          ctx.fill();
        }
      }

      // Draw clean server nodes
      for (const node of nodes) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();

        if (node.isHub && node.label) {
          ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
          ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
          ctx.fillText(node.label, node.x + 8, node.y + 3.5);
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
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
      aria-hidden="true"
    />
  );
};
