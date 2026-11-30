import ConceptStrip from "@/components/layout/ConceptStrip";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/board/Hero";
import Range from "@/components/range/Range";
import Find from "@/components/find/Find";
import Areas from "@/components/areas/Areas";
import Commercial from "@/components/commercial/Commercial";
import Papers from "@/components/papers/Papers";
import Enquire from "@/components/enquire/Enquire";
import RevealObserver from "@/components/ui/RevealObserver";

export default function Home() {
  return (
    <>
      <ConceptStrip />
      <Nav />
      <main>
        <Hero />
        <Range />
        <Find />
        <Areas />
        <Commercial />
        <Papers />
        <Enquire />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
