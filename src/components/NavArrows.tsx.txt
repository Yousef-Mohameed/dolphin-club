import { useEffect, useRef } from 'react'
import { LuChevronLeft as Left, LuChevronRight as Right } from 'react-icons/lu'

// Prev/next controls for a full-screen viewer: arrows on both sides, keyboard arrows,
// swipe on touch, Esc to close. Left/right are physical, and in Arabic (RTL) the left
// arrow goes to the next item, because the grid starts on the right.
export function useViewerNav(count: number, index: number, ar: boolean, go: (i: number) => void, close: () => void, active = true) {
  const touch = useRef<number | null>(null)
  const leftStep = ar ? 1 : -1
  const move = (step: number) => go((index + step + count) % count)

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') move(leftStep)
      else if (e.key === 'ArrowRight') move(-leftStep)
      else if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return {
    left: () => move(leftStep),
    right: () => move(-leftStep),
    touchProps: {
      onTouchStart: (e: React.TouchEvent) => {
        touch.current = e.touches[0].clientX
      },
      onTouchEnd: (e: React.TouchEvent) => {
        if (touch.current == null) return
        const dx = e.changedTouches[0].clientX - touch.current
        touch.current = null
        // swipe left shows the item on the right, swipe right shows the one on the left
        if (Math.abs(dx) > 50) move(dx < 0 ? -leftStep : leftStep)
      },
    },
  }
}

export default function NavArrows({ onLeft, onRight, ar }: { onLeft: () => void; onRight: () => void; ar: boolean }) {
  const cls =
    'absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-neon/50 bg-navy-1/80 text-neon shadow-[0_0_20px_rgba(31,224,255,0.3)] backdrop-blur transition hover:bg-neon hover:text-navy-1 md:size-12'
  return (
    <>
      <button onClick={(e) => { e.stopPropagation(); onLeft() }} aria-label={ar ? 'التالي' : 'Previous'} className={`${cls} left-2 md:left-6`}>
        <Left size={24} />
      </button>
      <button onClick={(e) => { e.stopPropagation(); onRight() }} aria-label={ar ? 'السابق' : 'Next'} className={`${cls} right-2 md:right-6`}>
        <Right size={24} />
      </button>
    </>
  )
}
