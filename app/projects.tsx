import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { LiveSiteLink, projects, Tags } from "./project-data";

function Project({
  id,
  children,
}: {
  id: keyof typeof projects;
  children: ReactNode;
}) {
  const project = projects[id];
  return (
    <article className="project reveal" data-project={id}>
      {children}
      <div className="projectmeta">
        <h3>
          <Link className="project-button" href={project.href}>
            {project.name}
          </Link>
        </h3>
        <span className="arrow" aria-hidden="true">
          ↗
        </span>
      </div>
      <p>{project.summary}</p>
      <div className="project-links">
        <Tags tags={project.highlights} />
        <LiveSiteLink id={id} />
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <div className="projects">
      <Project id="pos">
        <div aria-hidden="true" className="project-art art1">
          <span className="artcap">01 / KOJJIN POS &amp; CAFÉ</span>
          <Image
            className="project-screen"
            src="/kojin/pos-terminal.webp"
            width={1800}
            height={1687}
            sizes="(max-width: 700px) 80vw, 40vw"
            alt=""
          />
          <span className="artnum">ORDERS / POS TERMINAL</span>
        </div>
      </Project>
      <Project id="grievance">
        <div aria-hidden="true" className="project-art art2">
          <span className="artcap">02 / UNIVERSITY GRIEVANCE</span>
          <Image
            className="project-screen"
            src="/grievance/vc-executive-dashboard.webp"
            width={1800}
            height={1459}
            sizes="(max-width: 700px) 80vw, 40vw"
            alt=""
          />
          <span className="artnum">VICE CHANCELLOR / OVERVIEW</span>
        </div>
      </Project>
    </div>
  );
}
