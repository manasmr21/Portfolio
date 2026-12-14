import type { ReactNode } from "react";
import CaseStudy from "./case-study";

const projects = {
  pos: {
    name: "Kojin POS & Café",
    summary:
      "Serverless café operations, order pricing, loyalty and browser-based thermal printing.",
    highlights: ["React", "Hono", "Cloudflare D1", "RTK Query"],
    title: "Kojin POS & Café Operations Platform",
    intro:
      "A serverless point-of-sale and kitchen management platform for café staff, designed to handle pricing and operational workflows consistently.",
    tags: [
      "React",
      "TypeScript",
      "RTK Query",
      "Hono",
      "Prisma",
      "Zod",
      "Cloudflare Workers",
      "D1 / SQLite",
    ],
    details: [
      [
        "Server-side pricing",
        "Used Hono and batched D1 queries for order pricing, item variants, add-ons and daily order numbers.",
      ],
      [
        "Order interface",
        "Integrated order and customer APIs with RTK Query, including optimistic updates and debounced customer lookups.",
      ],
      [
        "Printing integration",
        "Integrated 58 mm thermal printers using Web Serial API and ESC/POS, with queued printing and automatic reconnect.",
      ],
      [
        "Loyalty & reporting",
        "Implemented configurable loyalty rules and SQL reports for sales trends, peak hours and payment breakdowns, with CSV export.",
      ],
    ],
  },
  grievance: {
    name: "University Grievance",
    summary:
      "Role-based ticketing, automated routing, SLA escalation, audit trails and real-time updates.",
    highlights: ["NestJS", "PostgreSQL", "Socket.IO", "pg-boss"],
    title: "University Grievance Management System",
    intro:
      "A role-based platform for students, employees and administrators handling academic and hostel grievances.",
    tags: [
      "React",
      "TypeScript",
      "NestJS",
      "Sequelize",
      "PostgreSQL",
      "Socket.IO",
      "pg-boss",
    ],
    details: [
      [
        "Ticket routing & SLA",
        "Implemented configurable routing by category, priority and role, with hourly escalation for overdue tickets.",
      ],
      [
        "Scoped access",
        "Enforced JWT authentication and role-based access control for different users.",
      ],
      [
        "Real-time workflows",
        "Integrated live chat, ticket updates and campaign progress through Socket.IO.",
      ],
      [
        "Background processing & reporting",
        "Used pg-boss with PostgreSQL for batched email jobs, audit trails and Excel/PDF reporting.",
      ],
    ],
  },
};

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="tags">
      {tags.map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </div>
  );
}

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
        <CaseStudy name={project.name} title={project.title}>
          <p>{project.intro}</p>
          <Tags tags={project.tags} />
          {project.details.map(([heading, text]) => (
            <div key={heading} className="detail">
              <h3>{heading}</h3>
              <p>{text}</p>
            </div>
          ))}
          <p className="mono">
            Project information based on résumé. Interface previews are
            illustrative. Source and live deployment links are not provided.
          </p>
        </CaseStudy>
        <span className="arrow" aria-hidden="true">
          ↗
        </span>
      </div>
      <p>{project.summary}</p>
      <Tags tags={project.highlights} />
    </article>
  );
}

export default function Projects() {
  return (
    <div className="projects">
      <Project id="pos">
        <div aria-hidden="true" className="project-art art1">
          <span className="artcap">01 / SYSTEM INTERFACE CONCEPT</span>
          <div className="mock">
            <div className="mockaside">
              <strong>kojin.</strong>
              <span className="selected">◉ Orders</span>
              <span>Menu</span>
              <span>Kitchen</span>
              <span>Customers</span>
              <span>Reports</span>
            </div>
            <div className="mockmain">
              <div className="mocktitle">
                <b>Point of sale</b>
                <span>● Register open</span>
              </div>
              <div className="tiles">
                <div className="tile">
                  New order<b>+ Add</b>
                </div>
                <div className="tile">
                  Kitchen<b>In prep</b>
                </div>
                <div className="tile">
                  Loyalty<b>Points</b>
                </div>
              </div>
              <div className="order">
                <b>Order queue</b>
                <span>Status</span>
              </div>
              <div className="order">
                Table 01 · Coffee<i>Preparing</i>
              </div>
              <div className="order">
                Table 02 · Latte<i>Served</i>
              </div>
              <div className="order">
                Takeaway · Snack<i>Ready</i>
              </div>
            </div>
          </div>
          <span className="artnum">ILLUSTRATION / NOT LIVE DATA</span>
        </div>
      </Project>
      <Project id="grievance">
        <div aria-hidden="true" className="project-art art2">
          <span className="artcap">02 / SYSTEM INTERFACE CONCEPT</span>
          <div className="mock mock2">
            <div className="mockaside">
              <strong>resolve.</strong>
              <span className="selected">◉ Tickets</span>
              <span>Routing</span>
              <span>Reports</span>
              <span>Audit log</span>
            </div>
            <div className="mockmain">
              <div className="mocktitle">
                <b>Grievance desk</b>
                <span>● Live updates</span>
              </div>
              <div className="tiles">
                <div className="tile">
                  Queue<b>Open</b>
                </div>
                <div className="tile">
                  Priority<b>SLA</b>
                </div>
                <div className="tile">
                  Workflow<b>Routed</b>
                </div>
              </div>
              <div className="ticket">
                <b>Academic request</b>
                <small>Assigned</small>
              </div>
              <div className="ticket">
                <b>Hostel request</b>
                <small>In review</small>
              </div>
              <div className="ticket">
                <b>Student enquiry</b>
                <small>Resolved</small>
              </div>
            </div>
          </div>
          <span className="artnum">ILLUSTRATION / NOT LIVE DATA</span>
        </div>
      </Project>
    </div>
  );
}
