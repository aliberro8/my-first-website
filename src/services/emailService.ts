import emailjs from "@emailjs/browser";

// EmailJS configuration for order and newsletter templates

export const EMAILJS_CONFIG = {
  PUBLIC_KEY: "3Cvmh0LJKxx08eo7B",
  SERVICE_ID: "service_ajqf8zm",
  TEMPLATE_ORDER: "template_k18vin8",
  TEMPLATE_NEWSLETTER: "YOUR_NEWSLETTER_TEMPLATE_ID_HERE",
};

// Check if EmailJS email templates are configured correctly
export const isOrderEmailConfigured = (): boolean => {
  return (
    !EMAILJS_CONFIG.PUBLIC_KEY.includes("YOUR_") &&
    !EMAILJS_CONFIG.SERVICE_ID.includes("YOUR_") &&
    !EMAILJS_CONFIG.TEMPLATE_ORDER.includes("YOUR_")
  );
};

export const isNewsletterEmailConfigured = (): boolean => {
  return (
    !EMAILJS_CONFIG.PUBLIC_KEY.includes("YOUR_") &&
    !EMAILJS_CONFIG.SERVICE_ID.includes("YOUR_") &&
    !EMAILJS_CONFIG.TEMPLATE_NEWSLETTER.includes("YOUR_")
  );
};

// ---------- ORDER CONFIRMATION EMAIL ----------
export type OrderEmailParams = {
  to_email: string;
  customer_name: string;
  order_number: string;
  payment_method: string;
  shipping_address: string;
  items_list: string;
  subtotal: string;
  discount: string;
  shipping: string;
  tax: string;
  total: string;
};

export async function sendOrderEmail(params: OrderEmailParams): Promise<{ ok: boolean; reason?: string; response?: unknown }> {
  if (!isOrderEmailConfigured()) {
    return { ok: false, reason: "EmailJS order email not configured. See src/services/emailService.ts for setup." };
  }
  try {
    const res = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ORDER,
      params as unknown as Record<string, unknown>,
      EMAILJS_CONFIG.PUBLIC_KEY,
    );
    console.log("EmailJS order send result:", res);
    return { ok: true, response: res };
  } catch (err) {
    console.error("EmailJS order send failed:", err);
    return { ok: false, reason: String(err) };
  }
}

// ---------- NEWSLETTER WELCOME EMAIL ----------
export async function sendNewsletterEmail(email: string): Promise<{ ok: boolean; reason?: string; response?: unknown }> {
  if (!isNewsletterEmailConfigured()) {
    return { ok: false, reason: "EmailJS newsletter email not configured. See src/services/emailService.ts for setup." };
  }
  try {
    const res = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_NEWSLETTER,
      { to_email: email },
      EMAILJS_CONFIG.PUBLIC_KEY,
    );
    console.log("EmailJS newsletter send result:", res);
    return { ok: true, response: res };
  } catch (err) {
    console.error("EmailJS newsletter send failed:", err);
    return { ok: false, reason: String(err) };
  }
}
