import { describe, expect, it } from "vitest";
import { shareValue } from "./floor";
import { hasDust, isFullHolder, isZeroHold } from "./floor.hold";

describe("hold flags", () => {
  it("keeps remainder and distinguishes full from zero", () => {
    expect(shareValue(10n, 1n, 3n)).toMatchObject({ ok: true, value: 3n, remainder: 1n });
    expect(hasDust(10n, 1n, 3n)).toBe(true);
    expect(isFullHolder(3n, 3n)).toBe(true);
    expect(isFullHolder(1n, 3n)).toBe(false);
    expect(isZeroHold(10n, 0n, 3n)).toBe(true);
    expect(hasDust(10n, 0n, 3n)).toBe(false);
  });
});
