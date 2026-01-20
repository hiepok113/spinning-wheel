# 🎡 Spinning Wheel Promo

A small front-end demo application that simulates a **lucky spinning wheel** to win discount coupons and apply them to a shopping cart.

This project is built to demonstrate UI logic, animation handling, state management, and deterministic reward calculation in React.

---

## ✨ Features

- 🎯 Lucky wheel with multiple reward segments (5%, 10%, 15%, 20%, Try Again)
- 🧭 Spin result always matches the pointer position (no random mismatch)
- 🔁 Each spin generates a **new coupon** (no stacking)
- ❌ "Try Again" resets any existing coupon
- 🛒 Shopping cart demo with:
  - Quantity control
  - Subtotal / Discount / Total calculation
- 🎉 Confetti animation on winning a coupon
- 💡 Clean UI with clear visual separation of wheel segments

---

## 🛠 Tech Stack

- **React** (with Hooks)
- **TypeScript**
- **Vite**
- **Tailwind CSS**
- **canvas-confetti**

---

## 📁 Project Structure

```txt
src/
├─ components/
│  ├─ SpinWheel.tsx
│  ├─ Cart.tsx
│  └─ PrizeModal.tsx
├─ data/
│  ├─ prizes.ts
│  └─ products.ts
├─ lib/
│  ├─ spin.ts
│  └─ coupon.ts
├─ App.tsx
└─ main.tsx
```
