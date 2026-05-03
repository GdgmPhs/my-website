import { useEffect, useRef } from 'react'

type Theme = 'light' | 'dark'

type ParticleBackgroundProps = {
  theme: Theme
}

type Particle = {
  alpha: number
  radius: number
  speedX: number
  speedY: number
  x: number
  y: number
}

type Palette = {
  fill: string
  glow: string
  stroke: string
}

const palettes: Record<Theme, Palette> = {
  light: {
    fill: 'rgba(14, 165, 233, 0.55)',
    glow: 'rgba(59, 130, 246, 0.08)',
    stroke: 'rgba(14, 165, 233, 0.16)',
  },
  dark: {
    fill: 'rgba(103, 232, 249, 0.72)',
    glow: 'rgba(8, 145, 178, 0.1)',
    stroke: 'rgba(125, 211, 252, 0.18)',
  },
}

function createParticle(width: number, height: number, isMobile: boolean): Particle {
  const direction = Math.random() > 0.5 ? 1 : -1
  const speedBase = isMobile ? 0.14 : 0.22

  return {
    alpha: 0.28 + Math.random() * 0.4,
    radius: isMobile ? 1.1 + Math.random() * 1.8 : 1.4 + Math.random() * 2.4,
    speedX: (speedBase + Math.random() * speedBase) * direction,
    speedY: (speedBase * 0.45 + Math.random() * speedBase * 0.55) * (Math.random() > 0.5 ? 1 : -1),
    x: Math.random() * width,
    y: Math.random() * height,
  }
}

function ParticleBackground({ theme }: ParticleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current

    if (!canvas) {
      return
    }

    const context = canvas.getContext('2d')

    if (!context) {
      return
    }

    const mediaQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null

    const addMotionListener = () => {
      if (!mediaQuery) {
        return
      }

      if (typeof mediaQuery.addEventListener === 'function') {
        mediaQuery.addEventListener('change', handleMotionChange)
        return
      }

      mediaQuery.addListener(handleMotionChange)
    }

    const removeMotionListener = () => {
      if (!mediaQuery) {
        return
      }

      if (typeof mediaQuery.removeEventListener === 'function') {
        mediaQuery.removeEventListener('change', handleMotionChange)
        return
      }

      mediaQuery.removeListener(handleMotionChange)
    }

    let animationFrameId = 0
    let particles: Particle[] = []
    let reducedMotion = mediaQuery?.matches ?? false
    let isVisible = !document.hidden
    let width = 0
    let height = 0
    let lineDistance = 110
    let particleCount = 0

    const setupCanvas = () => {
      width = canvas.offsetWidth
      height = canvas.offsetHeight

      if (!width || !height) {
        return
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const isMobile = window.innerWidth < 640

      particleCount = reducedMotion ? 0 : isMobile ? 14 : 26
      lineDistance = isMobile ? 84 : 116

      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)

      particles = Array.from({ length: particleCount }, () =>
        createParticle(width, height, isMobile),
      )
    }

    const drawStaticGlow = (palette: Palette) => {
      context.clearRect(0, 0, width, height)

      if (!width || !height) {
        return
      }

      const glow = context.createRadialGradient(
        width * 0.72,
        height * 0.24,
        0,
        width * 0.72,
        height * 0.24,
        Math.max(width, height) * 0.42,
      )

      glow.addColorStop(0, palette.glow)
      glow.addColorStop(1, 'transparent')

      context.fillStyle = glow
      context.fillRect(0, 0, width, height)
    }

    const drawFrame = () => {
      const palette = palettes[theme]

      drawStaticGlow(palette)

      if (reducedMotion || particleCount === 0) {
        return
      }

      for (const particle of particles) {
        particle.x += particle.speedX
        particle.y += particle.speedY

        if (particle.x < -10) {
          particle.x = width + 10
        } else if (particle.x > width + 10) {
          particle.x = -10
        }

        if (particle.y < -10) {
          particle.y = height + 10
        } else if (particle.y > height + 10) {
          particle.y = -10
        }
      }

      context.lineWidth = 1

      for (let index = 0; index < particles.length; index += 1) {
        const particle = particles[index]

        context.beginPath()
        context.fillStyle = palette.fill.replace(
          /0\.\d+\)$/,
          `${Math.min(particle.alpha, 0.9)})`,
        )
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fill()

        for (let nextIndex = index + 1; nextIndex < particles.length; nextIndex += 1) {
          const nextParticle = particles[nextIndex]
          const deltaX = particle.x - nextParticle.x
          const deltaY = particle.y - nextParticle.y
          const distance = Math.hypot(deltaX, deltaY)

          if (distance > lineDistance) {
            continue
          }

          const lineAlpha = (1 - distance / lineDistance) * 0.5

          context.beginPath()
          context.strokeStyle = palette.stroke.replace(
            /0\.\d+\)$/,
            `${Math.max(lineAlpha * 0.45, 0.05)})`,
          )
          context.moveTo(particle.x, particle.y)
          context.lineTo(nextParticle.x, nextParticle.y)
          context.stroke()
        }
      }

      animationFrameId = window.requestAnimationFrame(drawFrame)
    }

    const startAnimation = () => {
      window.cancelAnimationFrame(animationFrameId)
      setupCanvas()

      if (!width || !height) {
        return
      }

      if (!isVisible) {
        drawStaticGlow(palettes[theme])
        return
      }

      drawFrame()
    }

    const handleResize = () => {
      startAnimation()
    }

    const handleMotionChange = () => {
      reducedMotion = mediaQuery?.matches ?? false
      startAnimation()
    }

    const handleVisibilityChange = () => {
      isVisible = !document.hidden

      if (!isVisible) {
        window.cancelAnimationFrame(animationFrameId)
        drawStaticGlow(palettes[theme])
        return
      }

      startAnimation()
    }

    startAnimation()

    window.addEventListener('resize', handleResize)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    addMotionListener()

    return () => {
      window.cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      removeMotionListener()
    }
  }, [theme])

  return (
    <canvas
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-none"
      ref={canvasRef}
    />
  )
}

export default ParticleBackground
