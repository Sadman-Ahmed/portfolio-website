import AnimatedTitle from "@/components/AnimatedTitle";

export const metadata = {
  title: "Resume",
  description:
    "Resume of Sadman Ahmed: IT officer, network and security professional and web developer in Dhaka.",
};

const JOBS = [
  {
    date: "Jan 2023 – Jul 2026",
    title: "IT Officer",
    org: "ARTICLE 19, Bangladesh and South Asia",
    items: [
      "Managed and secured all IT infrastructure for an international human rights organization.",
      "Configured firewalls and monitored internal network traffic.",
      "Maintained backup systems and disaster recovery readiness plans.",
      "Handled end-to-end procurement of all ICT products and services, including vendor coordination and delivery.",
      "Provided real-time technical support, and installed, updated and managed software and hardware.",
      "Led the rollout of cloud tools and digital collaboration platforms.",
      "Managed user accounts, including password resets and MFA setup and support.",
      "Delivered training on IT tools and security protocols.",
      "Prepared monthly IT reports on system status, incidents, support requests and security updates.",
    ],
  },
  {
    date: "May – Dec 2024",
    title: "IT Consultant (part-time)",
    org: "Johns Hopkins University Center for Communication Programs",
    items: [
      "Designed and built the user interface for a responsive Digital Library.",
    ],
  },
  {
    date: "Jan 2019 – present",
    title: "Freelance Web Developer",
    org: "Self-employed",
    items: [
      "Designed and built responsive websites and web applications for clients.",
    ],
  },
  {
    date: "Oct 2021 – Dec 2022",
    title: "Network Engineer",
    org: "Source Volt Ltd.",
    items: [
      "Led the team, assigning tasks and guiding junior members through technical and network issues.",
      "Supported LAN and Wi-Fi, including routers, switches and access points.",
      "Monitored network performance and worked with ISPs and vendors to resolve outages.",
      "Configured network and IT equipment, and documented configurations and support procedures.",
      "Designed and developed responsive web applications, including the Source Volt website and Indi-Thai Mart.",
    ],
  },
  {
    date: "Jun – Sep 2021",
    title: "Junior Software Engineer",
    org: "InflexionPoint Technologies (BD) Ltd.",
    items: [
      "Led development of the Anondolok Library Management System in Django and MySQL.",
      "Built responsive websites in HTML, CSS and JavaScript with cross-browser compatibility.",
      "Delivered three web projects in four months and cut application errors by 30% through debugging.",
    ],
  },
  {
    date: "Nov 2020 – Feb 2021",
    title: "Intern, Full-Stack Developer",
    org: "E-Systems Research and Development Lab",
    items: [
      "Built and tested web applications in JavaScript, HTML and CSS.",
      "Worked on backend integration and databases, with code reviews and debugging.",
    ],
  },
];

const TAGS = [
  "IT Support (Level 1–2)",
  "Incident & Service Request Management",
  "Windows OS",
  "Microsoft 365",
  "Microsoft Teams",
  "LAN / Wi-Fi Networking",
  "Firewall Configuration",
  "Network Monitoring",
  "Cybersecurity Protocols",
  "Data Protection",
  "Backup & Disaster Recovery",
  "IT Asset Management",
  "ISP & Vendor Coordination",
  "IT Documentation",
  "User Training",
  "Cloud Solutions",
  "Multi-Factor Authentication",
  "User Account Management",
];

export default function ResumePage() {
  return (
    <>
      <section className="pagehead noprint">
        <div className="meta mono">
          <span>(Resume)</span>
          <span>IT, security &amp; web</span>
          <span>Dhaka, BD</span>
        </div>
        <AnimatedTitle lines={["Resume"]} ariaLabel="Resume" />
      </section>

      <section className="noprint">
        <div className="btns">
          <a
            className="pill solid"
            data-mag
            href="/assets/Sadman-Ahmed-Resume.pdf"
            download="Sadman-Ahmed-Resume.pdf"
          >
            Download PDF &darr;
          </a>
          <a className="pill" data-mag href="/contact/">
            Hire me &rarr;
          </a>
        </div>
      </section>

      <section className="sec-summary">
        <div className="head">
          <h2>Summary</h2>
        </div>
        <div className="job" data-r>
          <span className="mono">(Profile)</span>
          <p className="sum">
            IT professional with 5+ years of industry experience in IT support,
            network administration, procurement and cybersecurity, including
            3.5+ years as IT Officer at ARTICLE 19, an international human
            rights organization. Experienced in Level 1–2 troubleshooting,
            LAN/Wi-Fi and firewall support, ISP and vendor coordination, backup
            and disaster recovery readiness, IT asset records, and staff
            training on IT tools and security. Also a web and app developer.
            B.Sc. in Computer Science &amp; Engineering.
          </p>
        </div>
      </section>

      <section className="sec-experience">
        <div className="head">
          <h2>
            Experience <small>(06)</small>
          </h2>
        </div>
        {JOBS.map((job) => (
          <div className="job" data-r key={`${job.title}-${job.date}`}>
            <span className="mono">{job.date}</span>
            <div>
              <h3>{job.title}</h3>
              <p className="org">{job.org}</p>
              <ul>
                {job.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      <section>
        <div className="head">
          <h2>Core competence</h2>
        </div>
        <div className="tags">
          {TAGS.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </section>

      <section>
        <div className="cols">
          <div>
            <div className="head">
              <h2>Skills</h2>
            </div>
            <dl>
              <div>
                <dt className="mono">Languages</dt>
                <dd>C, Java, C++, JavaScript, PHP, Python</dd>
              </div>
              <div>
                <dt className="mono">Databases</dt>
                <dd>MySQL, SQLite, Room Database, MongoDB</dd>
              </div>
              <div>
                <dt className="mono">Version control</dt>
                <dd>GitHub, GitLab</dd>
              </div>
              <div>
                <dt className="mono">Additional</dt>
                <dd>Linux, Trello, Jira, Microsoft Teams</dd>
              </div>
              <div>
                <dt className="mono">Software</dt>
                <dd>
                  Adobe Photoshop, Illustrator, XD, Figma, Word, Excel,
                  PowerPoint, Outlook, OneDrive, SharePoint
                </dd>
              </div>
            </dl>
          </div>
          <div>
            <div className="head">
              <h2>Education</h2>
            </div>
            <dl>
              <div>
                <dt className="mono">2016 – 2021</dt>
                <dd>
                  B.Sc. in Computer Science &amp; Engineering
                  <small>North South University, CGPA 3.18 / 4.00</small>
                </dd>
              </div>
              <div>
                <dt className="mono">2016</dt>
                <dd>
                  Higher Secondary Certificate
                  <small>Dhaka Imperial College, GPA 5.00 / 5.00</small>
                </dd>
              </div>
              <div>
                <dt className="mono">2014</dt>
                <dd>
                  Secondary School Certificate
                  <small>Ideal School and College, GPA 5.00 / 5.00</small>
                </dd>
              </div>
              <div>
                <dt className="mono">Languages</dt>
                <dd>Bangla, English</dd>
              </div>
              <div>
                <dt className="mono">2009 – 2016</dt>
                <dd>
                  Bangladesh Red Crescent Youth
                  <small>
                    Volunteer, Chief Leader of the Ideal School Unit (2013),
                    School Coordinator at Monipur High School (2015)
                  </small>
                </dd>
              </div>
            </dl>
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
