/** True when the holder owns the full supply. Not an RWA index. */
export function isFullHolder(held: bigint, supply: bigint): boolean {
  const row = shareValue(1n, held, supply);
  return row.ok && held === supply && held > 0n;
}

/** True when held is zero (floor value is zero, remainder is zero). */
export function isZeroHold(wholePrice: bigint, held: bigint, supply: bigint): boolean {
  const row = shareValue(wholePrice, held, supply);
  return row.ok && held === 0n && row.value === 0n && row.remainder === 0n;
}

/** True when the floor leaves a positive remainder. Remainder is kept. */
export function hasDust(wholePrice: bigint, held: bigint, supply: bigint): boolean {
  const row = shareValue(wholePrice, held, supply);
  return row.ok && row.remainder > 0n;
}
