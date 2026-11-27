import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type ChangeEvent, type InputHTMLAttributes, type ReactNode } from "react";
import {
  ArrowLeft, Check, CheckCircle2, CreditCard, Loader2, Lock, MapPin, Package, Receipt, ShieldCheck,
  Smartphone, Sparkles, Truck, Zap,
} from "lucide-react";
import { useShop } from "@/lib/shop-context";
import { img, type Product } from "@/lib/stores";
import {
  cardBrand, DELIVERY, expiryValid, formatPrice, luhnValid, mpesaPhoneValid, orderTotals, type DeliveryId,
} from "@/lib/checkout";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Secure checkout" },
      { name: "description", content: "Complete your order with card or M-Pesa." },
      { property: "og:title", content: "Secure checkout" },
      { property: "og:description", content: "Complete your order with card or M-Pesa." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

type Details = { name: string; email: string; phone: string; address: string; city: string; postal: string; country: string };
const EMPTY: Details = { name: "", email: "", phone: "", address: "", city: "", postal: "", country: "Kenya" };
const TEST: Details = { name: "Amani Wanjiru", email: "amani.wanjiru@gmail.com", phone: "0712 345 678", address: "14 Westlands Avenue, Apt 5B", city: "Nairobi", postal: "00100", country: "Kenya" };

type Order = {
  number: string;
  placed: Date;
  eta: Date;
  items: { name: string; qty: number; price: number; image: string; options: string }[];
  totals: ReturnType<typeof orderTotals>;
  delivery: DeliveryId;
  payment: string;
  details: Details;
  storeName: string;
};

const STEPS = ["Details", "Delivery", "Payment", "Confirmation"];

function Checkout() {
  const shop = useShop();
  const { items, subtotal, store, currency } = shop;
  const [step, setStep] = useState(0);
  const [details, setDetails] = useState<Details>(EMPTY);
  const [delivery, setDelivery] = useState<DeliveryId>("standard");
  const [order, setOrder] = useState<Order | null>(null);
  const totals = orderTotals(subtotal, delivery, store.freeShippingOver);
  const fmt = (n: number) => formatPrice(n, currency);

  useEffect(() => window.scrollTo({ top: 0, behavior: "smooth" }), [step]);

  const placeOrder = (payment: string) => {
    const placed = new Date();
    const eta = new Date(placed.getTime() + DELIVERY[delivery].days * 864e5);
    setOrder({
      number: `${store.short.slice(0, 3).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`,
      placed,
      eta,
      items: items.map((i) => ({ name: i.product.name, qty: i.qty, price: i.product.price, image: i.product.images[0] ?? "", options: Object.values(i.options).join(" · ") })),
      totals,
      delivery,
      payment,
      details,
      storeName: store.name,
    });
    shop.clear();
    setStep(3);
  };

  if (order) return <Confirmation order={order} />;

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-32 text-center">
        <Package className="h-10 w-10 text-muted-foreground" />
        <h1 className="text-2xl font-semibold">Your bag is empty</h1>
        <Link to="/" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">Continue shopping</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Continue shopping
      </Link>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Checkout</h1>
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"><Lock className="h-3.5 w-3.5" /> Secure SSL encrypted</span>
      </div>
      <Stepper step={step} />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          {step === 0 && (
            <DetailsStep details={details} setDetails={setDetails} onNext={() => setStep(1)} />
          )}
          {step === 1 && (
            <Section title="Delivery method" icon={<Truck className="h-5 w-5" />}>
              <div className="grid gap-3">
                {(Object.keys(DELIVERY) as DeliveryId[]).map((id) => {
                  const d = DELIVERY[id];
                  const cost = orderTotals(subtotal, id, store.freeShippingOver).shipping;
                  return (
                    <button
                      key={id}
                      onClick={() => setDelivery(id)}
                      aria-pressed={delivery === id}
                      className={cn("flex items-center gap-4 rounded-2xl border p-5 text-left transition", delivery === id ? "border-foreground bg-card" : "border-border hover:border-foreground/30")}
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-secondary">
                        {id === "express" ? <Zap className="h-5 w-5" /> : <Truck className="h-5 w-5" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{d.name}</span>
                        <span className="block text-sm text-muted-foreground">{d.detail}</span>
                      </span>
                      <span className="text-sm font-semibold">{cost === 0 ? "Free" : fmt(cost)}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 flex items-start gap-3 rounded-2xl bg-card p-4 text-sm">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span><span className="font-medium">{details.name}</span><br /><span className="text-muted-foreground">{details.address}, {details.city} {details.postal}, {details.country}</span></span>
                <button onClick={() => setStep(0)} className="ml-auto text-xs underline underline-offset-4">Edit</button>
              </div>
              <NavButtons onBack={() => setStep(0)} onNext={() => setStep(2)} next="Continue to payment" />
            </Section>
          )}
          {step === 2 && (
            <PaymentStep total={fmt(totals.total)} defaultPhone={details.phone} onBack={() => setStep(1)} onPaid={placeOrder} />
          )}
        </div>
        <Summary items={items} totals={totals} fmt={fmt} />
      </div>
    </div>
  );
}

function Stepper({ step }: { step: number }) {
  return (
    <ol className="mt-8 grid grid-cols-4 gap-2">
      {STEPS.map((s, i) => (
        <li key={s} className="flex flex-col gap-2">
          <span className={cn("h-1 rounded-full transition", i <= step ? "bg-primary" : "bg-border")} />
          <span className={cn("flex items-center gap-1.5 text-xs font-medium", i <= step ? "text-foreground" : "text-muted-foreground")}>
            {i < step ? <Check className="h-3.5 w-3.5" /> : <span className="tabular-nums">{i + 1}.</span>} {s}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Section({ title, icon, children, action }: { title: string; icon: ReactNode; children: ReactNode; action?: ReactNode }) {
  return (
    <section className="animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="mb-6 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-semibold">{icon} {title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Field({ label, error, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string | undefined }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</span>
      <input
        {...props}
        className={cn("h-12 w-full rounded-xl border bg-background px-4 text-sm outline-hidden transition focus:border-foreground/40", error ? "border-destructive" : "border-border")}
      />
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

function NavButtons({ onBack, onNext, next, disabled }: { onBack?: () => void; onNext: () => void; next: string; disabled?: boolean }) {
  return (
    <div className="mt-8 flex items-center justify-between gap-3">
      {onBack ? <button onClick={onBack} className="text-sm text-muted-foreground hover:text-foreground">Back</button> : <span />}
      <button onClick={onNext} disabled={disabled} className="h-12 rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50">
        {next}
      </button>
    </div>
  );
}

function DetailsStep({ details, setDetails, onNext }: { details: Details; setDetails: (d: Details) => void; onNext: () => void }) {
  const [tried, setTried] = useState(false);
  const errs: Partial<Record<keyof Details, string>> = {};
  if (!details.name.trim()) errs.name = "Required";
  if (!/^\S+@\S+\.\S+$/.test(details.email)) errs.email = "Enter a valid email";
  if (details.phone.replace(/\D/g, "").length < 9) errs.phone = "Enter a valid phone";
  if (!details.address.trim()) errs.address = "Required";
  if (!details.city.trim()) errs.city = "Required";
  const e = (k: keyof Details) => (tried ? errs[k] : undefined);
  const bind = (k: keyof Details) => ({ value: details[k], onChange: (ev: ChangeEvent<HTMLInputElement>) => setDetails({ ...details, [k]: ev.target.value }) });
  return (
    <Section
      title="Contact & shipping"
      icon={<MapPin className="h-5 w-5" />}
      action={
        <button onClick={() => setDetails(TEST)} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:bg-secondary">
          <Sparkles className="h-3.5 w-3.5" /> Autofill
        </button>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" autoComplete="name" className="sm:col-span-2" error={e("name")} {...bind("name")} />
        <Field label="Email" type="email" autoComplete="email" error={e("email")} {...bind("email")} />
        <Field label="Phone" type="tel" autoComplete="tel" error={e("phone")} {...bind("phone")} />
        <Field label="Street address" autoComplete="street-address" className="sm:col-span-2" error={e("address")} {...bind("address")} />
        <Field label="City" autoComplete="address-level2" error={e("city")} {...bind("city")} />
        <Field label="Postal code" autoComplete="postal-code" {...bind("postal")} />
        <Field label="Country" autoComplete="country-name" className="sm:col-span-2" {...bind("country")} />
      </div>
      <NavButtons
        next="Continue to delivery"
        onNext={() => {
          setTried(true);
          if (Object.keys(errs).length === 0) onNext();
        }}
      />
    </Section>
  );
}

function PaymentStep({ total, defaultPhone, onBack, onPaid }: { total: string; defaultPhone: string; onBack: () => void; onPaid: (method: string) => void }) {
  const [method, setMethod] = useState<"card" | "mpesa">("card");
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvc: "" });
  const [phone, setPhone] = useState(defaultPhone);
  const [processing, setProcessing] = useState(false);
  const [stkOpen, setStkOpen] = useState(false);

  const brand = cardBrand(card.number);
  const digits = card.number.replace(/\D/g, "");
  const v = {
    number: digits.length >= 13 ? luhnValid(card.number) : null,
    expiry: card.expiry.length === 5 ? expiryValid(card.expiry) : null,
    cvc: card.cvc.length >= 3 ? /^\d{3,4}$/.test(card.cvc) : null,
  };
  const cardOk = v.number === true && v.expiry === true && v.cvc === true && card.name.trim().length > 1;
  const phoneOk = mpesaPhoneValid(phone);

  const formatNumber = (s: string) => s.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = (s: string) => {
    const d = s.replace(/\D/g, "").slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  };

  const payCard = () => {
    setProcessing(true);
    setTimeout(() => onPaid(`${brand || "Card"} •••• ${digits.slice(-4)}`), 2200);
  };

  return (
    <Section title="Payment" icon={<CreditCard className="h-5 w-5" />}>
      <div className="grid grid-cols-2 gap-3">
        {([
          ["card", "Credit / Debit Card", <CreditCard key="c" className="h-5 w-5" />],
          ["mpesa", "M-Pesa", <Smartphone key="m" className="h-5 w-5" />],
        ] as const).map(([id, label, icon]) => (
          <button
            key={id}
            onClick={() => setMethod(id)}
            aria-pressed={method === id}
            className={cn("flex items-center gap-3 rounded-2xl border p-4 text-left text-sm font-medium transition", method === id ? "border-foreground bg-card" : "border-border hover:border-foreground/30")}
          >
            {icon} {label}
            {method === id && <CheckCircle2 className="ml-auto h-4 w-4" />}
          </button>
        ))}
      </div>

      {method === "card" ? (
        <div className="mt-6 grid gap-4 rounded-2xl border border-border p-5 sm:grid-cols-2">
          <div className="sm:col-span-2 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Visa, Mastercard and Amex accepted</span>
            <button onClick={() => setCard({ number: "4242 4242 4242 4242", name: "Amani Wanjiru", expiry: "12/29", cvc: "123" })} className="text-xs underline underline-offset-4">Use saved card</button>
          </div>
          <div className="relative sm:col-span-2">
            <Field label="Card number" inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" value={card.number} onChange={(e) => setCard({ ...card, number: formatNumber(e.target.value) })} error={v.number === false ? "Card number is invalid" : undefined} />
            <span className="absolute right-4 top-[38px] flex items-center gap-1.5 text-xs font-semibold">
              {brand}
              {v.number && <CheckCircle2 className="h-4 w-4 text-success" />}
            </span>
          </div>
          <Field label="Name on card" autoComplete="cc-name" className="sm:col-span-2" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} />
          <Field label="Expiry (MM/YY)" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })} error={v.expiry === false ? "Card is expired or invalid" : undefined} />
          <Field label="CVC" inputMode="numeric" autoComplete="cc-csc" placeholder="123" value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, "").slice(0, 4) })} error={v.cvc === false ? "Invalid CVC" : undefined} />
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-border p-5">
          <p className="mb-4 text-sm text-muted-foreground">You'll receive a prompt on your phone to enter your M-Pesa PIN.</p>
          <Field label="M-Pesa phone number" type="tel" inputMode="tel" placeholder="07XX XXX XXX" value={phone} onChange={(e) => setPhone(e.target.value)} error={phone && !phoneOk ? "Enter a valid Safaricom number" : undefined} />
        </div>
      )}

      <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground"><ShieldCheck className="h-4 w-4" /> Payments are encrypted and processed securely.</p>

      <div className="mt-8 flex items-center justify-between gap-3">
        <button onClick={onBack} className="text-sm text-muted-foreground hover:text-foreground">Back</button>
        <button
          onClick={() => (method === "card" ? payCard() : setStkOpen(true))}
          disabled={processing || (method === "card" ? !cardOk : !phoneOk)}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
        >
          {processing ? <><Loader2 className="h-4 w-4 animate-spin" /> Authorising…</> : <><Lock className="h-4 w-4" /> Complete order · {total}</>}
        </button>
      </div>

      <MpesaDialog open={stkOpen} onOpenChange={setStkOpen} phone={phone} total={total} onSuccess={() => onPaid(`M-Pesa ${phone.replace(/\s/g, "").slice(-4).padStart(10, "•")}`)} />
    </Section>
  );
}

function MpesaDialog({ open, onOpenChange, phone, total, onSuccess }: { open: boolean; onOpenChange: (o: boolean) => void; phone: string; total: string; onSuccess: () => void }) {
  const [phase, setPhase] = useState<"sending" | "pin" | "processing" | "done" | "expired">("sending");
  const [seconds, setSeconds] = useState(60);
  const [pin, setPin] = useState("");

  useEffect(() => {
    if (!open) return;
    setPhase("sending");
    setPin("");
    setSeconds(60);
    const t = setTimeout(() => setPhase("pin"), 1600);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (phase !== "pin") return;
    if (seconds <= 0) {
      setPhase("expired");
      return;
    }
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, seconds]);

  const submit = () => {
    setPhase("processing");
    setTimeout(() => setPhase("done"), 2000);
    setTimeout(() => {
      onOpenChange(false);
      onSuccess();
    }, 3200);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => phase !== "processing" && phase !== "done" && onOpenChange(o)}>
      <DialogContent className="max-w-sm rounded-3xl">
        <DialogTitle className="flex items-center gap-2"><Smartphone className="h-5 w-5" /> M-Pesa payment</DialogTitle>
        <DialogDescription>Request sent to {phone}</DialogDescription>
        {phase === "sending" && (
          <div className="flex flex-col items-center gap-3 py-8 text-sm text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin text-foreground" /> Sending payment request…
          </div>
        )}
        {phase === "pin" && (
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="font-semibold text-success">M-PESA</span>
              <span className="tabular-nums">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</span>
            </div>
            <p className="mt-3 text-sm">Do you want to pay <strong>{total}</strong> to <strong>Lipa na M-Pesa</strong>?</p>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-xs text-muted-foreground">Enter M-PESA PIN</span>
              <input
                autoFocus
                type="password"
                inputMode="numeric"
                aria-label="M-Pesa PIN"
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
                className="h-12 w-full rounded-xl border border-border bg-background text-center text-2xl tracking-[0.6em] outline-hidden"
              />
            </label>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button onClick={() => onOpenChange(false)} className="h-11 rounded-full border border-border text-sm">Cancel</button>
              <button onClick={submit} disabled={pin.length !== 4} className="h-11 rounded-full bg-success text-sm font-medium text-primary-foreground disabled:opacity-50">Send</button>
            </div>
          </div>
        )}
        {phase === "processing" && (
          <div className="flex flex-col items-center gap-3 py-8 text-sm text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin text-success" /> Confirming payment…
          </div>
        )}
        {phase === "done" && (
          <div className="flex flex-col items-center gap-3 py-8 text-sm">
            <CheckCircle2 className="h-10 w-10 text-success" /> Payment received
          </div>
        )}
        {phase === "expired" && (
          <div className="flex flex-col items-center gap-3 py-6 text-center text-sm">
            <p>The request timed out.</p>
            <button onClick={() => { setSeconds(60); setPhase("pin"); }} className="h-11 rounded-full bg-primary px-6 text-sm text-primary-foreground">Resend request</button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Summary({ items, totals, fmt }: { items: { key: string; qty: number; product: Product; options: Record<string, string> }[]; totals: ReturnType<typeof orderTotals>; fmt: (n: number) => string }) {
  return (
    <aside className="h-fit rounded-3xl bg-card p-6 lg:sticky lg:top-32">
      <h2 className="font-semibold">Order summary</h2>
      <ul className="mt-4 space-y-4">
        {items.map((i) => (
          <li key={i.key} className="flex gap-3">
            <div className="relative shrink-0">
              <img src={img(i.product.images[0] ?? "", 160)} alt="" className="h-16 w-14 rounded-lg object-cover" />
              <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-primary text-[10px] text-primary-foreground">{i.qty}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{i.product.name}</p>
              <p className="truncate text-xs text-muted-foreground">{Object.values(i.options).join(" · ")}</p>
            </div>
            <span className="text-sm">{fmt(i.product.price * i.qty)}</span>
          </li>
        ))}
      </ul>
      <Totals totals={totals} fmt={fmt} />
    </aside>
  );
}

function Totals({ totals, fmt }: { totals: ReturnType<typeof orderTotals>; fmt: (n: number) => string }) {
  return (
    <dl className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
      <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{fmt(totals.subtotal)}</dd></div>
      <div className="flex justify-between"><dt className="text-muted-foreground">Delivery</dt><dd>{totals.shipping === 0 ? "Free" : fmt(totals.shipping)}</dd></div>
      <div className="flex justify-between"><dt className="text-muted-foreground">VAT (16%)</dt><dd>{fmt(totals.tax)}</dd></div>
      <div className="flex justify-between border-t border-border pt-3 text-base font-semibold"><dt>Total</dt><dd>{fmt(totals.total)}</dd></div>
    </dl>
  );
}

function Confirmation({ order }: { order: Order }) {
  const { currency } = useShop();
  const fmt = (n: number) => formatPrice(n, currency);
  const d = (x: Date) => x.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const t = (x: Date) => x.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const timeline = [
    { label: "Order placed", sub: t(order.placed), done: true },
    { label: "Payment confirmed", sub: order.payment, done: true },
    { label: "Packed & ready", sub: "In progress", done: false, current: true },
    { label: "Out for delivery", sub: DELIVERY[order.delivery].name, done: false },
    { label: "Delivered", sub: d(order.eta), done: false },
  ];
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 animate-in fade-in duration-500">
      <div className="text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-success/10"><CheckCircle2 className="h-9 w-9 text-success" /></span>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight">Thank you, {order.details.name.split(" ")[0]}!</h1>
        <p className="mt-2 text-muted-foreground">Your order is confirmed. A receipt has been sent to {order.details.email}.</p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm">Order <strong data-testid="order-number">#{order.number}</strong></p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-[1fr_1.1fr]">
        <section className="rounded-3xl border border-border p-6">
          <h2 className="flex items-center gap-2 font-semibold"><Truck className="h-5 w-5" /> Tracking</h2>
          <p className="mt-1 text-sm text-muted-foreground">Estimated delivery <strong className="text-foreground">{order.delivery === "express" ? `Today, by 9pm` : d(order.eta)}</strong></p>
          <ol className="mt-6">
            {timeline.map((s, i) => (
              <li key={s.label} className="relative flex gap-4 pb-6 last:pb-0">
                {i < timeline.length - 1 && <span className={cn("absolute left-[11px] top-6 h-full w-px", s.done ? "bg-success" : "bg-border")} />}
                <span className={cn("relative grid h-6 w-6 shrink-0 place-items-center rounded-full border-2", s.done ? "border-success bg-success text-primary-foreground" : s.current ? "border-foreground bg-background" : "border-border bg-background")}>
                  {s.done ? <Check className="h-3 w-3" /> : s.current ? <span className="h-2 w-2 animate-pulse rounded-full bg-foreground" /> : null}
                </span>
                <div>
                  <p className={cn("text-sm font-medium", !s.done && !s.current && "text-muted-foreground")}>{s.label}</p>
                  <p className="text-xs text-muted-foreground">{s.sub}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-3xl bg-card p-6">
          <h2 className="flex items-center gap-2 font-semibold"><Receipt className="h-5 w-5" /> Receipt</h2>
          <p className="mt-1 text-xs text-muted-foreground">{order.storeName} · {order.placed.toLocaleDateString("en-GB")} {t(order.placed)}</p>
          <ul className="mt-5 space-y-3">
            {order.items.map((i) => (
              <li key={i.name + i.options} className="flex items-center gap-3">
                <img src={img(i.image, 120)} alt="" className="h-12 w-12 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{i.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{i.options} · Qty {i.qty}</p>
                </div>
                <span className="text-sm">{fmt(i.price * i.qty)}</span>
              </li>
            ))}
          </ul>
          <Totals totals={order.totals} fmt={fmt} />
          <div className="mt-6 grid gap-4 border-t border-border pt-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted-foreground">Ship to</p>
              <p className="mt-1">{order.details.name}<br />{order.details.address}<br />{order.details.city} {order.details.postal}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Payment</p>
              <p className="mt-1">{order.payment}</p>
            </div>
          </div>
        </section>
      </div>
      <div className="mt-10 text-center">
        <Link to="/" className="inline-flex h-12 items-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground">Continue shopping</Link>
      </div>
    </div>
  );
}
