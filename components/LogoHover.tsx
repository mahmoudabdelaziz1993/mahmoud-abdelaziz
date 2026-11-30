"use client";

import * as React from "react";
import { motion, type SVGMotionProps } from "motion/react";

export type HoverFlow = "left-to-right" | "right-to-left";

export interface LogoHoverProps
  extends Omit<SVGMotionProps<SVGSVGElement>, "children"> {
  /** Accessible label for screen readers. */
  title?: string;
  /** Direction the hover wave travels across the bars. Defaults to "left-to-right". */
  flow?: HoverFlow;
  /** Duration of each bar's wave cycle in seconds. Defaults to 0.75. */
  duration?: number;
  /** Stagger delay between consecutive bars in seconds. Defaults to 0.08. */
  stagger?: number;
  /** Vertical pulse travel distance in SVG units (safe inside ~11.45px margin). Defaults to 6. */
  amplitude?: number;
  /** Subtle scale pulse during the wave. Defaults to 1.04. */
  scalePeak?: number;
}

// Ordered visually from LEFT (x ≈ 34.8) to RIGHT (x ≈ 127.6)
const BARS = [
  {
    id: "logo-bar-4",
    label: "Leftmost bar",
    d: "M34.834 11.452v87.175q-.054.004-.109.003c-13.697 0-24.802-11.104-24.802-24.802q0-.12.003-.238h-.005V36.26h.002v-.008c0-13.698 11.105-24.802 24.802-24.802q.054 0 .109.003z",
  },
  {
    id: "logo-bar-3",
    label: "Second bar from left",
    d: "M65.779 11.452v86.93q-.055.002-.109.002a24.7 24.7 0 0 1-15.32-5.292c-5.772-4.54-9.482-11.588-9.485-19.505h-.003V36.26h.003v-.008c0-7.845 3.644-14.843 9.332-19.389A24.72 24.72 0 0 1 65.67 11.45q.054 0 .109.003z",
  },
  {
    id: "logo-bar-2",
    label: "Third bar from left",
    d: "M96.72 11.452v86.93q-.053.002-.108.002a24.7 24.7 0 0 1-16.782-6.543 24.73 24.73 0 0 1-8.02-18.254h-.003V36.26h.003v-.008c0-7.845 3.643-14.843 9.332-19.389a24.7 24.7 0 0 1 15.47-5.413q.055 0 .109.003z",
  },
  {
    id: "logo-bar-1",
    label: "Rightmost tall bar",
    d: "M127.663 36.26v65.077h-.109c-.005 13.695-11.107 24.796-24.802 24.796h-.003V11.45h.003c13.698 0 24.802 11.104 24.802 24.802v.008z",
  },
] as const;

export const LogoHover = React.forwardRef<SVGSVGElement, LogoHoverProps>(
  (
    {
      title = "Mahmoud Abdelaziz Salama Logo",
      flow = "left-to-right",
      className,
      fill = "currentColor",
      duration = 0.75,
      stagger = 0.08,
      amplitude = 6,
      scalePeak = 1.04,
      ...props
    },
    ref
  ) => {
    const titleId = React.useId();
    const [isHovered, setIsHovered] = React.useState(false);

    return (
      <motion.svg
        ref={ref}
        viewBox="0 0 137.583 137.583"
        fill={fill}
        role="img"
        aria-labelledby={title ? titleId : undefined}
        aria-hidden={title ? undefined : true}
        className={className}
        xmlns="http://www.w3.org/2000/svg"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        {...props}
      >
        {title ? <title id={titleId}>{title}</title> : null}

        {BARS.map((bar, index) => {
          const stepIndex =
            flow === "left-to-right" ? index : BARS.length - 1 - index;

          return (
            <motion.path
              key={bar.id}
              id={bar.id}
              d={bar.d}
              strokeWidth="0.265"
              style={{
                transformBox: "fill-box",
                transformOrigin: "center",
              }}
              initial={{ y: 0, scaleY: 1 }}
              animate={
                isHovered
                  ? {
                      y: [0, -amplitude, amplitude * 0.4, 0],
                      scaleY: [1, scalePeak, 0.98, 1],
                    }
                  : {
                      y: 0,
                      scaleY: 1,
                    }
              }
              transition={
                isHovered
                  ? {
                      duration,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatType: "loop",
                      ease: "easeInOut",
                      delay: stepIndex * stagger,
                    }
                  : {
                      duration: 0.25,
                      ease: "easeOut",
                    }
              }
            />
          );
        })}
      </motion.svg>
    );
  }
);

LogoHover.displayName = "LogoHover";
export default LogoHover;