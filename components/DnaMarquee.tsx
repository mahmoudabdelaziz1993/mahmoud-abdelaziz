'use client';
import { useRef, useEffect, useState, useMemo, useId, FC, PointerEvent } from 'react';

interface DnaMarqueeProps {
  marqueeText?: string;
  speed?: number; // px per frame the text travels along each strand
  className?: string;
  direction?: 'left' | 'right';
  waveHeight?: number; // amplitude of each wave (px)
  strandColor?: string;
  periodCount?: number; // how many full waves span the width
  pauseOnHover?: boolean;
}

const DnaMarquee: FC<DnaMarqueeProps> = ({
  marqueeText = '',
  speed = 1.5,
  className,
  direction = 'left',
  waveHeight = 70,
  strandColor = 'currentColor',
  periodCount = 4,
  pauseOnHover = true,
}) => {
  const measureRef = useRef<SVGTextElement | null>(null);
  const textPathRef1 = useRef<SVGTextPathElement | null>(null);
  const textPathRef2 = useRef<SVGTextPathElement | null>(null);
  const [spacing, setSpacing] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const uid = useId().replace(/-/g, '');
  const pathId1 = `wave-a-${uid}`;
  const pathId2 = `wave-b-${uid}`;

  const dragRef = useRef(false);
  const lastXRef = useRef(0);

  const text = useMemo(() => {
    const hasTrailing = /\s|\u00A0$/.test(marqueeText);
    return (hasTrailing ? marqueeText.replace(/\s+$/, '') : marqueeText) + '\u00A0';
  }, [marqueeText]);

  // Two horizontal sine waves that weave into each other (DNA laid flat).
  // Strand A leads, Strand B is phase-shifted by π so they cross at every node,
  // creating overlapping waves with rungs between them.
  const viewBoxHeight = 400;
  const centerY = viewBoxHeight / 2;
  const startX = -240;
  const endX = 1680;
  const width = endX - startX;
  const samples = 260;
  const offsetY = waveHeight * 0.55;

  const { pathD1, pathD2, rungs } = useMemo(() => {
    const yOn = (x: number, phase: number, verticalOffset: number) => {
      const t = ((x - startX) / width) * periodCount * 2 * Math.PI + phase;
      return centerY + verticalOffset + waveHeight * Math.sin(t);
    };

    let d1 = `M${startX},${yOn(startX, 0, -offsetY)}`;
    let d2 = `M${startX},${yOn(startX, Math.PI, offsetY)}`;
    let rungs = '';

    for (let i = 0; i <= samples; i++) {
      const x = startX + (i / samples) * width;
      d1 += ` L${x.toFixed(2)},${yOn(x, 0, -offsetY).toFixed(2)}`;
      d2 += ` L${x.toFixed(2)},${yOn(x, Math.PI, offsetY).toFixed(2)}`;
    }

    const rungCount = periodCount * 2; // a rung at every crossing/node
    for (let i = 0; i <= rungCount; i++) {
      const x = startX + (i / rungCount) * width;
      const y1 = yOn(x, 0, -offsetY);
      const y2 = yOn(x, Math.PI, offsetY);
      rungs += `M${x.toFixed(2)},${y1.toFixed(2)} L${x.toFixed(2)},${y2.toFixed(2)} `;
    }

    return { pathD1: d1.trim(), pathD2: d2.trim(), rungs: rungs.trim() };
  }, [waveHeight, offsetY, centerY, startX, width, samples, periodCount]);

  const textLength = spacing;
  const totalText = textLength
    ? Array(Math.ceil(5000 / textLength) + 5).fill(text).join('')
    : text;
  const ready = spacing > 0;

  useEffect(() => {
    if (measureRef.current) setSpacing(measureRef.current.getComputedTextLength());
  }, [text]);

  // Scroll text along both strands, wrapping seamlessly.
  // Paused on hover and while dragging.
  useEffect(() => {
    if (!spacing || !ready) return;
    const delta = direction === 'right' ? speed : -speed;
    let frame = 0;
    const step = () => {
      if (!dragRef.current && !isPaused) {
        [textPathRef1, textPathRef2].forEach((ref) => {
          if (!ref.current) return;
          const current = parseFloat(ref.current.getAttribute('startOffset') || '0');
          let next = current + delta;
          if (next <= -spacing) next += spacing;
          if (next > 0) next -= spacing;
          ref.current.setAttribute('startOffset', next + 'px');
        });
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [spacing, speed, direction, ready, isPaused]);

  const onPointerEnter = () => {
    if (pauseOnHover) setIsPaused(true);
  };

  const onPointerDown = (e: PointerEvent) => {
    dragRef.current = true;
    lastXRef.current = e.clientX;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setIsPaused(true);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!dragRef.current || !textPathRef1.current || !textPathRef2.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    [textPathRef1, textPathRef2].forEach((ref) => {
      if (!ref.current) return;
      const current = parseFloat(ref.current.getAttribute('startOffset') || '0');
      let next = current + dx;
      const spacingNeg = -spacing;
      if (next <= spacingNeg) next += spacing;
      if (next > 0) next -= spacing;
      ref.current.setAttribute('startOffset', next + 'px');
    });
  };

  const endDrag = () => {
    if (!dragRef.current) return;
    dragRef.current = false;
    setIsPaused(false);
  };

  const onPointerLeave = () => {
    if (pauseOnHover) setIsPaused(false);
    endDrag();
  };

  return (
    <div
      className={className}
      style={{ display: 'block', width: '100%', minHeight: '150px' }}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
    >
      <svg
        className="select-none w-full h-auto block overflow-visible text-[110px] font-black uppercase tracking-tight sm:text-[96px] lg:text-[80px]"
        viewBox={`0 0 1440 ${viewBoxHeight}`}
        preserveAspectRatio="none"
        style={{ display: 'block' }}
      >
        <defs>
          <path id={pathId1} d={pathD1} fill="none" />
          <path id={pathId2} d={pathD2} fill="none" />
        </defs>
        <text ref={measureRef} xmlSpace="preserve" className="opacity-0 pointer-events-none">
          {text}
        </text>
        {ready && (
          <g style={{ pointerEvents: 'none' }}>
            {/* Rungs between the two overlapping strands — the DNA ladder. */}
            <path
              d={rungs}
              fill="none"
              stroke={strandColor}
              strokeWidth={1.5}
              opacity={0.35}
              strokeDasharray="6 4"
            />
            <text fill={strandColor}>
              <textPath ref={textPathRef1} href={`#${pathId1}`}>
                {totalText}
              </textPath>
            </text>
            <text fill={strandColor} style={{ opacity: 0.82 }}>
              <textPath ref={textPathRef2} href={`#${pathId2}`}>
                {totalText}
              </textPath>
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

export default DnaMarquee;
