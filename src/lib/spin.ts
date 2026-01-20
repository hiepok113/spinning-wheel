import type { Prize } from "../data/prizes";

export function pickWeightedIndex(prizes: Prize[]) {
  const weights = prizes.map((p) => p.weight ?? 1);
  const total = weights.reduce((a, b) => a + b, 0);

  let r = Math.random() * total;
  for (let i = 0; i < prizes.length; i++) {
    r -= weights[i];
    if (r <= 0) return i;
  }
  return 0;
}

export function normalizeDeg(deg: number) {
  return ((deg % 360) + 360) % 360;
}

export function getIndexFromRotation(rotationDeg: number, segments: number) {
  const seg = 360 / segments;
  const pointerAngle = normalizeDeg(360 - rotationDeg);
  let idx = Math.floor(pointerAngle / seg);

  // phòng hờ do floating
  if (idx < 0) idx = 0;
  if (idx >= segments) idx = segments - 1;
  return idx;
}

export function buildSpinDeltaDeg(params: {
  currentRotation: number;
  targetIndex: number;
  segments: number;
  spins?: number;
  edgeChaos?: number;
}) {
  const { currentRotation, targetIndex, segments } = params;
  const spins = params.spins ?? 7;
  const edgeChaos = params.edgeChaos ?? 0.45;

  const seg = 360 / segments;

  const start = targetIndex * seg;
  const end = (targetIndex + 1) * seg;

  const eps = 0.3;
  const half = seg / 2;

  const maxOffset = Math.max(eps, half * edgeChaos);
  const offset = (Math.random() * 2 - 1) * maxOffset;

  let landingAngle = start + half + offset;

  landingAngle = Math.max(start + eps, Math.min(end - eps, landingAngle));

  const desiredRotationMod = normalizeDeg(360 - landingAngle);

  const currentMod = normalizeDeg(currentRotation);

  let delta = desiredRotationMod - currentMod;
  delta = normalizeDeg(delta);

  delta += spins * 360;

  return delta;
}
