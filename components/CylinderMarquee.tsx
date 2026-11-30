'use client';
import { useRef, useEffect, useState, useMemo, useId, FC, PointerEvent } from 'react';

interface CylinderMarqueeProps {
  marqueeText?: string;
  speed?: number; // px per frame the text travels around the cylinder
  className?: string;
  direction?: 'left' | 'right';
  cylinderHeight?: number; // depth of the cylinder arc (px)
  strandColor?: string;
  pauseOnHover?: boolean;
}

const CylinderMarquee: FC<CylinderMarqueeProps> = ({
  marqueeText = '',
  speed = 1.5,
  className,
  direction = 'left',
  cylinderHeight = 140,
  strandColor = 'currentColor',
  pauseOnHover = true,
}) => {
  const measureRef = useRef<SVGTextElement | null>(null);
  const textPathRef = useRef<SVGTextPathElement | null>(null);
  const [spacing, setSpacing] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const uid = useId().replace(/-/g, '');
  const pathId = `cyl-${uid}`;

  const dragRef = useRef(false);
  const lastXRef = useRef(0);

  const text = useMemo(() => {
    const hasTrailing = /\s|\u00A0$/.test(marqueeText);
    return (hasTrailing ? marqueeText.replace(/\s+$/, '') : marqueeText) + '\u00A0';
  }, [marqueeText]);

  // Horizontal cylinder lying on its side. The visible front face is a smooth
  // arch: bottom at the left/right edges, peaking at center — like skill text
  // rolling around the visible face of a rolling pin. The path runs the full
  // viewBox width so the marquee wraps continuously across the screen.
  const viewBoxHeight = 400;
  const centerY = viewBoxHeight / 2;
  const startX = 0;
  const endX = 1440;
  const width = endX - startX;
  const samples = 320;

  const { pathD, bodyD } = useMemo(() => {
    // Front face arch the text wraps around.
    const yOn = (x: number) => {
      const t = ((x - startX) / width) * Math.PI; // 0 → π over the width
      return centerY - cylinderHeight * Math.sin(t);
    };

    let d = `M${startX},${yOn(startX)}`;
    for (let i = 1; i <= samples; i++) {
      const x = startX + (i / samples) * width;
      d += ` L${x.toFixed(2)},${yOn(x).toFixed(2)}`;
    }

    // Rolled cylinder body behind the text: broad shallow capsule whose top
    // edge follows the same arch, giving a 3D rolled form.
    let bodyTop = `M${startX},${yOn(startX)}`;
    for (let i = 1; i <= samples; i++) {
      const x = startX + (i / samples) * width;
      bodyTop += ` L${x.toFixed(2)},${yOn(x).toFixed(2)}`;
    }
    const bodyD = `${bodyTop} L${endX},${centerY + 24} Q${(startX + endX) / 2},${centerY + 64} ${startX},${centerY + 24} Z`;

    return { pathD: d.trim(), bodyD: bodyD.trim() };
  }, [cylinderHeight, centerY, startX, width, samples, endX]);

  const textLength = spacing;
  const totalText = textLength
    ? Array(Math.ceil(5000 / textLength) + 5).fill(text).join('')
    : text;
  const ready = spacing > 0;

  useEffect(() => {
    if (measureRef.current) setSpacing(measureRef.current.getComputedTextLength());
  }, [text]);

  // Scroll text around the cylinder, wrapping seamlessly.
  useEffect(() => {
    if (!spacing || !ready) return;
    const delta = direction === 'right' ? speed : -speed;
    let frame = 0;
    const step = () => {
      if (!dragRef.current && !isPaused && textPathRef.current) {
        const current = parseFloat(textPathRef.current.getAttribute('startOffset') || '0');
        let next = current + delta;
        if (next <= -spacing) next += spacing;
        if (next > 0) next -= spacing;
        textPathRef.current.setAttribute('startOffset', next + 'px');
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [spacing, speed, direction, ready, isPaused]);

  const onPointerEnter = () => {
    if (pauseOnHover) setIsPaused(true);
  };
  const onPointerLeave = () => {
    if (pauseOnHover) setIsPaused(false);
    endDrag();
  };
  const onPointerDown = (e: PointerEvent) => {
    dragRef.current = true;
    lastXRef.current = e.clientX;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setIsPaused(true);
  };
  const onPointerMove = (e: PointerEvent) => {
    if (!dragRef.current || !textPathRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    const current = parseFloat(textPathRef.current.getAttribute('startOffset') || '0');
    let next = current + dx;
    if (next <= -spacing) next += spacing;
    if (next > 0) next -= spacing;
    textPathRef.current.setAttribute('startOffset', next + 'px');
  };
  const endDrag = () => {
    if (!dragRef.current) return;
    dragRef.current = false;
    setIsPaused(false);
  };

  return (
    <div
      className={className}
      style={{ display: 'block', width: '100%', minHeight: '220px' }}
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
          <path id={pathId} d={pathD} fill="none" />
          {/* Glow for the skill text. */}
          <filter id={`glow-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Cylinder surface gradient: bright crown, dark sides. */}
          <linearGradient id={`surf-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--cylinder-top, rgba(255,255,255,0.40))" />
            <stop offset="40%" stopColor="var(--cylinder-mid, rgba(255,255,255,0.12))" />
            <stop offset="100%" stopColor="var(--cylinder-base, rgba(0,0,0,0.30))" />
          </linearGradient>
          {/* Edge fades: hide text where it rolls behind the cylinder ends. */}
          <linearGradient id={`edgeL-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#000" stop-opacity="1" />
            <stop offset="100%" stopColor="#000" stop-opacity="0" />
          </linearGradient>
          <linearGradient id={`edgeR-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#000" stop-opacity="0" />
            <stop offset="100%" stopColor="#000" stop-opacity="1" />
          </linearGradient>
        </defs>

        {/* Page-colour backdrop so edge fades blend into the section background. */}
        <rect x="0" y="0" width="1440" height={viewBoxHeight} fill="var(--background, #fff)" />

        {/* Cylinder body shading — the rolled 3D form behind the text. */}
        <path d={bodyD} fill="url(#surf-${uid})" opacity={0.6} />
        {/* Crown highlight along the top of the cylinder. */}
        <path d={pathD} fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth={1.5} opacity={0.85} />

        <text ref={measureRef} xmlSpace="preserve" className="opacity-0 pointer-events-none">
          {text}
        </text>

        {ready && (
          <g style={{ pointerEvents: 'none' }}>
            {/* Back pass — dimmer, simulates text wrapping to the far side of the cylinder. */}
            <text fill={strandColor} style={{ opacity: 0.22 }} filter={`url(#glow-${uid})`}>
              <textPath href={`#${pathId}`} startOffset="14px">
                {totalText}
              </textPath>
            </text>
            {/* Front pass — crisp skill text rolling around the visible face. */}
            <text fill={strandColor} style={{ filter: `url(#glow-${uid})` }}>
              <textPath ref={textPathRef} href={`#${pathId}`}>
                {totalText}
              </textPath>
            </text>
            {/* Edge masks at the cylinder ends so text disappears as it rolls behind. */}
            <rect x="0" y="0" width="150" height={viewBoxHeight} fill="url(#edgeL-${uid})" />
            <rect x="1290" y="0" width="150" height={viewBoxHeight} fill="url(#edgeR-${uid})" />
          </g>
        )}
      </svg>
    </div>
  );
};

export default CylinderMarquee;
