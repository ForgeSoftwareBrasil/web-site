import { ContactCta } from "@/components/ContactCta/ContactCta";
import { Footer } from "@/components/Footer/Footer";
import { Founders } from "@/components/Founders/Founders";
import { Hero } from "@/components/Hero/Hero";
import { Ownership } from "@/components/Ownership/Ownership";
import { PageMarquee } from "@/components/PageMarquee/PageMarquee";
import { Process } from "@/components/Process/Process";
import { Services } from "@/components/Services/Services";

export default function Home(): React.JSX.Element {
  return (
    <>
      <div style={{ position: "relative" }}>
        <Hero />
        <main>
          <Services />
          <Process />
          <Ownership />
          <Founders />
          <ContactCta />
        </main>
        <PageMarquee />
      </div>
      <Footer />
    </>
  );
}
