import AnimatedTitle from "@/components/AnimatedTitle";
import FocusClock from "@/components/FocusClock";

export const metadata = {
  title: "Mobile Apps",
  description:
    "Focus Clock, a stopwatch and Pomodoro app, and Sadman Ahmed's mobile app skills.",
};

export default function AppsPage() {
  return (
    <>
      <section className="pagehead">
        <div className="meta mono">
          <span>(Apps)</span>
          <span>iOS &amp; Android</span>
          <span>In progress</span>
        </div>
        <AnimatedTitle lines={["Apps"]} ariaLabel="Apps" />
      </section>

      <section>
        <FocusClock />
      </section>

      <section>
        <div className="head">
          <h2>Mobile skills</h2>
        </div>
        <dl>
          <div>
            <dt className="mono">Build</dt>
            <dd>React Native, Expo, Java, Room Database</dd>
          </div>
          <div>
            <dt className="mono">Design</dt>
            <dd>Figma, Adobe XD, UI / UX flows</dd>
          </div>
          <div>
            <dt className="mono">Data</dt>
            <dd>SQLite, MongoDB</dd>
          </div>
        </dl>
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
