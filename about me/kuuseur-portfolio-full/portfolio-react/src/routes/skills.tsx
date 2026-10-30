import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHeader, meta } from "@/components/SiteLayout";

export const Route = createFileRoute("/skills")({
  head: () => meta("Skills — Kuuseur Kani-e Prince", "Web development, databases, Python, CCTV and gate motor installation skills."),
  component: Skills,
});

type Skill = { n: string; v: number };

// To add a skill permanently, add a line to this list.
const skills: Skill[] = [
  { n: "Web Development (HTML, CSS, JavaScript)", v: 70 },
  { n: "Databases (SQL / MySQL)", v: 72 },
  { n: "Python Programming", v: 68 },
  { n: "CCTV Camera Installation", v: 90 },
  { n: "Gate Motor Installation", v: 88 },
  { n: "Computer Networking & Troubleshooting", v: 75 },
];

const soft = ["Problem solving", "Teamwork", "Customer service", "Reliability", "Fast learner", "Communication"];

function Skills() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Skills" title="Software meets hardware." intro="A practical mix of programming and on-site technical skills." />
      <section className="mx-auto grid max-w-6xl gap-x-12 gap-y-8 px-6 pb-14 md:grid-cols-2">
        {skills.map((s) => (
          <div key={s.n}>
            <div className="flex justify-between gap-2 text-sm">
              <span className="font-medium">{s.n}</span>
              <span className="text-primary">{s.v}%</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${s.v}%` }} /></div>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <h2 className="text-3xl">Personal strengths</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {soft.map((s) => <span key={s} className="rounded-full border border-border px-4 py-2 text-sm">{s}</span>)}
        </div>
      </section>
    </SiteLayout>
  );
}
