import React from "react";

type Cert = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  link?: string;
};

const CERTS: Cert[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "React · TypeScript · Tailwind",
    description: "Certifications and projects demonstrating modern frontend skills.",
    link: "/skills",
  },
  {
    id: "datascience",
    title: "Data Science",
    subtitle: "Python · ML · Visualization",
    description: "Certifications and portfolios showing data analysis and modeling.",
    link: "#",
  },
  {
    id: "uiux",
    title: "UI / UX",
    subtitle: "Design Systems · Figma",
    description: "UI/UX certifications, case studies and design deliverables.",
    link: "#",
  },
];

const CertificationCard: React.FC<{ cert: Cert }> = ({ cert }) => {
  return (
    <article className="rounded-lg bg-white/5 p-6 shadow-lg backdrop-blur-md border border-white/5">
      <h3 className="text-lg font-semibold">{cert.title}</h3>
      <p className="text-sm text-muted-foreground mt-1">{cert.subtitle}</p>
      <p className="mt-3 text-sm text-slate-300">{cert.description}</p>
      {cert.link && (
        <a
          href={cert.link}
          className="inline-block mt-4 text-sm text-indigo-300 hover:underline"
        >
          View details
        </a>
      )}
    </article>
  );
};

const CertificationSection: React.FC = () => {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <header className="mb-8">
        <h2 className="text-2xl font-bold">Certifications & Badges</h2>
        <p className="text-sm text-slate-300 mt-2">Frontend · Data Science · UI/UX</p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CERTS.map((c) => (
          <CertificationCard key={c.id} cert={c} />
        ))}
      </div>
    </section>
  );
};

export default CertificationSection;
