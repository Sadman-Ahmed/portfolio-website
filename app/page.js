import { Fragment } from "react";
import AnimatedTitle from "@/components/AnimatedTitle";
import PauseButton from "@/components/PauseButton";
import SplitWords from "@/components/SplitWords";
import Terminal from "@/components/Terminal";

export const metadata = {
  title: {
    absolute: "Sadman Ahmed – Designer and Developer, Dhaka",
  },
  description:
    "Sadman Ahmed designs websites and mobile apps, and manages secure IT infrastructure for organizations in Bangladesh.",
};

const TICKER = [
  "Websites",
  "Mobile apps",
  "Networks",
  "Cybersecurity",
  "IT Support",
  "Cloud",
  "Websites",
  "Mobile apps",
  "UI / UX",
  "Networks",
  "Cybersecurity",
  "IT Support",
  "Cloud",
];

const SECURITY_LINES = [
  { comment: "// what I handled at ARTICLE 19" },
  {
    command: "firewall --status",
    result: "configured, internal traffic monitored",
  },
  {
    command: "accounts --mfa",
    result: "set up and supported for staff",
  },
  {
    command: "backup --verify",
    result: "backups and disaster recovery ready",
  },
  {
    command: "training --staff",
    result: "IT tools and security protocols",
  },
  {
    command: "report --monthly",
    result: "incidents, requests, security updates",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="meta mono">
          <span>(Portfolio / &copy;2026)</span>
          <span>Designer &amp; Developer</span>
          <span>Dhaka, BD</span>
        </div>
        <AnimatedTitle lines={["Sadman", "Ahmed"]} ariaLabel="Sadman Ahmed" />
        <div className="bottom">
          <p>
            I specialize in web and app development and IT infrastructure
            management. I help NGOs, startups, and small businesses build
            reliable digital solutions, strengthen their IT security, and
            maintain efficient, secure technology operations.
          </p>
          <span className="mono">&darr; Scroll, gently</span>
          <a className="pill" data-mag href="/work/">
            See the work &rarr;
          </a>
        </div>
        <div className="ticker" aria-hidden="true">
          <div>
            {TICKER.map((item, index) => (
              <Fragment key={`${item}-${index}`}>
                {item}
                <i>&#9670;</i>
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="head">
          <h2>
            Selected work <small>(04)</small>
          </h2>
          <PauseButton />
        </div>
        <div className="rows">
          <a className="rowlink" data-r data-cursor="View" href="/apps/">
            <span className="mono">01</span>
            <div>
              <h3>Focus Clock</h3>
              <p>Stopwatch and Pomodoro app with home screen widgets</p>
            </div>
            <span className="mono">Mobile app, in progress</span>
            <span className="arr">&rarr;</span>
          </a>
          <a
            className="rowlink"
            data-r
            data-cursor="Visit"
            href="https://dailyearthbd.com"
            target="_blank"
            rel="noopener"
          >
            <span className="mono">02</span>
            <div>
              <h3>Daily Earth E-Newspaper</h3>
              <p>HTML, CSS, Laravel, MySQL</p>
            </div>
            <span className="mono">Web app</span>
            <span className="arr">&#8599;</span>
          </a>
          <a
            className="rowlink"
            data-r
            data-cursor="Visit"
            href="https://southpointbd.com"
            target="_blank"
            rel="noopener"
          >
            <span className="mono">03</span>
            <div>
              <h3>Southpoint Bangladesh</h3>
              <p>HTML, CSS, Laravel, MySQL</p>
            </div>
            <span className="mono">Website</span>
            <span className="arr">&#8599;</span>
          </a>
          <a
            className="rowlink"
            data-r
            data-cursor="Visit"
            href="https://singularisnetworks.com"
            target="_blank"
            rel="noopener"
          >
            <span className="mono">04</span>
            <div>
              <h3>Singularis Networks</h3>
              <p>HTML, CSS, Bootstrap</p>
            </div>
            <span className="mono">Website</span>
            <span className="arr">&#8599;</span>
          </a>
        </div>
      </section>

      <section>
        <div className="head">
          <h2>
            Security <small>(Cyber)</small>
          </h2>
          <a className="mono" href="/security/">
            How I secure IT &rarr;
          </a>
        </div>
        <Terminal lines={SECURITY_LINES} />
      </section>

      <section>
        <div className="about">
          <span className="mono">(Hello)</span>
          <div>
            <SplitWords
              className="big"
              text="I'm Sadman, a web and mobile app developer with a background in IT infrastructure and cybersecurity. I design thoughtful digital experiences in Figma, bring them to life with code, and help organizations keep their technology secure, reliable, and running smoothly. Made in Bangladesh."
            />
          </div>
        </div>
      </section>

      <section>
        <div className="head">
          <h2>What I do</h2>
          <a className="mono" href="/services/">
            All services &rarr;
          </a>
        </div>
        <div className="svc">
          <a data-r href="/work/" data-cursor="Open">
            <span className="mono">01</span>
            <h3>Websites &amp; web apps</h3>
            <p>
              Responsive sites and web apps in HTML, CSS, JavaScript, Laravel,
              Django or WordPress.
            </p>
          </a>
          <a data-r href="/apps/" data-cursor="Open">
            <span className="mono">02</span>
            <h3>Mobile apps</h3>
            <p>
              App UI and UX from first flows to launch. Stopwatch and focus
              tools are my current build.
            </p>
          </a>
          <a data-r href="/services/" data-cursor="Open">
            <span className="mono">03</span>
            <h3>UI / UX design</h3>
            <p>
              Screens and flows designed in Figma and Adobe XD, then built so
              the result matches.
            </p>
          </a>
          <a data-r href="/services/" data-cursor="Open">
            <span className="mono">04</span>
            <h3>IT infrastructure</h3>
            <p>
              Network and firewall setup, LAN and Wi-Fi support, cloud tools,
              backups and ICT procurement.
            </p>
          </a>
        </div>
      </section>

      <section className="cta" data-r>
        <span className="mono">Got something in mind?</span>
        <h1 data-cursor="Let's Go">
          <a href="/contact/">
            <b>Let&apos;s Talk</b>
          </a>
        </h1>
      </section>
    </>
  );
}
