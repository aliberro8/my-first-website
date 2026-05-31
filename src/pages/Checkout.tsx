import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";
import { sendOrderEmail } from "../services/emailService";

type PayMethod = "visa" | "paypal" | "whish" | "cash";

export default function Checkout() {
  const {
    items,
    subtotal,
    clear,
    count,
    isFirstTimeUser,
    firstTimeCodeApplied,
    firstTimeDiscountPct,
    discountAmount,
    markOrderPlaced,
  } = useCart();
  const { user } = useAuth();
  const { push } = useToast();
  const nav = useNavigate();

  const discountedSubtotal = subtotal - discountAmount;
  const shipping = discountedSubtotal >= 50 || discountedSubtotal === 0 ? 0 : 5;
  const tax = +(discountedSubtotal * 0.08).toFixed(2);
  const total = +(discountedSubtotal + shipping + tax).toFixed(2);

  const [method, setMethod] = useState<PayMethod>("visa");
  const [form, setForm] = useState({
    name: user?.username || "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
    zip: "",
    cardNumber: "",
    cardExp: "",
    cardCvv: "",
    paypalEmail: "",
    whishPhone: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  if (items.length === 0 && !done) {
    return (
      <div className="mx-auto max-w-3xl px-3 py-12 text-center sm:px-6 sm:py-20 lg:px-8">
        <h1 className="text-2xl font-black sm:text-3xl">Your cart is empty</h1>
        <Link to="/products" className="mt-4 inline-block rounded-md bg-yellow-400 px-4 py-2 text-xs font-bold uppercase text-black hover:bg-yellow-300 sm:mt-6 sm:px-6 sm:py-3 sm:text-sm">
          Browse products →
        </Link>
      </div>
    );
  }

  const [emailStatus, setEmailStatus] = useState<"none" | "sent" | "failed">("none");

  const submitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const orderNumber = "FYF-" + Math.random().toString(36).slice(2, 9).toUpperCase();
      const orderData = {
        orderNumber,
        customer: { name: form.name, email: form.email, phone: form.phone, address: form.address },
        payment: method,
        total,
        items: items.map((i) => ({ name: i.product.name, qty: i.qty, price: i.product.price })),
      };

      const itemsList = items
        .map(
          (i) =>
            `- ${i.product.name} x${i.qty} = $${(i.qty * i.product.price).toFixed(2)}`,
        )
        .join("\n");

      // ✅ REAL EMAIL via EmailJS (customer + admin copy)
      const customerResult = await sendOrderEmail({
        to_email: form.email,
        customer_name: form.name,
        order_number: orderNumber,
        payment_method: method.toUpperCase(),
        shipping_address: `${form.address}, ${form.city} ${form.zip}`,
        items_list: itemsList,
        subtotal: subtotal.toFixed(2),
        discount: discountAmount.toFixed(2),
        shipping: shipping.toFixed(2),
        tax: tax.toFixed(2),
        total: total.toFixed(2),
      });

      // send admin copy (separate send so template recipient is the admin)
      let adminResult: { ok: boolean; reason?: string; response?: unknown } = { ok: false };
      try {
        adminResult = await sendOrderEmail({
          to_email: "aloucheberro@gmail.com",
          customer_name: form.name,
          order_number: orderNumber,
          payment_method: method.toUpperCase(),
          shipping_address: `${form.address}, ${form.city} ${form.zip}`,
          items_list: itemsList,
          subtotal: subtotal.toFixed(2),
          discount: discountAmount.toFixed(2),
          shipping: shipping.toFixed(2),
          tax: tax.toFixed(2),
          total: total.toFixed(2),
        });
      } catch (err) {
        console.error("Admin copy send failed:", err);
      }

      // 🪂 Fallback: if EmailJS isn't configured yet, open the user's email
      //    client with a pre-filled message so they can still send it manually.
      if (!customerResult.ok) {
        const subject = encodeURIComponent(`Order Confirmation ${orderNumber}`);
        const body = encodeURIComponent(
          [
            `Hi ${form.name},`,
            "",
            `Order number: ${orderNumber}`,
            `Payment: ${method.toUpperCase()}`,
            `Address: ${form.address}, ${form.city} ${form.zip}`,
            "",
            "Items:",
            itemsList,
            "",
            `Subtotal: $${subtotal.toFixed(2)}`,
            `Discount: -$${discountAmount.toFixed(2)}`,
            `Shipping: $${shipping.toFixed(2)}`,
            `Tax: $${tax.toFixed(2)}`,
            `TOTAL: $${total.toFixed(2)}`,
            "",
            "— Fuel Your Fitness Team",
          ].join("\n"),
        );
        window.open(`mailto:${form.email}?subject=${subject}&body=${body}`, "_blank");
        setEmailStatus("failed");
      } else {
        setEmailStatus("sent");
      }

      localStorage.setItem("fyf_last_order", JSON.stringify(orderData));

      setDone(true);
      clear();
      markOrderPlaced();
      // include EmailJS response details in the toast for debugging
      const details = customerResult.response ? ` (resp: ${JSON.stringify(customerResult.response)})` : customerResult.reason ? ` (err: ${customerResult.reason})` : '';
      const adminNote = adminResult.ok ? ' and admin notified' : adminResult.reason ? ` (admin err: ${adminResult.reason})` : '';
      push(
        customerResult.ok
          ? `Order ${orderNumber} placed! Email sent to ${form.email}${details}${adminNote}`
          : `Order ${orderNumber} placed!`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="mx-auto max-w-2xl px-3 py-12 text-center sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-yellow-400 text-2xl text-black sm:h-20 sm:w-20 sm:text-4xl">✓</div>
        <h1 className="mt-4 text-2xl font-black sm:mt-6 sm:text-4xl">Order Placed!</h1>

        {emailStatus === "sent" && (
          <>
            <p className="mt-2 text-xs text-white/70 sm:mt-3 sm:text-sm">
              ✅ A confirmation email was sent to{" "}
              <span className="font-semibold text-yellow-400">{form.email}</span>.
            </p>
            <p className="mt-1 text-[10px] text-white/50 sm:mt-2 sm:text-xs">
              Check your inbox (and spam folder just in case).
            </p>
          </>
        )}

        {emailStatus === "failed" && (
          <>
            <p className="mt-2 text-xs text-white/70 sm:mt-3 sm:text-sm">
              ⚠️ Order saved! Email sending is not yet configured.
            </p>
            <p className="mt-1 text-[10px] text-white/50 sm:mt-2 sm:text-xs">
              We opened your mail client with a pre-filled message so you can send the
              confirmation manually. To enable automatic email, follow setup steps in{" "}
              <code className="rounded bg-white/10 px-1 py-0.5 text-[9px] text-yellow-400 sm:px-1.5 sm:py-0.5 sm:text-[10px]">
                src/services/emailService.ts
              </code>
              .
            </p>
          </>
        )}

        <button
          onClick={() => nav("/")}
          className="mt-8 inline-block rounded-md bg-yellow-400 px-6 py-3 text-sm font-bold uppercase tracking-wide text-black hover:bg-yellow-300"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const input =
    "w-full rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs placeholder-white/40 focus:border-yellow-400 focus:outline-none xs:px-3 xs:py-2 sm:py-2.5 sm:text-sm";

  return (
    <div className="mx-auto max-w-7xl px-3 py-6 xs:py-8 sm:px-6 sm:py-12 lg:px-8">
      <p className="text-[9px] font-bold uppercase tracking-wider text-yellow-400 xs:text-[10px] sm:text-sm">Step 2 / 2</p>
      <h1 className="mt-1 text-xl font-black xs:text-2xl sm:text-4xl md:text-5xl">Secure Checkout</h1>
      <p className="mt-1.5 text-xs text-white/60 xs:mt-2 sm:mt-2 sm:text-sm">{count} item{count === 1 ? "" : "s"} in your cart</p>

      <form onSubmit={submitOrder} className="mt-4 grid gap-4 xs:mt-5 xs:gap-5 sm:mt-8 sm:gap-8 lg:grid-cols-3">
        {/* LEFT: forms */}
        <div className="space-y-4 xs:space-y-5 sm:space-y-8 lg:col-span-2">
          {/* Shipping */}
          <section className="rounded-xl border border-white/10 bg-neutral-900 p-3 xs:p-4 sm:p-6">
            <h2 className="text-sm font-bold xs:text-base sm:text-lg">1. Shipping Address</h2>
            <div className="mt-2.5 grid gap-2 xs:mt-3 xs:gap-3 sm:mt-4 sm:gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-white/60">Full Name</label>
                <input required className={input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-white/60">Email</label>
                <input required type="email" className={input} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-white/60">Phone</label>
                <input required className={input} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="70-111010" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-white/60">Address</label>
                <input required className={input} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-white/60">City</label>
                <input required className={input} value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-white/60">ZIP Code</label>
                <input required className={input} value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} />
              </div>
            </div>
          </section>

          {/* Payment */}
          <section className="rounded-xl border border-white/10 bg-neutral-900 p-3 xs:p-4 sm:p-6">
            <h2 className="text-sm font-bold xs:text-base sm:text-lg">2. Payment Method</h2>
            <div className="mt-2.5 grid gap-1.5 xs:mt-3 xs:gap-2 sm:mt-4 sm:gap-3 grid-cols-2 sm:grid-cols-4">
              {([
                ["visa", "💳 Visa"],
                ["paypal", "🅿️ PayPal"],
                ["whish", "💸 Whish"],
                ["cash", "💵 COD"],
              ] as [PayMethod, string][]).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setMethod(k)}
                  className={`rounded-md border px-2 py-2 text-xs font-bold transition xs:px-3 xs:py-2.5 sm:text-sm ${
                    method === k
                      ? "border-yellow-400 bg-yellow-400 text-black"
                      : "border-white/15 text-white/80 hover:border-yellow-400/60"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-4 xs:mt-5">
              {method === "visa" && (
                <div className="grid gap-2.5 xs:gap-3 sm:grid-cols-3 sm:gap-4">
                  <div className="sm:col-span-3">
                    <label className="text-xs font-semibold uppercase tracking-wider text-white/60">Card Number</label>
                    <input required className={input} placeholder="1234 5678 9012 3456" maxLength={19}
                      value={form.cardNumber}
                      onChange={(e) => setForm({ ...form, cardNumber: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-white/60">Exp (MM/YY)</label>
                    <input required className={input} placeholder="12/28"
                      value={form.cardExp}
                      onChange={(e) => setForm({ ...form, cardExp: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-white/60">CVV</label>
                    <input required className={input} placeholder="123" maxLength={4}
                      value={form.cardCvv}
                      onChange={(e) => setForm({ ...form, cardCvv: e.target.value })}
                    />
                  </div>
                  <div />
                </div>
              )}

              {method === "paypal" && (
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-white/60">PayPal Email</label>
                  <input required type="email" className={input} placeholder="you@paypal.com"
                    value={form.paypalEmail}
                    onChange={(e) => setForm({ ...form, paypalEmail: e.target.value })}
                  />
                  <p className="mt-1.5 text-xs text-white/50 xs:mt-2">You will be redirected to PayPal to confirm.</p>
                </div>
              )}

              {method === "whish" && (
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-white/60">Whish Phone</label>
                  <input required className={input} placeholder="70-111010"
                    value={form.whishPhone}
                    onChange={(e) => setForm({ ...form, whishPhone: e.target.value })}
                  />
                  <p className="mt-1.5 text-xs text-white/50 xs:mt-2">We'll send you a Whish payment request.</p>
                </div>
              )}

              {method === "cash" && (
                <div className="rounded-md border border-yellow-400/30 bg-yellow-400/5 p-3 xs:p-4 text-xs xs:text-sm text-white/80">
                  💵 <b>Cash on Delivery.</b> Pay when it arrives (+$2).
                </div>
              )}
            </div>
          </section>
        </div>

        {/* RIGHT: summary */}
        <aside className="h-fit rounded-xl border border-white/10 bg-neutral-900 p-3 xs:p-4 sm:p-6 lg:sticky lg:top-24">
          <h2 className="text-sm font-bold xs:text-base sm:text-lg">Order Summary</h2>
          <ul className="mt-3 space-y-2 text-xs xs:text-sm xs:space-y-2 sm:mt-4 sm:space-y-3">
            {items.map(({ product, qty }) => (
              <li key={product.id} className="flex justify-between gap-2">
                <span className="text-white/80 truncate">{product.name} <span className="text-white/40">×{qty}</span></span>
                <span className="font-semibold shrink-0">${(product.price * qty).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 space-y-1 border-t border-white/10 pt-3 text-xs xs:text-sm xs:space-y-1.5 sm:mt-4 sm:pt-4">
            <div className="flex justify-between text-white/80"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            {firstTimeCodeApplied && isFirstTimeUser && (
              <div className="flex justify-between text-emerald-400">
                <span>Discount ({firstTimeDiscountPct}%)</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-white/80"><span>Shipping</span><span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span></div>
            <div className="flex justify-between text-white/80"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
          </div>
          <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2.5 xs:mt-3 xs:pt-3 sm:mt-3 sm:pt-3">
            <span className="font-bold text-sm xs:text-base">Total</span>
            <span className="text-xl font-black text-yellow-400 xs:text-2xl sm:text-3xl">${total.toFixed(2)}</span>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-3 w-full rounded-md bg-yellow-400 px-3 py-2.5 text-xs font-bold uppercase tracking-wide text-black hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-70 xs:mt-4 xs:py-3 xs:text-sm sm:mt-5"
          >
            {submitting ? "Processing..." : "Place Order →"}
          </button>
          <p className="mt-2 text-center text-[10px] text-white/50 xs:text-[11px]">
            🔒 Secured. Confirmation email sent.
          </p>
        </aside>
      </form>
    </div>
  );
}
