import ContactBlock from "@/components/ContactBlock";
import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Contact" };
export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let's talk spices" text="Questions about a product, bulk orders or distribution? We're happy to help." />
      <div className="mx-auto max-w-7xl px-4 py-12"><ContactBlock /></div>
    </>
  );
}
