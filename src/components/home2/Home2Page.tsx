import { Footer, Header, Preloader } from "./Chrome";
import { Hero } from "./Hero";
import { Approach, Shows, Voices, Work } from "./Sections";

// The /home2 page body, hydrated as one island: the preloader, header and hero share the intro timing.
export default function Home2Page() {
  return (
    <>
      <Preloader />
      <Header />
      <main>
        <Hero />
        <Work />
        <Approach />
        <Voices />
        <Shows />
      </main>
      <Footer />
    </>
  );
}
