'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function MagneticCursor() {
  const [visible, setVisible] = useState(false)
  const [clicking, setClicking] = useState(false)
  const [hovering, setHovering] = useState(false)

  const mx = useMotionValue(-100)
  const my = useMotionValue(-100)

  const x1 = useSpring(mx, { stiffness: 500, damping: 30 })
  const y1 = useSpring(my, { stiffness: 500, damping: 30 })
  const x2 = useSpring(mx, { stiffness: 120, damping: 22 })
  const y2 = useSpring(my, { stiffness: 120, damping: 22 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mx.set(e.clientX)
      my.set(e.clientY)
      setVisible(true)
    }
    const down = () => setClicking(true)
    const up = () => setClicking(false)

    const trackHover = () => {
      const links = document.querySelectorAll('a, button, [role="button"], [data-magnetic]')
      links.forEach((el) => {
        el.addEventListener('mouseenter', () => setHovering(true))
        el.addEventListener('mouseleave', () => setHovering(false))
      })
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    setTimeout(trackHover, 500)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
    }
  }, [mx, my])

  if (!visible) return null

  return (
    <>
      {/* Outer blob ring */}
      <motion.div
        className="cursor-ring pointer-events-none"
        style={{ x: x2, y: y2, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          className="blob-1 border-2 border-rust/60"
          animate={{
            width: hovering ? 52 : clicking ? 16 : 36,
            height: hovering ? 52 : clicking ? 16 : 36,
            backgroundColor: hovering ? 'rgba(196,82,42,0.12)' : 'transparent',
            borderColor: hovering ? '#C4522A' : 'rgba(196,82,42,0.5)',
          }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>

      {/* Inner dot */}
      <motion.div
        className="cursor-dot pointer-events-none"
        style={{ x: x1, y: y1, translateX: '-50%', translateY: '-50%' }}
      >
        <motion.div
          className="rounded-full bg-rust"
          animate={{
            width: clicking ? 16 : hovering ? 6 : 8,
            height: clicking ? 16 : hovering ? 6 : 8,
          }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>
    </>
  )
}
