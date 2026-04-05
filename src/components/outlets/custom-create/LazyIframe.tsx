// components/LazyIframe.tsx
import { useEffect, useRef, useState } from "react"

export default function LazyIframe({ src, className }: { src: string, className?: string }) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.2 }
    )

    if (iframeRef.current) {
      observer.observe(iframeRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <iframe
      ref={iframeRef}
      src={isVisible ? src : undefined}
      className={className}
      loading="lazy"
      title="template-preview"
    />
  )
}
