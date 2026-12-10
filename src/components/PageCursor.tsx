import { useEffect, useRef } from 'react'

const selectable = 'a[href], button:enabled, summary'
const nativeCursor = 'input, textarea, select, [contenteditable], iframe'
const framePadding = 4
const crosshairRadius = 12 * Math.SQRT2
const corners = [
  { name: 'top-left', x: 0, y: 0, startX: 0, startY: -crosshairRadius },
  { name: 'top-right', x: 1, y: 0, startX: crosshairRadius, startY: 0 },
  { name: 'bottom-right', x: 1, y: 1, startX: 0, startY: crosshairRadius },
  { name: 'bottom-left', x: 0, y: 1, startX: -crosshairRadius, startY: 0 },
]

type Point = { x: number; y: number }
type FrameBounds = Point & { width: number; height: number }

function crosshairOffset(corner: (typeof corners)[number], bounds: FrameBounds, pointer: Point): Point {
  return {
    x: pointer.x + corner.startX - (bounds.x + corner.x * bounds.width),
    y: pointer.y + corner.startY - (bounds.y + corner.y * bounds.height),
  }
}

function animateCorners(frame: HTMLDivElement, bounds: FrameBounds, pointer: Point) {
  return corners.map((corner, index) => {
    const { x, y } = crosshairOffset(corner, bounds, pointer)

    return frame.children[index].animate([
      { transform: `translate(${x}px, ${y}px) rotate(45deg)`, opacity: .85 },
      { transform: 'translate(0, 0) rotate(0deg)', opacity: 1 },
    ], { duration: 240, easing: 'cubic-bezier(.22, .7, .28, 1)' })
  })
}

function shakeOffset(distance: number) {
  return Math.max(-4, Math.min(4, distance * .65))
}

export default function PageCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const frame = frameRef.current
    if (!cursor || !frame) return

    const brackets = Array.from(frame.querySelectorAll<HTMLElement>('.cursor-corner'))
    const enabled = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)')
    const root = document.documentElement
    let target: Element | null = null
    let frameBounds: FrameBounds | undefined
    let lastPoint: Point | undefined
    let arrivals: Animation[] = []
    let returning: Animation[] | undefined
    let shake: Animation | undefined

    const resetFrame = () => {
      observer.disconnect()
      shake?.cancel()
      arrivals.forEach((animation) => animation.cancel())
      returning?.forEach((animation) => animation.cancel())
      arrivals = []
      returning = undefined
      target = null
      frameBounds = undefined
      frame.removeAttribute('data-visible')
      cursor.removeAttribute('data-locked')
    }

    const hide = () => {
      lastPoint = undefined
      cursor.removeAttribute('data-visible')
      resetFrame()
    }

    const positionFrame = (control: Element): FrameBounds => {
      const rect = control.getBoundingClientRect()
      const bounds = {
        x: rect.left - framePadding,
        y: rect.top - framePadding,
        width: rect.width + 2 * framePadding,
        height: rect.height + 2 * framePadding,
      }
      frame.style.transform = `translate3d(${bounds.x}px, ${bounds.y}px, 0)`
      frame.style.width = `${bounds.width}px`
      frame.style.height = `${bounds.height}px`
      return bounds
    }

    const aimReturn = (bounds: FrameBounds, point: Point) => {
      corners.forEach((corner, index) => {
        const { x, y } = crosshairOffset(corner, bounds, point)
        brackets[index].style.setProperty('--return-x', `${x}px`)
        brackets[index].style.setProperty('--return-y', `${y}px`)
      })
    }

    const returnToCrosshair = (bounds: FrameBounds, point: Point) => {
      observer.disconnect()
      target = null

      // Capture the visible positions in case the pointer leaves during the opening animation.
      const start = brackets.map((bracket) => {
        const { transform, opacity } = getComputedStyle(bracket)
        return { transform, opacity }
      })
      arrivals.forEach((animation) => animation.cancel())
      arrivals = []
      aimReturn(bounds, point)

      const animations = brackets.map((bracket, index) => bracket.animate([
        start[index],
        { transform: 'translate(var(--return-x), var(--return-y)) rotate(45deg)', opacity: 1 },
      ], { duration: 210, easing: 'cubic-bezier(.3, .75, .3, 1)', fill: 'forwards' }))
      returning = animations
      animations[0].onfinish = () => {
        if (returning === animations) resetFrame()
      }
    }

    const shakeFrame = (from: Point, to: Point) => {
      if (shake?.playState === 'running' || arrivals.some(({ playState }) => playState === 'running')) return

      const horizontal = shakeOffset(to.x - from.x)
      const vertical = shakeOffset(to.y - from.y)
      if (Math.hypot(horizontal, vertical) < .9) return

      shake = frame.animate([
        { translate: '0 0', offset: 0 },
        { translate: `${horizontal}px ${vertical}px`, offset: .23 },
        { translate: `${-horizontal * .7}px ${-vertical * .7}px`, offset: .5 },
        { translate: `${horizontal * .3}px ${vertical * .3}px`, offset: .75 },
        { translate: '0 0', offset: 1 },
      ], { duration: 205, easing: 'ease-out' })
    }

    const pointAt = (element: Element | null, point: Point) => {
      if (!element || element.closest(nativeCursor)) {
        hide()
        return
      }

      const nextTarget = element.closest(selectable)
      const changedTarget = nextTarget !== target
      if (nextTarget && changedTarget) {
        resetFrame()
        target = nextTarget
      } else if (!nextTarget && target && frameBounds) {
        returnToCrosshair(frameBounds, point)
      }

      if (target) {
        frameBounds = positionFrame(target)
        if (changedTarget) {
          observer.observe(target)
          arrivals = animateCorners(frame, frameBounds, point)
          frame.setAttribute('data-visible', '')
          cursor.setAttribute('data-locked', '')
        } else if (lastPoint) {
          shakeFrame(lastPoint, point)
        }
      } else if (returning && frameBounds) {
        aimReturn(frameBounds, point)
      }

      cursor.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`
      cursor.toggleAttribute('data-visible', true)
      lastPoint = point
    }

    const update = (event: PointerEvent) => {
      if (!enabled.matches || event.pointerType !== 'mouse' || !(event.target instanceof Element)) {
        hide()
        return
      }

      pointAt(event.target, { x: event.clientX, y: event.clientY })
    }

    const refresh = () => {
      if (lastPoint) pointAt(document.elementFromPoint(lastPoint.x, lastPoint.y), lastPoint)
    }

    const observer = new ResizeObserver(refresh)

    document.addEventListener('pointermove', update, { passive: true })
    document.addEventListener('pointerdown', update, { passive: true })
    document.addEventListener('keydown', hide)
    window.addEventListener('scroll', refresh, { capture: true, passive: true })
    window.addEventListener('resize', refresh)
    root.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    enabled.addEventListener('change', hide)

    return () => {
      document.removeEventListener('pointermove', update)
      document.removeEventListener('pointerdown', update)
      document.removeEventListener('keydown', hide)
      window.removeEventListener('scroll', refresh, true)
      window.removeEventListener('resize', refresh)
      root.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
      enabled.removeEventListener('change', hide)
      hide()
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="page-cursor" aria-hidden="true" />
      <div ref={frameRef} className="page-cursor-frame" aria-hidden="true">
        {corners.map(({ name }) => <span key={name} className={`cursor-corner ${name}`} />)}
      </div>
    </>
  )
}
