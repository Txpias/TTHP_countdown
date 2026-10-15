import type { SVGProps } from "react";

type TthpLogoProps = SVGProps<SVGSVGElement> & { title?: string };

export function TthpLogo({ title = "TTHP-logo", ...props }: TthpLogoProps) {
  return (
    <svg
      viewBox="0 0 1200 655"
      role="img"
      aria-labelledby="tthp-logo-title"
      {...props}
    >
      <title id="tthp-logo-title">{title}</title>
      <image
        href="/tthp-logo.svg"
        width="1200"
        height="655"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      />
    </svg>
  );
}
