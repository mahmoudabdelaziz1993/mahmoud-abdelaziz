import * as React from "react";

export interface LogoBarConfig {
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<SVGPathElement>;
}

export interface LogoProps extends React.SVGProps<SVGSVGElement> {
  /** Accessible title for screen readers. Set to empty string or omit for decorative use. */
  title?: string;
  /** Customize or animate individual bars from right to left (bar1 = tallest right bar, bar4 = leftmost bar). */
  bars?: {
    bar1?: LogoBarConfig;
    bar2?: LogoBarConfig;
    bar3?: LogoBarConfig;
    bar4?: LogoBarConfig;
  };
}

export const Logo = React.forwardRef<SVGSVGElement, LogoProps>(
  (
    {
      title = "Mahmoud Abdelaziz Salama Logo",
      className,
      bars,
      fill = "currentColor",
      ...props
    },
    ref
  ) => {
    const titleId = React.useId();

    return (
      <svg
        ref={ref}
        viewBox="0 0 137.583 137.583"
        fill={fill}
        role={title ? "img" : undefined}
        aria-labelledby={title ? titleId : undefined}
        aria-hidden={title ? undefined : true}
        className={className}
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
        {title ? <title id={titleId}>{title}</title> : null}

        <path
          ref={bars?.bar1?.ref}
          id="logo-bar-1"
          strokeWidth="0.265"
          className={bars?.bar1?.className}
          style={bars?.bar1?.style}
          d="M127.663 36.26v65.077h-.109c-.005 13.695-11.107 24.796-24.802 24.796h-.003V11.45h.003c13.698 0 24.802 11.104 24.802 24.802v.008z"
        />
        <path
          ref={bars?.bar2?.ref}
          id="logo-bar-2"
          strokeWidth="0.265"
          className={bars?.bar2?.className}
          style={bars?.bar2?.style}
          d="M96.72 11.452v86.93q-.053.002-.108.002a24.7 24.7 0 0 1-16.782-6.543 24.73 24.73 0 0 1-8.02-18.254h-.003V36.26h.003v-.008c0-7.845 3.643-14.843 9.332-19.389a24.7 24.7 0 0 1 15.47-5.413q.055 0 .109.003z"
        />
        <path
          ref={bars?.bar3?.ref}
          id="logo-bar-3"
          strokeWidth="0.265"
          className={bars?.bar3?.className}
          style={bars?.bar3?.style}
          d="M65.779 11.452v86.93q-.055.002-.109.002a24.7 24.7 0 0 1-15.32-5.292c-5.772-4.54-9.482-11.588-9.485-19.505h-.003V36.26h.003v-.008c0-7.845 3.644-14.843 9.332-19.389A24.72 24.72 0 0 1 65.67 11.45q.054 0 .109.003z"
        />
        <path
          ref={bars?.bar4?.ref}
          id="logo-bar-4"
          strokeWidth="0.265"
          className={bars?.bar4?.className}
          style={bars?.bar4?.style}
          d="M34.834 11.452v87.175q-.054.004-.109.003c-13.697 0-24.802-11.104-24.802-24.802q0-.12.003-.238h-.005V36.26h.002v-.008c0-13.698 11.105-24.802 24.802-24.802q.054 0 .109.003z"
        />
      </svg>
    );
  }
);

Logo.displayName = "Logo";
export default Logo;