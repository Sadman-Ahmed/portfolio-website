import AnimatedTitle from "@/components/AnimatedTitle";

export const metadata = {
  title: "Services",
  description:
    "Web development, mobile apps, UI/UX, IT infrastructure and cybersecurity from Sadman Ahmed in Dhaka.",
};

const SERVICES = [
  {
    index: "01",
    title: "Websites & web apps",
    text: "Responsive sites and web apps in HTML, CSS, JavaScript, Laravel, Django or WordPress.",
    href: "/work/",
  },
  {
    index: "02",
    title: "Mobile apps",
    text: "App UI and UX from first flows to launch. Stopwatch and focus tools are my current build.",
    href: "/apps/",
  },
  {
    index: "03",
    title: "UI / UX design",
    text: "Screens and flows designed in Figma and Adobe XD, then built so the result matches.",
    href: "/services/",
  },
  {
    index: "04",
    title: "IT infrastructure",
    text: "Network and firewall setup, LAN and Wi-Fi support, cloud tools, backups and ICT procurement.",
    href: "/services/",
  },
  {
    index: "05",
    title: "Cybersecurity",
    text: "Firewall monitoring, MFA and access control, data protection and staff security training.",
    href: "/security/",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="pagehead">
        <div className="meta mono">
          <span>(Services)</span>
          <span>Web / Apps / IT / Security</span>
          <span>Dhaka, BD</span>
        </div>
        <AnimatedTitle lines={["Services"]} ariaLabel="Services" />
      </section>

      <section>
        <div className="svc">
          {SERVICES.map((service) => (
            <a
              data-r
              href={service.href}
              data-cursor="Open"
              key={service.index}
            >
              <span className="mono">{service.index}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </a>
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
