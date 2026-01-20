import { useState } from "react";
import SpinWheel from "./components/SpinWheel";
import Cart from "./components/Cart";
import type { Coupon } from "./lib/coupon";

export default function App() {
  const [coupon, setCoupon] = useState<Coupon | null>(null);

  return (
    <div className="min-h-screen w-screen overflow-x-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white">
      <div className="mx-auto w-full max-w-6xl px-6 py-10">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight">
            Spinning Wheel Promo
          </h1>
          <p className="mt-2 text-sm text-white/70">
            Spin the wheel to win a discount coupon and apply it to your cart.
          </p>
        </header>

        <main className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <section className="rounded-3xl bg-white/5 p-6 shadow-2xl ring-1 ring-white/10">
            <SpinWheel
              onWonCoupon={(c) => {
                // Apply sẽ set coupon mới, Try again sẽ set null
                setCoupon(c);
              }}
            />
            <p className="mt-4 text-xs text-white/50">
              Note: Each spin produces a new coupon. Applying a coupon will
              replace the previous one (no stacking).
            </p>
          </section>

          <section className="rounded-3xl bg-white/5 p-6 shadow-2xl ring-1 ring-white/10">
            <Cart coupon={coupon} onRemoveCoupon={() => setCoupon(null)} />
          </section>
        </main>
      </div>
    </div>
  );
}
