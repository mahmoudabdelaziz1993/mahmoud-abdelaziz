"use client";

import * as React from "react";
import { motion, type SVGMotionProps } from "motion/react";

export interface LogoLoaderProps
  extends Omit<SVGMotionProps<SVGSVGElement>, "children"> {
  /** Accessible label for screen readers. */
  title?: string;
  /** Duration of a full wave cycle in seconds. Defaults to 1.4. */
  duration?: number;
  /** Delay between each bar in seconds. Defaults to 0.12. */
  stagger?: number;
  /** Vertical travel distance in SVG units (safe within ~11.45px top/bottom margin). Defaults to 7. */
  amplitude?: number;
}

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

export const LogoLoader = React.forwardRef<SVGSVGElement, LogoLoaderProps>(
  (
    {
      title = "Loading Mahmoud Abdelaziz Salama Logo",
      className,
      fill = "currentColor",
      duration = 1.4,
      stagger = 0.12,
      amplitude = 7,
      ...props
    },
    ref
  ) => {
    const titleId = React.useId();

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
        {...props}
      >
        {title ? <title id={titleId}>{title}</title> : null}

        {BARS.map((bar, index) => (
          <motion.path
            key={bar.id}
            id={bar.id}
            d={bar.d}
            strokeWidth="0.265"
            initial={{ y: 0, opacity: 0.5 }}
            animate={{
              y: [0, -amplitude, amplitude * 0.45, 0],
              opacity: [0.55, 1, 0.75, 0.55],
            }}
            transition={{
              duration,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
              ease: "easeInOut",
              delay: index * stagger,
            }}
            
          />
        ))}
      </motion.svg>
    );
  }
);

LogoLoader.displayName = "LogoLoader";
export default LogoLoader;