import { describe, expect, it } from "vitest";
import { expiryValid, luhnValid, mpesaPhoneValid, orderTotals, shippingCost } from "@/lib/checkout";

describe("checkout rules", () => {
  it("gives free standard shipping at or above the store threshold", () => {
    expect(shippingCost(150, "standard", 150)).toBe(0);
    expect(shippingCost(149, "standard", 150)).toBe(8);
  });
  it("always charges for express same-day", () => {
    expect(shippingCost(500, "express", 150)).toBe(18);
  });
  it("adds 16% tax to the total", () => {
    expect(orderTotals(100, "express", 150).total).toBe(134);
  });
  it("validates card numbers with Luhn", () => {
    expect(luhnValid("4242 4242 4242 4242")).toBe(true);
    expect(luhnValid("4242 4242 4242 4241")).toBe(false);
  });
  it("rejects expired cards", () => {
    expect(expiryValid("12/30", new Date(2026, 10, 1))).toBe(true);
    expect(expiryValid("01/25", new Date(2026, 10, 1))).toBe(false);
  });
  it("accepts Kenyan M-Pesa numbers", () => {
    expect(mpesaPhoneValid("0712 345 678")).toBe(true);
    expect(mpesaPhoneValid("+254712345678")).toBe(true);
    expect(mpesaPhoneValid("12345")).toBe(false);
  });
});
