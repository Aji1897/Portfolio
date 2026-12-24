import { useEffect, useRef } from 'react'

// The content remains visible if motion is unavailable or reduced motion is enabled.
export default function Reveal({ children, className = '', as = 'div' }) {
  const element = useRef(null)
  useEffect(() => {
    const target = element.current
    if (!target || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        target.classList.add('reveal-in')
        observer.disconnect()
      }
    }, { threshold: 0.12 })
    observer.observe(target)
    return () => observer.disconnect()
  }, [])
  return as === 'article'
    ? <article ref={element} className={className}>{children}</article>
    : <div ref={element} className={className}>{children}</div>
}
