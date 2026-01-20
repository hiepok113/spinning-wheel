export type Prize = {
  id: string;
  label: string;
  discountPercent: number; // 0 => try again
  weight?: number; // optional
};

export const PRIZES: Prize[] = [
  { id: "p15", label: "You won 15% off!", discountPercent: 15, weight: 25 },
  { id: "p10", label: "You won 10% off!", discountPercent: 10, weight: 20 },
  { id: "p5", label: "You won 5% off!", discountPercent: 5, weight: 20 },
  { id: "p20", label: "You won 20% off!", discountPercent: 20, weight: 10 },
  { id: "p0", label: "Try again!", discountPercent: 0, weight: 25 },
];
