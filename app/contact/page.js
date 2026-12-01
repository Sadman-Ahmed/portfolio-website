import AnimatedTitle from "@/components/AnimatedTitle";
import ContactForm from "@/components/ContactForm";
import SplitWords from "@/components/SplitWords";

export const metadata = {
  title: "Contact",
  description:
    "Send Sadman Ahmed a message about IT roles, websites, apps or security work.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pagehead">
        <div className="meta mono">
          <span>(Contact)</span>
          <span>Open to work</span>
          <span>Dhaka, BD</span>
        </div>
        <AnimatedTitle lines={["Let's", "talk"]} ariaLabel="Let's talk" />
      </section>

      <section>
        <div className="cform">
          <div data-r>
            <SplitWords
              className="big"
              style={{ fontSize: "clamp(1.3rem,2.4vw,2rem)" }}
              text="Need a website, an app, or IT and security support? Or have a role in mind? Tell me a bit about it and I'll reply by email."
            />
            <dl style={{ marginTop: 32 }}>
              <div>
                <dt className="mono">Email</dt>
                <dd>
                  <a href="mailto:sdmn.ahmd@gmail.com">sdmn.ahmd@gmail.com</a>
                </dd>
              </div>
              <div>
                <dt className="mono">LinkedIn</dt>
                <dd>
                  <a href="https://www.linkedin.com/in/sdmn-ahmd/">
                    linkedin.com/in/sdmn-ahmd
                  </a>
                </dd>
              </div>
              <div>
                <dt className="mono">GitHub</dt>
                <dd>
                  <a href="https://github.com/Sadman-Ahmed">
                    github.com/Sadman-Ahmed
                  </a>
                </dd>
              </div>
              <div>
                <dt className="mono">Based in</dt>
                <dd>Dhaka, Bangladesh</dd>
              </div>
            </dl>
          </div>
          <div data-r>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
