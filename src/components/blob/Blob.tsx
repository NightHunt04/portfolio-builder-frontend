import React from "react";
import clsx from "clsx";

interface BlobProps {
  gradient?: string       // Tailwind gradient class e.g. "from-yellow-500 to-orange-500"
  speed?: number          // speed multiplier (higher = slower)
  duration?: number       // animation duration in seconds
  size?: string           // width/height e.g. "w-72 h-72"
  className?: string      // extra class names
}

const Blob: React.FC<BlobProps> = ({
  gradient = "from-yellow-500 to-orange-500",
  speed = 1,
  duration = 20,
  size = "w-72 h-72",
  className,
}) => {
  return (
    <div
      className={clsx(
        "absolute rounded-full opacity-70 mix-blend-multiply filter blur-3xl animate-blob",
        `bg-gradient-to-tr ${gradient}`,
        size,
        className
      )}
      style={{
        animationDuration: `${duration / speed}s`,
      }}
    />
  )
}

export default Blob
