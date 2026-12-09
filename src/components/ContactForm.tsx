"use client";
import { useState } from "react";

// Front-end only: wire `onSubmit` to email/CRM once a backend is chosen.
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  if (sent) return <div className="rounded-3xl bg-leaf/10 p-8 text-leaf">Thank you! We&apos;ll get back to you within one business day.</div>;
  const field = "w-full rounded-xl border border-earth/15 bg-white px-4 py-3 text-sm outline-none focus:border-turmeric";
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-4 rounded-3xl bg-white/70 p-6 shadow-sm sm:grid-cols-2">
      <input required placeholder="Your name" className={field} />
      <input required type="tel" placeholder="Phone" className={field} />
      <input type="email" placeholder="Email" className={`${field} sm:col-span-2`} />
      <select className={`${field} sm:col-span-2`} defaultValue="Customer enquiry">
        <option>Customer enquiry</option><option>Bulk / Distributor enquiry</option><option>Feedback</option>
      </select>
      <textarea required rows={4} placeholder="Message" className={`${field} sm:col-span-2`} />
      <button className="rounded-full bg-earth px-6 py-3 font-semibold text-cream hover:bg-chilli sm:col-span-2">Send enquiry</button>
    </form>
  );
}
