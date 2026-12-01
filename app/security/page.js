import AnimatedTitle from "@/components/AnimatedTitle";
import SplitWords from "@/components/SplitWords";
import Terminal from "@/components/Terminal";

export const metadata = {
  title: "Cybersecurity",
  description:
    "Firewalls, MFA, backups, data protection and security training: Sadman Ahmed's IT security experience.",
};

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

const COVERS = [
  {
    index: "01",
    title: "Firewall & network monitoring",
    text: "Configured firewalls and watched internal traffic to catch problems early.",
  },
  {
    index: "02",
    title: "Access control & MFA",
    text: "Managed user accounts, password resets and multi-factor authentication setup and support.",
  },
  {
    index: "03",
    title: "Backup & disaster recovery",
    text: "Kept backup systems and disaster recovery plans ready so work could continue after an incident.",
  },
  {
    index: "04",
    title: "Data protection",
    text: "Applied data protection measures and aligned IT operations with global organizational practices.",
  },
  {
    index: "05",
    title: "Security awareness training",
    text: "Ran training sessions so staff knew the tools and security protocols they were expected to follow.",
  },
  {
    index: "06",
    title: "Reporting",
    text: "Sent monthly reports on system status, incidents, support requests and security updates.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <section className="pagehead">
        <div className="meta mono">
          <span>(Security)</span>
          <span>Cyber / IT</span>
          <span>3.5+ years in an NGO</span>
        </div>
        <AnimatedTitle lines={["Security"]} ariaLabel="Security" />
      </section>

      <section>
        <SplitWords
          className="big"
          style={{ maxWidth: "26em" }}
          text="An international human rights organization needs its systems and data to stay safe. For 3.5+ years, that was my job, across Bangladesh and South Asia."
        />
      </section>

      <section>
        <Terminal lines={SECURITY_LINES} />
      </section>

      <section>
        <div className="head">
          <h2>
            What it covers <small>(06)</small>
          </h2>
        </div>
        <div className="svc">
          {COVERS.map((item) => (
            <div data-r key={item.index}>
              <span className="mono">{item.index}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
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
