export type Currency = "USD" | "KES" | "EUR";
export const CURRENCIES: Record<Currency, { rate: number; locale: string }> = {
  USD: { rate: 1, locale: "en-US" },
  KES: { rate: 129, locale: "en-KE" },
  EUR: { rate: 0.92, locale: "de-DE" },
};
export function formatPrice(usd: number, currency: Currency) {
  const c = CURRENCIES[currency];
  return new Intl.NumberFormat(c.locale, {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "KES" ? 0 : 2,
  }).format(usd * c.rate);
}

export type DeliveryId = "standard" | "express";
export const DELIVERY: Record<DeliveryId, { name: string; detail: string; price: number; days: number }> = {
  standard: { name: "Standard Courier", detail: "2–4 business days", price: 8, days: 3 },
  express: { name: "Express Same-Day", detail: "Order before 2pm, delivered tonight", price: 18, days: 0 },
};

export function shippingCost(subtotal: number, delivery: DeliveryId, freeOver: number) {
  if (delivery === "standard" && subtotal >= freeOver) return 0;
  return DELIVERY[delivery].price;
}

export const TAX_RATE = 0.16;
export function orderTotals(subtotal: number, delivery: DeliveryId, freeOver: number) {
  const shipping = shippingCost(subtotal, delivery, freeOver);
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  return { subtotal, shipping, tax, total: subtotal + shipping + tax };
}

export function luhnValid(num: string) {
  const d = num.replace(/\D/g, "");
  if (d.length < 13 || d.length > 19) return false;
  let sum = 0;
  for (let i = 0; i < d.length; i++) {
    let n = Number(d[d.length - 1 - i]);
    if (i % 2 === 1) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
  }
  return sum % 10 === 0;
}
export function cardBrand(num: string) {
  const d = num.replace(/\D/g, "");
  if (/^4/.test(d)) return "Visa";
  if (/^(5[1-5]|2[2-7])/.test(d)) return "Mastercard";
  if (/^3[47]/.test(d)) return "Amex";
  return "";
}
export function expiryValid(v: string, now = new Date()) {
  const m = /^(\d{2})\s*\/\s*(\d{2})$/.exec(v);
  if (!m) return false;
  const month = Number(m[1]);
  const year = 2000 + Number(m[2]);
  if (month < 1 || month > 12) return false;
  return new Date(year, month, 1) > now;
}
export function mpesaPhoneValid(v: string) {
  return /^(?:\+?254|0)?(7|1)\d{8}$/.test(v.replace(/\s/g, ""));
}
