import AnimatedTitle from "@/components/AnimatedTitle";

export const metadata = {
  title: "Work",
  description: "Websites, web apps and a mobile app by Sadman Ahmed.",
};

export default function WorkPage() {
  return (
    <>
      <section className="pagehead">
        <div className="meta mono">
          <span>(Work)</span>
          <span>20+ projects</span>
          <span>2019 — 2026</span>
        </div>
        <AnimatedTitle lines={["Work"]} ariaLabel="Work" />
      </section>

      <section>
        <div className="head">
          <h2>
            Mobile app <small>(01)</small>
          </h2>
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
        </div>
      </section>

      <section>
        <div className="head">
          <h2>
            Live sites <small>(05)</small>
          </h2>
        </div>
        <div className="rows">
          {[
            {
              name: "Daily Earth E-Newspaper",
              tech: "HTML, CSS, Laravel, MySQL",
              type: "Web app",
              href: "https://dailyearthbd.com",
            },
            {
              name: "Southpoint Bangladesh",
              tech: "HTML, CSS, Laravel, MySQL",
              type: "Website",
              href: "https://southpointbd.com",
            },
            {
              name: "Singularis Networks",
              tech: "HTML, CSS, Bootstrap",
              type: "Website",
              href: "https://singularisnetworks.com",
            },
            {
              name: "Xciora Technologies",
              tech: "HTML, CSS, Bootstrap, JavaScript",
              type: "Website",
              href: "https://xcioratech.com",
            },
            {
              name: "Thinqtanq",
              tech: "WordPress, Divi Theme Builder",
              type: "Website",
              href: "https://thinqtanq.ca",
            },
          ].map((site, index) => (
            <a
              className="rowlink"
              data-r
              data-cursor="Visit"
              href={site.href}
              target="_blank"
              rel="noopener"
              key={site.href}
            >
              <span className="mono">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{site.name}</h3>
                <p>{site.tech}</p>
              </div>
              <span className="mono">{site.type}</span>
              <span className="arr">&#8599;</span>
            </a>
          ))}
        </div>
      </section>

      <section>
        <div className="head">
          <h2>Also built</h2>
        </div>
        <div className="svc">
          <div data-r>
            <span className="mono">01</span>
            <h3>Digital Library, Johns Hopkins CCP</h3>
            <p>
              Build a digital library.{" "}
              <span className="mono">Consulting, 2024</span>
            </p>
          </div>
          <div data-r>
            <span className="mono">03</span>
            <h3>Anondolok Library Management System</h3>
            <p>
              Django and MySQL, at InflexionPoint Technologies.{" "}
              <span className="mono">Web app</span>
            </p>
          </div>
          <div data-r>
            <span className="mono">04</span>
            <h3>Source Volt and Indi-Thai Mart</h3>
            <p>
              Responsive websites designed and built at Source Volt Ltd..{" "}
              <span className="mono">Websites</span>
            </p>
          </div>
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
