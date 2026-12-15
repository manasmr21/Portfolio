import Link from "next/link";
import type { ReactNode } from "react";
import Header from "../header";
import Footer from "../footer";
import PageEffects from "../page-effects";
import { LiveSiteLink, projects, Tags } from "../project-data";
import SectionLink from "../section-link";
import "./study.css";

export function CaseStudy({
  id,
  children,
}: {
  id: keyof typeof projects;
  children: ReactNode;
}) {
  const project = projects[id];
  const next = projects[id === "pos" ? "grievance" : "pos"];
  return (
    <>
      <Header />
      <main id="home" className="study wrap" tabIndex={-1}>
        <div className="study-index mono">
          <SectionLink section="work">← Selected work</SectionLink>
          <span>
            Case study /{" "}
            <span className="accent">{id === "pos" ? "01" : "02"}</span>
          </span>
        </div>
        <div className="study-title">
          <h1>
            {project.name}
            <span className="accent">.</span>
          </h1>
          <p>
            {project.intro}
            <LiveSiteLink id={id} />
          </p>
        </div>
        {children}
        <section className="study-details" aria-labelledby="implementation">
          <div>
            <div className="mono accent">Implementation</div>
            <h2 id="implementation">
              Under the hood<span className="accent">.</span>
            </h2>
            <Tags tags={project.tags} />
          </div>
          <div>
            {project.details.map(([heading, text]) => (
              <div className="study-detail" key={heading}>
                <h3>{heading}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>
        <Link href={next.href} className="study-next">
          <span className="mono muted">Next project</span>
          <strong>
            {next.name} <span className="accent">↗</span>
          </strong>
        </Link>
      </main>
      <Footer />
      <PageEffects />
    </>
  );
}
