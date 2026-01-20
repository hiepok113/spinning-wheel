import { useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { PRIZES, type Prize } from "../data/prizes";
import { genCoupon, type Coupon } from "../lib/coupon";
import PrizeModal from "./PrizeModal";
import {
  buildSpinDeltaDeg,
  getIndexFromRotation,
  pickWeightedIndex,
} from "../lib/spin";

export default function SpinWheel({
  onWonCoupon,
}: {
  onWonCoupon: (coupon: Coupon | null) => void;
}) {
  const segments = PRIZES.length;
  const segmentDeg = 360 / segments;

  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [wonPrize, setWonPrize] = useState<Prize | null>(null);

  const rotationRef = useRef(0);
  const colors = useMemo(
    () => [
      "#ef4444", // red
      "#06b6d4", // cyan
      "#22c55e", // green
      "#f59e0b", // amber
      "#a855f7", // purple
      "#0ea5e9", // sky
      "#14b8a6", // teal
      "#e11d48", // rose
    ],
    [],
  );

  const wheelBg = useMemo(() => {
    const stops = PRIZES.map((_, i) => {
      const from = i * segmentDeg;
      const to = (i + 1) * segmentDeg;
      const c = colors[i % colors.length];
      return `${c} ${from}deg ${to}deg`;
    });

    return `conic-gradient(${stops.join(", ")})`;
  }, [segmentDeg, colors]);

  const spin = () => {
    if (isSpinning) return;

    setWonPrize(null);
    setIsSpinning(true);

    const pickedIndex = pickWeightedIndex(PRIZES);

    const delta = buildSpinDeltaDeg({
      currentRotation: rotationRef.current,
      targetIndex: pickedIndex,
      segments,
      spins: 7,
      edgeChaos: 0.48,
    });

    setRotation((prev) => {
      const next = prev + delta;
      rotationRef.current = next;
      return next;
    });

    window.setTimeout(() => {
      setIsSpinning(false);

      const finalIndex = getIndexFromRotation(rotationRef.current, segments);
      const prize = PRIZES[finalIndex];

      setWonPrize(prize);

      if (prize.discountPercent > 0) {
        confetti({ particleCount: 120, spread: 70, origin: { y: 0.65 } });
      } else {
        onWonCoupon(null);
      }
    }, 4200);
  };

  const canApply = (wonPrize?.discountPercent ?? 0) > 0;

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative">
        {/* pointer */}
        <div className="absolute left-1/2 top-[-18px] z-50 -translate-x-1/2">
          <div className="h-0 w-0 border-l-[14px] border-r-[14px] border-t-[22px] border-l-transparent border-r-transparent border-t-red-500 drop-shadow" />
        </div>

        {/* frame */}
        <div className="rounded-[28px] bg-white/5 p-5 shadow-2xl ring-1 ring-white/15">
          <div
            className="relative h-[360px] w-[360px] overflow-hidden rounded-full ring-4 ring-white/15 shadow-[inset_0_0_0_2px_rgba(255,255,255,0.15)]"
            style={{
              background: wheelBg,
              transform: `rotate(${rotation}deg)`,
              transition: isSpinning
                ? "transform 4.2s cubic-bezier(0.16, 1, 0.3, 1)"
                : "none",
            }}
          >
            {/* overlay for readability */}
            <div className="pointer-events-none absolute inset-0 bg-black/10" />

            {/* dividers (đúng hệ conic: 0deg ở 12h) */}
            {PRIZES.map((_, i) => (
              <div
                key={`divider-${i}`}
                className="absolute left-1/2 top-1/2 h-[220px] w-[2px] bg-white/55"
                style={{
                  transform: `translate(-50%, -100%) rotate(${i * segmentDeg}deg)`,
                  transformOrigin: "bottom center",
                }}
              />
            ))}

            {/* labels đặt theo hệ conic: đi từ tâm lên trên */}
            {PRIZES.map((p, i) => {
              const angle = i * segmentDeg + segmentDeg / 2;
              const R = 120;

              return (
                <div
                  key={p.id}
                  className="absolute left-1/2 top-1/2 z-40"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${R}px) rotate(90deg)`,
                  }}
                >
                  <div className="min-w-[92px] rounded-md bg-black/40 px-2 py-1 text-center text-[12px] font-extrabold tracking-wide text-white shadow">
                    {p.discountPercent > 0
                      ? `${p.discountPercent}% OFF`
                      : "TRY AGAIN"}
                  </div>
                </div>
              );
            })}

            {/* center cap */}
            <div className="absolute left-1/2 top-1/2 z-50 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-base font-black text-gray-900 shadow-lg ring-2 ring-black/10">
              SQ
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={spin}
        disabled={isSpinning}
        className="rounded-2xl bg-yellow-400 px-7 py-3 font-semibold text-black shadow hover:brightness-95 disabled:opacity-50"
      >
        {isSpinning ? "Spinning..." : "Spin the Wheel"}
      </button>

      <PrizeModal
        open={!!wonPrize}
        title={
          canApply ? `You won ${wonPrize?.discountPercent}% off!` : "Try again!"
        }
        subtitle={
          canApply ? "Apply your coupon to cart." : "No coupon this time."
        }
        percentOff={wonPrize?.discountPercent ?? 0}
        onClose={() => setWonPrize(null)}
        onApply={() => {
          if (!wonPrize || wonPrize.discountPercent <= 0) return;

          // Apply => replace coupon (không cộng dồn)
          onWonCoupon(genCoupon(wonPrize.discountPercent));
          setWonPrize(null);
        }}
      />
    </div>
  );
}
