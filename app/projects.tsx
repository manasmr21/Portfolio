import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { LiveSiteLink, nastcStack, projects, Tags } from "./project-data";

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
      <article className="project website-project reveal" data-project="nastc">
        <div className="project-art art3">
          <span className="artcap">03 / NASTC</span>
          <Image
            className="project-screen"
            src="/nastc-home.webp"
            width={1920}
            height={934}
            sizes="(max-width: 700px) 80vw, 40vw"
            alt="NASTC homepage"
          />
          <span className="artnum">NASTC.ORG / HOME</span>
        </div>
        <div className="website-info">
          <span className="mono accent">Public health / Odisha, India</span>
          <h3>NASTC</h3>
          <p>
            Built an interactive blood cell explorer, photo gallery and enquiry
            form for the National Alliance for Sickle Cell and Thalassemia
            Control.
          </p>
          <h4 className="mono">Tech stack &amp; libraries</h4>
          <Tags tags={nastcStack} />
          <a
            href="https://nastc.org/"
            className="project-button"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View NASTC website (opens in a new tab)"
          >
            View website <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </div>
  );
}
