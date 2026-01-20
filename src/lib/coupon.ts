export type Coupon = {
  code: string;
  percentOff: number; // e.g. 15
};

export function formatVnd(n: number) {
  return n.toLocaleString("vi-VN") + " ₫";
}

export function calcSubtotal(items: { price: number; qty: number }[]) {
  return items.reduce((sum, it) => sum + it.price * it.qty, 0);
}

export function calcDiscount(subtotal: number, coupon?: Coupon | null) {
  if (!coupon) return 0;
  return Math.floor((subtotal * coupon.percentOff) / 100);
}

export function genCoupon(percentOff: number): Coupon {
  const code = `SQ${percentOff}-${Math.random().toString(16).slice(2, 6).toUpperCase()}`;
  return { code, percentOff };
}
