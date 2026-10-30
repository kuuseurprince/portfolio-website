import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHeader, meta } from "@/components/SiteLayout";

export const Route = createFileRoute("/services")({
  head: () => meta("Services — Kuuseur Kani-e Prince", "Website creation, CCTV camera installation and gate motor installation in Ghana."),
  component: Services,
});

const services = [
  { n: "01", t: "Website Creation", d: "Professional websites that look great on phones and computers.", i: ["Business & portfolio sites", "School & church websites", "Contact forms & databases", "Hosting & domain setup"] },
  { n: "02", t: "CCTV Camera Installation", d: "Watch over your home or business, day and night, from your phone.", i: ["Site survey & camera planning", "HD & night-vision cameras", "Mobile remote viewing", "Repairs & maintenance"] },
  { n: "03", t: "Gate Motor Installation", d: "Open and close your gate safely with a remote — no stepping out.", i: ["Sliding & swing gates", "Remote controls & keypads", "Safety sensors", "Servicing & repairs"] },
];

function Services() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Services" title="How I can help you." intro="Reliable work, fair prices and support after the job is done." />
      <section className="mx-auto max-w-6xl space-y-6 px-6 pb-14">
        {services.map((s) => (
          <article key={s.n} className="grid gap-6 rounded-sm border border-border bg-card p-8 transition-colors hover:border-primary md:grid-cols-[auto_1fr_1fr]">
            <p className="font-display text-5xl text-primary">{s.n}</p>
            <div><h2 className="text-3xl">{s.t}</h2><p className="mt-3 text-muted-foreground">{s.d}</p></div>
            <ul className="space-y-2">{s.i.map((x) => <li key={x} className="flex gap-2"><span className="text-primary">—</span>{x}</li>)}</ul>
          </article>
        ))}
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-20 text-center">
        <Link to="/contact" className="inline-block rounded-sm bg-primary px-8 py-3 font-semibold text-primary-foreground hover:opacity-90">Request a quote</Link>
      </section>
    </SiteLayout>
  );
}
