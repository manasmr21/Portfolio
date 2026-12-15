export const nastcStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Motion for React",
  "Lucide React",
  "EmailJS",
  "Cloudinary",
  "OpenNext",
  "Cloudflare Workers",
];

export const projects = {
  pos: {
    href: "/projects/kojin-pos",
    liveUrl: "https://kojin.manasmr934.workers.dev/",
    name: "Kojjin POS & Café",
    summary:
      "Serverless café operations, order pricing, loyalty and browser-based thermal printing.",
    highlights: ["React", "Hono", "Cloudflare D1", "RTK Query"],
    title: "Kojjin POS & Café Operations Platform",
    intro:
      "Explore the café register, then follow order #13 from the order history to its ₹225 UPI payment. See how the menu, loyalty rules and kitchen printer work together.",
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
    href: "/projects/grievance-management",
    liveUrl: "https://grievance.utkaluniversity.ac.in/",
    name: "University Grievance",
    summary:
      "Role-based ticketing, automated routing, SLA escalation, audit trails and real-time updates.",
    highlights: ["NestJS", "PostgreSQL", "Socket.IO", "pg-boss"],
    title: "University Grievance Management System",
    intro:
      "Follow a hostel complaint or a scholarship delay from the student’s form to the staff responsible for handling it.",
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
        "Assignment rules match categories to staff roles. Priority sets the deadline, and an hourly check escalates overdue tickets.",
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
        "pg-boss processes bulk email in batches. Administrators can review the audit log and export reports to Excel or PDF.",
      ],
    ],
  },
};

export function LiveSiteLink({ id }: { id: keyof typeof projects }) {
  const project = projects[id];
  return (
    <a
      className="live-site"
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View live site for ${project.name} (opens in a new tab)`}
    >
      View live site <span aria-hidden="true">↗</span>
    </a>
  );
}

export function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="tags">
      {tags.map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </div>
  );
}
