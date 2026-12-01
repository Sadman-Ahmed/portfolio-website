import AnimatedTitle from "@/components/AnimatedTitle";
import SplitWords from "@/components/SplitWords";

export const metadata = {
  title: "About",
  description:
    "Sadman Ahmed is an IT professional and developer with 5+ years of experience, based in Dhaka.",
};

const JOBS = [
  {
    index: "01",
    title: "IT Officer",
    org: "ARTICLE 19, Bangladesh and South Asia",
    date: "Jan 2023 – Jul 2026",
    items: [
      "Managed and secured all IT infrastructure for an international human rights NGO.",
      "Configured firewalls, monitored network traffic and kept backup and disaster recovery plans ready.",
      "Handled end-to-end ICT procurement, from vendor coordination to delivery.",
      "Led the rollout of cloud tools and trained staff on IT tools and security protocols.",
      "Managed user accounts and MFA, and sent monthly IT reports to management.",
    ],
  },
  {
    index: "02",
    title: "IT Consultant (part-time)",
    org: "Johns Hopkins University Center for Communication Programs",
    date: "May – Dec 2024",
    items: ["Designed and built the UI for a responsive Digital Library."],
  },
  {
    index: "03",
    title: "Freelance web developer",
    org: "Self-employed",
    date: "Jan 2019 – present",
    items: [
      "Designed and built responsive websites and web applications for clients.",
    ],
  },
  {
    index: "04",
    title: "Network Engineer",
    org: "Source Volt Ltd.",
    date: "Oct 2021 – Dec 2022",
    items: [
      "Led the team and guided junior members through technical and network issues.",
      "Supported LAN and Wi-Fi, and worked with ISPs and vendors to resolve outages.",
      "Designed and developed the Source Volt website and Indi-Thai Mart.",
    ],
  },
  {
    index: "05",
    title: "Junior Software Engineer",
    org: "InflexionPoint Technologies (BD) Ltd.",
    date: "Jun – Sep 2021",
    items: [
      "Led development of the Anondolok Library Management System in Django and MySQL.",
      "Delivered three web projects in four months and cut application errors by 30%.",
    ],
  },
  {
    index: "06",
    title: "Intern, Full-Stack Developer",
    org: "E-Systems Research and Development Lab",
    date: "Nov 2020 – Feb 2021",
    items: [
      "Built and tested web apps in JavaScript, HTML and CSS, with code reviews.",
    ],
  },
];

const TOOLBOX = [
  { term: "Languages", text: "C, Java, C++, JavaScript, PHP, Python" },
  { term: "Web", text: "Laravel, Django, Bootstrap, WordPress" },
  { term: "Mobile", text: "React Native, Expo, Room Database" },
  {
    term: "Security",
    text: "Firewalls, network monitoring, MFA, backups",
  },
  { term: "Databases", text: "MySQL, SQLite, MongoDB" },
  { term: "Tools", text: "GitHub, GitLab, Linux, Jira, Trello, Teams" },
  { term: "Design", text: "Figma, Adobe XD, Photoshop, Illustrator" },
];

export default function AboutPage() {
  return (
    <>
      <section className="pagehead">
        <div className="meta mono">
          <span>(About)</span>
          <span>Dhaka, BD</span>
          <span>5+ years</span>
        </div>
        <AnimatedTitle lines={["About"]} ariaLabel="About" />
      </section>

      <section>
        <div className="about">
          <span className="mono">(Hello)</span>
          <div>
            <SplitWords
              className="big"
              text="I'm Sadman, an IT professional and developer in Dhaka. I build websites and apps and keep organizations' systems secure, from firewalls to front-ends."
            />
            <div className="facts">
              <div data-r>
                <b>5+</b>
                <span className="mono">Years of industry experience</span>
              </div>
              <div data-r>
                <b>3.5+</b>
                <span className="mono">Years as IT Officer at ARTICLE 19</span>
              </div>
              <div data-r>
                <b>B.Sc.</b>
                <span className="mono">Computer Science &amp; Engineering</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="head">
          <h2>
            Experience <small>(06)</small>
          </h2>
        </div>
        {JOBS.map((job, index) => (
          <details key={job.index} open={index === 0 ? true : undefined}>
            <summary>
              <span className="mono">{job.index}</span>
              <h3>
                {job.title}
                <span>{job.org}</span>
              </h3>
              <span className="mono">{job.date}</span>
            </summary>
            <ul>
              {job.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        ))}
      </section>

      <section>
        <div className="cols">
          <div>
            <div className="head">
              <h2>Toolbox</h2>
            </div>
            <dl>
              {TOOLBOX.map((row) => (
                <div key={row.term}>
                  <dt className="mono">{row.term}</dt>
                  <dd>{row.text}</dd>
                </div>
              ))}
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
                  <small>Dhaka Imperial College, GPA 5.00</small>
                </dd>
              </div>
              <div>
                <dt className="mono">2014</dt>
                <dd>
                  Secondary School Certificate
                  <small>Ideal School and College, GPA 5.00</small>
                </dd>
              </div>
              <div>
                <dt className="mono">2009 – 2016</dt>
                <dd>
                  Bangladesh Red Crescent Youth
                  <small>
                    Volunteer, Chief Leader of the Ideal School Unit, School
                    Coordinator at Monipur High School
                  </small>
                </dd>
              </div>
              <div>
                <dt className="mono">Languages</dt>
                <dd>Bangla, English</dd>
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
