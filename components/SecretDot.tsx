"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

const HOLD_MS = 800;

/**
 * Der gelbe Punkt im Logo. Kurz tippen = normaler Link zur Startseite,
 * lange drücken (0,8 s) = privater Bereich (/privat).
 */
export function SecretDot() {
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fired = useRef(false);
  const [holding, setHolding] = useState(false);

  const start = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    // Verhindert, dass der Browser bei gedrückter Maus den Link "zieht" und das Halten abbricht
    if (e.pointerType === "mouse") e.preventDefault();
    // Kleine Wackler mit Maus oder Finger brechen das Halten nicht ab
    e.currentTarget.setPointerCapture(e.pointerId);
    fired.current = false;
    setHolding(true);
    timer.current = setTimeout(() => {
      fired.current = true;
      setHolding(false);
      navigator.vibrate?.(15);
      router.push("/privat");
    }, HOLD_MS);
  };

  const stop = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setHolding(false);
  };

  return (
    <span
      onPointerDown={start}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      onClickCapture={(e) => {
        // Nach langem Drücken nicht zusätzlich zur Startseite springen
        if (fired.current) {
          e.preventDefault();
          e.stopPropagation();
          fired.current = false;
        }
      }}
      className="-mx-2 -my-3 inline-block select-none px-2 py-3 text-[var(--dot)] [-webkit-touch-callout:none]"
    >
      <span
        className="inline-block origin-bottom-left transition-transform ease-out"
        style={{
          transform: holding ? "scale(1.8)" : "scale(1)",
          transitionDuration: holding ? `${HOLD_MS}ms` : "200ms",
        }}
      >
        .
      </span>
    </span>
  );
}
