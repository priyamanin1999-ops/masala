import ContactForm from "./ContactForm";

export default function ContactBlock() {
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="space-y-6">
        {[["Head Office", "12, Spice Market Road, Erode, Tamil Nadu 638001"], ["Phone", "+91 98765 43210 (Mon–Sat, 9am–6pm)"], ["Email", "hello@example.com"], ["Distributors", "Interested in stocking our products? Choose “Bulk / Distributor enquiry” in the form."]].map(([h, t]) => (
          <div key={h}><p className="text-xs font-semibold uppercase tracking-widest text-chilli">{h}</p><p className="mt-1 text-lg">{t}</p></div>
        ))}
      </div>
      <ContactForm />
    </div>
  );
}
