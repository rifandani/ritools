'use client'

import { ProgressBar } from "react-aria-components/ProgressBar"
import { cn } from "cn"

/** A square track with one solid run that travels its edge. */
const Ring = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    className={cn("size-4", className)}
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={16}
    fill="none"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" stroke="var(--primary)" strokeOpacity="0.22" strokeWidth="3" />
    <rect
      x="3"
      y="3"
      width="18"
      height="18"
      pathLength={72}
      stroke="var(--primary)"
      strokeWidth="3"
      strokeDasharray="18 54"
      strokeLinecap="square"
      className="origin-center animate-loader-run motion-reduce:animate-none"
    />
  </svg>
)

/** Three cut strips keep their silhouette when motion stops. */
const Spin = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg className={cn("size-4", className)} viewBox="0 0 24 24" {...props} fill="var(--primary)" aria-hidden>
    <path d="M5 5H9L5 19H1Z" className="animate-loader-blink" />
    <path d="M12 5H16L12 19H8Z" className="animate-loader-blink [animation-delay:120ms]" />
    <path d="M19 5H23L19 19H15Z" className="animate-loader-blink [animation-delay:240ms]" />
  </svg>
)

const LOADERS = {
  ring: Ring,
  spin: Spin,
}

const DEFAULT_SPINNER = "spin"

export interface LoaderProps extends Omit<
  React.ComponentPropsWithoutRef<"svg">,
  "display" | "opacity" | "intent"
> {
  variant?: keyof typeof LOADERS
  percentage?: number
  isIndeterminate?: boolean
  formatOptions?: Intl.NumberFormatOptions
  ref?: React.RefObject<SVGSVGElement>
  "data-slot"?: string
}

export function Loader({ isIndeterminate = true, ref, ...props }: LoaderProps) {
  const { className, variant = DEFAULT_SPINNER, ...spinnerProps } = props
  const LoaderPrimitive = LOADERS[variant in LOADERS ? variant : DEFAULT_SPINNER]

  return (
    <ProgressBar
      data-slot={props["data-slot"] ?? "loader"}
      aria-label={props["aria-label"] ?? "Pending..."}
      formatOptions={props.formatOptions}
      isIndeterminate={isIndeterminate}
    >
      <LoaderPrimitive
        role="presentation"
        className={cn(
          "size-4",
          className
        )}
        ref={ref}
        {...spinnerProps}
      />
    </ProgressBar>
  )
}
