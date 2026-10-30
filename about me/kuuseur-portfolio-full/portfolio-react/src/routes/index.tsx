import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, meta } from "@/components/SiteLayout";
import photo from "@/assets/prince-cutout.png";

export const Route = createFileRoute("/")({
  head: () =>
    meta(
      "Kuuseur Kani-e Prince — Web Developer & Security Installer",
      "Computer Science student at UBIDS building websites and installing CCTV cameras and gate motors across Ghana.",
    ),
  component: Index,
});

const stats = [
  { n: "4+", l: "Years of study in Computer Science" },
  { n: "30+", l: "CCTV & gate motor installations" },
  { n: "15+", l: "Websites & database projects" },
];

function Index() {
  return (
    <SiteLayout>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="eyebrow">Developer · Technician · Builder</p>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.05] sm:text-7xl">
            Kuuseur <span className="italic text-primary">Kani-e</span> Prince
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            I design and build reliable websites, and I secure homes and businesses with professional CCTV camera and
            automatic gate motor installations — from Bankpama to anywhere in Ghana.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/services" className="rounded-sm bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90">
              View services
            </Link>
            <Link to="/contact" className="rounded-sm border border-border px-6 py-3 font-semibold hover:border-primary hover:text-primary">
              Hire me
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute inset-x-6 bottom-0 top-1/4 rounded-t-full bg-primary/15" />
          <img src={photo} alt="Kuuseur Kani-e Prince in graduation gown" className="relative w-full object-contain drop-shadow-2xl" />
        </div>
      </section>
      <section className="border-y border-border bg-card/60">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.l}>
              <p className="font-display text-5xl text-primary">{s.n}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="eyebrow">What I do</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            ["Website Creation", "Modern, mobile-friendly websites for businesses, schools and individuals."],
            ["CCTV Installation", "Camera planning, installation and remote phone viewing setup."],
            ["Gate Motor Installation", "Sliding and swing gate automation with remote access."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-sm border border-border bg-card p-6 transition-colors hover:border-primary">
              <h3 className="text-2xl">{t}</h3>
              <p className="mt-3 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
