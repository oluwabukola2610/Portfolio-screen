import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { Icon } from "@/components/icon";

const DRAG_START_DISTANCE = 6;
const UNLOCK_THRESHOLD = 0.8;

interface UnlockGesture {
  pointerId: number;
  startX: number;
  startY: number;
  maxTravel: number;
  offset: number;
  hasDragged: boolean;
}

export function UnlockControl({ onUnlock }: { onUnlock: () => void }) {
  const thumbRef = useRef<HTMLSpanElement>(null);
  const gestureRef = useRef<UnlockGesture | null>(null);
  const suppressPointerClick = useRef(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  function resetGesture() {
    gestureRef.current = null;
    setDragOffset(0);
    setIsDragging(false);
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0 || gestureRef.current) return;

    const thumb = thumbRef.current;
    if (!thumb) return;

    const maxTravel = Math.max(0, event.currentTarget.clientWidth - thumb.offsetWidth - thumb.offsetLeft * 2);

    gestureRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      maxTravel,
      offset: 0,
      hasDragged: false,
    };
    suppressPointerClick.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;

    const distanceX = event.clientX - gesture.startX;
    const distanceY = event.clientY - gesture.startY;

    if (Math.abs(distanceX) > DRAG_START_DISTANCE || Math.abs(distanceY) > DRAG_START_DISTANCE) {
      gesture.hasDragged = true;
    }

    gesture.offset = Math.min(gesture.maxTravel, Math.max(0, distanceX));
    setDragOffset(gesture.offset);
    setIsDragging(gesture.hasDragged);
  }

  function handlePointerUp(event: PointerEvent<HTMLButtonElement>) {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;

    resetGesture();
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (!gesture.hasDragged) return;

    suppressPointerClick.current = true;
    if (gesture.maxTravel > 0 && gesture.offset >= gesture.maxTravel * UNLOCK_THRESHOLD) {
      onUnlock();
    }
  }

  function handlePointerCancel(event: PointerEvent<HTMLButtonElement>) {
    if (gestureRef.current?.pointerId !== event.pointerId) return;
    suppressPointerClick.current = true;
    resetGesture();
  }

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (suppressPointerClick.current && event.detail > 0) {
      suppressPointerClick.current = false;
      return;
    }

    suppressPointerClick.current = false;
    onUnlock();
  }

  return (
    <button
      type="button"
      className="relative mt-[5.6cqw] flex min-h-[17.5cqw] w-full touch-none items-center justify-center rounded-full border border-white/15 bg-[#190e2b]/70 pl-[10cqw] text-[4.5cqw] font-medium select-none backdrop-blur-md transition-colors hover:bg-[#342044] focus-visible:outline-mint"
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onLostPointerCapture={handlePointerCancel}
      aria-label="Unlock Rhoy’s portfolio"
      aria-describedby="unlock-instructions"
    >
      <span
        ref={thumbRef}
        className={`pointer-events-none absolute left-[1.8cqw] grid size-[14cqw] place-items-center rounded-full bg-coral text-ink shadow-[0_0_0_8px_#d3c0e02b] ${isDragging ? "" : "transition-transform duration-200 ease-out"}`}
        style={{ transform: `translateX(${dragOffset}px)` }}
        aria-hidden="true"
      >
        <Icon name="arrowRight" className="size-[6.5cqw]" />
      </span>
      <span className={`pointer-events-none transition-opacity ${isDragging ? "opacity-40" : "opacity-100"}`}>Slide or tap to unlock</span>
      <span id="unlock-instructions" className="sr-only">Drag the arrow to the right, tap, or press Enter or Space to unlock.</span>
    </button>
  );
}
