import { useEffect, useState } from "react";
import {
  styled,
  Container,
  Button,
  Divider,
  Icon,
  Card,
  InputText,
  InputTextarea,
  theme,
} from "@washingtonpost/wpds-ui-kit";

import ArrowRight from "@washingtonpost/wpds-assets/asset/arrow-right";
import ArrowLeft from "@washingtonpost/wpds-assets/asset/arrow-left";
import Check from "@washingtonpost/wpds-assets/asset/check";
import Phone from "@washingtonpost/wpds-assets/asset/phone";
import Email from "@washingtonpost/wpds-assets/asset/email";
import Geopin from "@washingtonpost/wpds-assets/asset/geopin";
import StarFull from "@washingtonpost/wpds-assets/asset/star-full";
import Home from "@washingtonpost/wpds-assets/asset/home";
import Calendar from "@washingtonpost/wpds-assets/asset/calendar";
import Clock from "@washingtonpost/wpds-assets/asset/time";
import Menu from "@washingtonpost/wpds-assets/asset/menu";
import Close from "@washingtonpost/wpds-assets/asset/close";

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { Services } from "./components/Services";
import { Portfolio } from "./components/Portfolio";
import { Process } from "./components/Process";
import { Testimonials } from "./components/Testimonials";
import { ContactForm } from "./components/ContactForm";
import { Footer } from "./components/Footer";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <Page>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Portfolio />
        <Process />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </Page>
  );
}

const Page = styled("div", {
  minHeight: "100vh",
  backgroundColor: "$background",
  color: "$onBackground",
  fontFamily: "$body",
  overflowX: "hidden",
});

export default App;
