'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import type { StoryScene } from './scroll-story/scene'

const TEAMS = ['Customer support', 'Finance', 'Operations', 'Sales']
const clamp = (x: number) => Math.max(0, Math.min(1, x))

/** Plays the 3D scene behind the chapters. Without WebGL the poster and all the text stay in place. */
export default function ScrollStory({ children }: { children: React.ReactNode }) {
  const storyRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const labelsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const story = storyRef.current!
    const stage = stageRef.current!
    const canvas = canvasRef.current!
    const labels = Array.from(labelsRef.current!.children) as HTMLElement[]
    const cleanups: (() => void)[] = []
    let cancelled = false

    async function load() {
      const { createScene } = await import('./scroll-story/scene')
      const fontFamily = getComputedStyle(document.body).fontFamily
      // Only the first family: the fallback is a local font, and loading it fails on devices that don't have it.
      const mainFont = fontFamily.split(',')[0]
      await Promise.allSettled([
        document.fonts.load(`400 38px ${mainFont}`),
        document.fonts.load(`600 50px ${mainFont}`),
      ])
      if (cancelled) return

      const scene: StoryScene = createScene(canvas, {
        fontFamily,
        reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        onFrame(p, points) {
          const show = clamp(Math.min((p - 0.68) / 0.05, (0.84 - p) / 0.05))
          points.forEach(([x, y], i) => {
            labels[i].style.transform = `translate(${x}px,${y}px) translateY(-100%)`
            labels[i].style.opacity = String(show)
          })
          stage.style.setProperty('--scrim', String(1 - clamp(Math.min((p - 0.6) / 0.1, (0.95 - p) / 0.12))))
        },
      })

      const update = () =>
        scene.setProgress(-story.getBoundingClientRect().top / (story.offsetHeight - window.innerHeight))
      window.addEventListener('scroll', update, { passive: true })
      window.addEventListener('resize', update)
      update()

      const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? scene.start() : scene.stop()))
      visibility.observe(stage)

      const onLost = () => {
        scene.stop()
        canvas.classList.remove('ready')
      }
      canvas.addEventListener('webglcontextlost', onLost)
      canvas.classList.add('ready')

      cleanups.push(() => {
        window.removeEventListener('scroll', update)
        window.removeEventListener('resize', update)
        visibility.disconnect()
        canvas.removeEventListener('webglcontextlost', onLost)
        scene.destroy()
      })
    }

    // Wait until the page has loaded and is idle, so the scene never delays the text.
    const start = () => {
      const run = () => {
        if (!cancelled) load().catch((error) => console.warn('3D scene unavailable, showing a still picture', error))
      }
      if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 2000 })
      else setTimeout(run, 200)
    }
    if (document.readyState === 'complete') start()
    else {
      window.addEventListener('load', start, { once: true })
      cleanups.push(() => window.removeEventListener('load', start))
    }

    return () => {
      cancelled = true
      cleanups.forEach((cleanup) => cleanup())
    }
  }, [])

  return (
    <div className="story" ref={storyRef}>
      <div className="stage" ref={stageRef}>
        <Image src="/images/site/poster.jpg" alt="" fill priority sizes="(max-aspect-ratio: 9/5) 180vh, 100vw" />
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Animation: loose business documents pass through an AI network and settle into an ordered wall, with a few set aside for a person"
        />
        <div className="labels" ref={labelsRef} aria-hidden="true">
          {TEAMS.map((team) => (
            <b key={team}>{team}</b>
          ))}
        </div>
      </div>
      <div className="chapters">{children}</div>
    </div>
  )
}
