import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader, meta } from "@/components/SiteLayout";

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact — Kuuseur Kani-e Prince", "Reach Kuuseur Kani-e Prince by email, phone, TikTok or Facebook."),
  component: Contact,
});

const contacts = [
  { k: "Email", v: "kuuseurprince@gmail.com", h: "mailto:kuuseurprince@gmail.com" },
  { k: "Phone / WhatsApp", v: "053 660 3521", h: "tel:+233536603521" },
  { k: "TikTok", v: "Kuuseur Prince", h: "https://www.tiktok.com/search?q=kuuseur%20prince" },
  { k: "Facebook", v: "Kuuseur Prince", h: "https://www.facebook.com/search/top?q=kuuseur%20prince" },
];

function Contact() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Contact" title="Let's work together." intro="Need a website, CCTV cameras or a gate motor? Reach out — I usually reply within a day." />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-20 sm:grid-cols-2">
        {contacts.map((c) => (
          <a key={c.k} href={c.h} target={c.h.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
            className="group rounded-sm border border-border bg-card p-8 transition-colors hover:border-primary">
            <p className="eyebrow">{c.k}</p>
            <p className="mt-3 font-display text-2xl break-all group-hover:text-primary">{c.v}</p>
          </a>
        ))}
      </section>
    </SiteLayout>
  );
}
