'use client'

import { useState } from "react"
import { cn } from "cn"

export interface SkeletonProps extends React.ComponentProps<"div"> {
  isLoading?: boolean
}

/** A static plate reserves the final content size. */
export function Skeleton({ ref, isLoading = false, className, children, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      data-loading={isLoading ? "" : undefined}
      ref={ref}
      className={cn(
        isLoading
          ? [
              "pointer-events-none",
              // The blank plate.
              "[&>*>*>:not(:has(*))]:select-none [&>*>*>:not(:has(*))]:rounded-none [&>*>*>:not(:has(*))]:bg-muted [&>*>*>:not(:has(*))]:text-transparent [&>*>*>:not(:has(*))]:shadow-none [&>*>*>:not(:has(*))]:[-webkit-box-decoration-break:clone] [&>*>*>:not(:has(*))]:[box-decoration-break:clone]",
              "**:data-[slot=avatar]:bg-muted **:data-[slot=avatar]:outline-none [&_[data-slot=avatar]_img]:bg-transparent [&_img]:border-0 [&_img]:bg-muted [&_img]:text-transparent [&_img]:shadow-none [&_img]:[content-visibility:hidden]",
              "[&>*>*>*_:not(:has(*)):not(:empty)]:select-none [&>*>*>*_:not(:has(*)):not(:empty)]:rounded-none [&>*>*>*_:not(:has(*)):not(:empty)]:bg-muted [&>*>*>*_:not(:has(*)):not(:empty)]:text-transparent [&>*>*>*_:not(:has(*)):not(:empty)]:shadow-none",
            ]
          : "shrink-0",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
