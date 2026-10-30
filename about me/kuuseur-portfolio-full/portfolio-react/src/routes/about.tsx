import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader, meta } from "@/components/SiteLayout";

export const Route = createFileRoute("/about")({
  head: () => meta("About — Kuuseur Kani-e Prince", "Background, education and experience of Kuuseur Kani-e Prince from Bankpama, Upper West Region, Ghana."),
  component: About,
});

const education = [
  { p: "Level 400", t: "BSc. Computer Science", s: "University of Business and Integrated Development Studies (UBIDS), Wa" },
  { p: "Senior High", t: "WASSCE", s: "Otto Memorial Senior High School" },
  { p: "Basic", t: "Primary & Junior High School", s: "Bankpama, Upper West Region" },
];

const experience = [
  { p: "2023 — Present", t: "Freelance Web Developer", s: "Building websites and simple database-driven systems for small businesses, churches and student groups." },
  { p: "2022 — Present", t: "CCTV & Gate Motor Technician", s: "Installing and maintaining surveillance cameras and automatic gate systems for homes, shops and offices." },
  { p: "2024", t: "IT Support (Industrial Attachment)", s: "Assisted with computer maintenance, networking and troubleshooting for staff." },
];

function Timeline({ title, items }: { title: string; items: typeof education }) {
  return (
    <div>
      <h2 className="text-3xl">{title}</h2>
      <ol className="mt-6 space-y-6 border-l border-border pl-6">
        {items.map((i) => (
          <li key={i.t} className="relative">
            <span className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full bg-primary" />
            <p className="eyebrow">{i.p}</p>
            <h3 className="mt-1 text-xl">{i.t}</h3>
            <p className="mt-1 text-muted-foreground">{i.s}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function About() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="About me"
        title="Rooted in Bankpama, building for the future."
        intro="I am Kuuseur Kani-e Prince, a Ghanaian from Bankpama in the Upper West Region. I'm a final-year Computer Science student who combines software skills with hands-on technical work — creating websites and keeping properties safe with modern security systems."
      />
      <section className="mx-auto grid max-w-6xl gap-14 px-6 pb-20 md:grid-cols-2">
        <Timeline title="Education" items={education} />
        <Timeline title="Experience" items={experience} />
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 rounded-sm border border-border bg-card p-8 sm:grid-cols-4">
          {[["Hometown", "Bankpama"], ["Region", "Upper West"], ["Country", "Ghana"], ["Status", "Open to work"]].map(([k, v]) => (
            <div key={k}><p className="eyebrow">{k}</p><p className="mt-2 font-display text-2xl">{v}</p></div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
