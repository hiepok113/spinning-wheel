import { useMemo, useState } from "react";
import { PRODUCTS } from "../data/products";
import {
  calcDiscount,
  calcSubtotal,
  formatVnd,
  type Coupon,
} from "../lib/coupon";

type CartItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
};

export default function Cart({
  coupon,
  onRemoveCoupon,
}: {
  coupon: Coupon | null;
  onRemoveCoupon: () => void;
}) {
  const [items, setItems] = useState<CartItem[]>(
    PRODUCTS.map((p) => ({ ...p, qty: 1 })),
  );

  const subtotal = useMemo(() => calcSubtotal(items), [items]);
  const discount = useMemo(
    () => calcDiscount(subtotal, coupon),
    [subtotal, coupon],
  );
  const total = Math.max(0, subtotal - discount);

  return (
    <div className="rounded-2xl bg-white p-5 text-gray-900 shadow">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">Cart</h2>
        {coupon ? (
          <button
            className="text-sm font-semibold text-red-600 hover:underline"
            onClick={onRemoveCoupon}
          >
            Remove coupon
          </button>
        ) : null}
      </div>

      <div className="mt-4 space-y-3">
        {items.map((it) => (
          <div key={it.id} className="flex items-center justify-between gap-3">
            <div>
              <div className="font-semibold">{it.name}</div>
              <div className="text-sm text-gray-600">{formatVnd(it.price)}</div>
            </div>

            <div className="flex items-center gap-2">
              <button
                className="h-8 w-8 rounded-lg bg-gray-100 font-bold"
                onClick={() =>
                  setItems((prev) =>
                    prev.map((x) =>
                      x.id === it.id
                        ? { ...x, qty: Math.max(1, x.qty - 1) }
                        : x,
                    ),
                  )
                }
              >
                -
              </button>
              <div className="w-8 text-center font-semibold">{it.qty}</div>
              <button
                className="h-8 w-8 rounded-lg bg-gray-100 font-bold"
                onClick={() =>
                  setItems((prev) =>
                    prev.map((x) =>
                      x.id === it.id ? { ...x, qty: x.qty + 1 } : x,
                    ),
                  )
                }
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <hr className="my-4" />

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="font-semibold">{formatVnd(subtotal)}</span>
        </div>

        <div className="flex justify-between">
          <span>Discount</span>
          <span className="font-semibold text-green-700">
            -{formatVnd(discount)}
          </span>
        </div>

        {coupon ? (
          <div className="rounded-xl bg-green-50 p-3 text-green-800">
            <div className="font-semibold">Coupon applied</div>
            <div className="text-xs">
              Code: <b>{coupon.code}</b> • {coupon.percentOff}% OFF
            </div>
          </div>
        ) : (
          <div className="rounded-xl bg-gray-50 p-3 text-gray-700">
            Spin the wheel to win a coupon and apply it here.
          </div>
        )}

        <div className="flex justify-between text-base">
          <span className="font-bold">Total</span>
          <span className="font-bold">{formatVnd(total)}</span>
        </div>
      </div>
    </div>
  );
}
