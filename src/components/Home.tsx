import FoldHero from "./FoldHero";
import FlatHero from "./FlatHero";
import Statement from "./Statement";
import Work from "./Work";
import About from "./About";
import Contact from "./Contact";

/** The one-page portfolio. `flat` swaps the folding desk for a plain heading. */
export default function Home({ flat = false }: { flat?: boolean }) {
  return (
    <main id="main" tabIndex={-1}>
      {flat ? <FlatHero /> : <FoldHero />}
      {flat ? null : <Statement />}
      <Work />
      <About />
      <Contact />
    </main>
  );
}
