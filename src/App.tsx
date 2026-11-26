import Header from "./components/Header";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Method from "./components/Method";
import Results from "./components/Results";
import About from "./components/About";
import Booking from "./components/Booking";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="grain relative min-h-screen bg-ink text-cream">
      {/* Ambient burgundy / pink gradients */}
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden" aria-hidden>
        <div className="absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-burgundy/50 blur-[140px]" />
        <div className="absolute top-[20%] -right-48 h-[30rem] w-[30rem] rounded-full bg-pink/10 blur-[140px]" />
        <div className="absolute bottom-[-10rem] left-1/3 h-[32rem] w-[32rem] rounded-full bg-burgundy-2 blur-[160px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,31,122,0.08),transparent_55%)]" />
      </div>

      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Problem />
          <Method />
          <Results />
          <About />
          <Booking />
          <FAQ />
        </main>
        <Footer />
      </div>
    </div>
  );
}
