import "./globals.css";
import { archivo, jetbrains } from "./fonts";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Cursor from "@/components/Cursor";
import PageTransition from "@/components/PageTransition";
import MotionEffects from "@/components/MotionEffects";

export const metadata = {
  metadataBase: new URL("https://sadmanahmed.me"),
  title: {
    default: "Sadman Ahmed – Designer and Developer, Dhaka",
    template: "%s – Sadman Ahmed",
  },
  description:
    "Sadman Ahmed designs websites and mobile apps, and manages secure IT infrastructure for organizations in Bangladesh.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${jetbrains.variable}`}
    >
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Cursor />
        <PageTransition />
        <MotionEffects />
        <noscript>
          <style>{`.tr,.cur,.dot{display:none}[data-r],.tl,.w{opacity:1;transform:none}`}</style>
        </noscript>
      </body>
    </html>
  );
}
