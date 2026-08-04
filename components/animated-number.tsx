"use client"

import { useEffect, useState } from "react"

/**
 * Formats a number with thousands separators.
 * e.g., 1200 → "1,200", 6 → "6", 2006 → "2,006"
 */
const formatNumber = (n: number): string => n.toLocaleString("en-US")

interface AnimatedNumberProps {
  value: number
  suffix?: string
  duration?: number
}

/**
 * AnimatedNumber — animates a count from 0 to `value` over `duration` ms.
 *
 * Uses requestAnimationFrame for smooth 60fps animation.
 * The formatted number (with thousands separators) is displayed alongside
 * an optional suffix (e.g., "+", " E.C.").
 */
export function AnimatedNumber({ value, suffix = "", duration = 2000 }: AnimatedNumberProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const target = value
    const startTime = performance.now()

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const current = Math.round(start + (target - start) * progress)

      setCount(current)

      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }

    requestAnimationFrame(step)
  }, [value, duration])

  return (
    <>
      {formatNumber(count)}
      {suffix}
    </>
  )
}
