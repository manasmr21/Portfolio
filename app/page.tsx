import { resumeUrl } from "./contact";
import Footer from "./footer";
import Header from "./header";
import PageEffects from "./page-effects";
import Playground from "./playground";
import Projects from "./projects";
import SectionLink from "./section-link";

function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="herohead mono">
        <span>Independent profile / 2026</span>
        <span className="status">
          <i className="dot"></i> Open to opportunities
        </span>
      </div>
      <div className="hero-main">
        <div>
          <div className="eyebrow mono">
            <span className="accent">[ 01 ]</span> Manas Manthan Rout
          </div>
          <h1 id="hero-title">
            <span>
              <b>Full-stack</b>
            </span>
            <span>
              <b>
                developer<span className="accent">.</span>
              </b>
            </span>
            <span>
              <b className="outline">Engineer.</b>
            </span>
          </h1>
          <p className="intro">
            I build dependable web applications — from thoughtful React
            interfaces to secure APIs, real-time workflows and serverless
            systems.
          </p>
          <div className="actions">
            <SectionLink section="work" className="primary">
              Explore my work <span>↘</span>
            </SectionLink>
            <SectionLink section="contact" className="textlink">
              Get in touch ↗
            </SectionLink>
          </div>
        </div>
        <Playground />
      </div>
      <div className="herofoot mono muted">
        <span>Based in India · Bhubaneswar</span>
        <span>React / TypeScript / Node / SQL</span>
        <span>Scroll to explore ↓</span>
      </div>
    </section>
  );
}

function SectionHeading({
  label,
  title,
  description,
  scrollFill = false,
}: {
  label: string;
  title: string;
  description?: string;
  scrollFill?: boolean;
}) {
  const heading = (
    <>
      {title}
      <span className="accent">.</span>
    </>
  );
  return (
    <div className={scrollFill ? "sectionhead" : "sectionhead reveal"}>
      <div>
        <div className="mono accent">{label}</div>
        <h2>
          {scrollFill ? <span className="scroll-fill">{heading}</span> : heading}
        </h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="home" tabIndex={-1}>
        <Hero />
        <section id="work" className="section wrap" tabIndex={-1}>
          <SectionHeading
            label="[ 02 ] &nbsp; Selected work"
            title="Built to work"
            description="Two real-world platforms, with a focus on the challenges behind the interface. Select a project to explore the technical case study."
          />
          <Projects />
        </section>
        <section id="experience" className="section wrap" tabIndex={-1}>
          <SectionHeading
            label="[ 03 ] &nbsp; Experience"
            title="Learning by doing"
          />
          <div className="experience reveal">
            <div>
              <div className="bigstat">
                13<span>mo.</span>
              </div>
              <p className="mono muted">
                Professional experience
                <br />
                including internship
              </p>
            </div>
            <div className="timeline">
              <article>
                <div className="mono muted">
                  FEB 2026
                  <br />— DEC 2026
                </div>
                <div>
                  <h3>Software Associate</h3>
                  <div className="mono accent">
                    Dzinepixel Webstudios / Bhubaneswar
                  </div>
                  <p>
                    Built React and Next.js dashboards and REST APIs with
                    Express.js and NestJS. Implemented JWT/OTP authentication,
                    role-based permissions, multi-tenant features and real-time
                    updates. Optimized SQL queries and managed client state.
                  </p>
                </div>
              </article>
              <article>
                <div className="mono muted">
                  NOV 2025
                  <br />— JAN 2026
                </div>
                <div>
                  <h3>Software Associate Intern</h3>
                  <div className="mono accent">
                    Dzinepixel Webstudios / Bhubaneswar
                  </div>
                  <p>
                    Collaborated with senior engineers to build reusable React
                    components and responsive, cross-browser frontend features.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section id="stack" className="section wrap" tabIndex={-1}>
          <SectionHeading
            label="[ 04 ] &nbsp; Toolkit"
            title="Across the stack"
            description="Tools I use to turn product requirements into working software."
          />
          <div className="skillgrid reveal">
            <div className="skill">
              <div className="mono accent">01 / INTERFACE</div>
              <h3>Frontend &amp; state</h3>
              <p>
                React · Next.js · TypeScript · React Native · Vite · Tailwind
                CSS · Redux Toolkit / RTK Query · Zustand · Context API
              </p>
            </div>
            <div className="skill">
              <div className="mono accent">02 / SERVICES</div>
              <h3>Backend &amp; real-time</h3>
              <p>
                Node.js · NestJS · Express.js · Hono · REST APIs · Socket.IO ·
                WebSockets · pg-boss · Zod
              </p>
            </div>
            <div className="skill">
              <div className="mono accent">03 / PERSISTENCE</div>
              <h3>Data &amp; infrastructure</h3>
              <p>
                PostgreSQL · MongoDB · Cloudflare Workers &amp; D1 · Prisma ·
                Sequelize · TypeORM · Mongoose · SQL optimization
              </p>
            </div>
            <div className="skill">
              <div className="mono accent">04 / RELIABILITY</div>
              <h3>Security &amp; tooling</h3>
              <p>
                JWT · OTP · RBAC · CORS / CSRF · Git · GitHub · Postman ·
                Wrangler · Web Serial API
              </p>
            </div>
          </div>
        </section>
        <section id="about" className="section wrap" tabIndex={-1}>
          <SectionHeading
            label="[ 05 ] &nbsp; About"
            title="A little about me"
            scrollFill
          />
          <div className="aboutgrid">
            <p className="abouttext">
              <span className="scroll-fill">
                I&apos;m Manas, a full-stack developer interested in the
                intersection of usable interfaces and{" "}
                <span className="accent">reliable systems.</span> I enjoy making
                complex workflows simpler, from the first click to the database.
              </span>
            </p>
            <div className="reveal">
              <div className="education">
                <div className="mono muted">2023 — 2025</div>
                <h3>Master of Computer Application</h3>
                <p>Gangadhar Meher University</p>
              </div>
              <div className="education">
                <div className="mono muted">2020 — 2023</div>
                <h3>Bachelor of Computer Application</h3>
                <p>UN Autonomous College of Science and Technology</p>
              </div>
              <a className="textlink" href={resumeUrl} download>
                Download my résumé ↗
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <PageEffects />
    </>
  );
}
