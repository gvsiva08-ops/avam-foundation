import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import Statistics from "../components/sections/Statistics";
import Programs from "../components/sections/Programs";
import About from "../components/sections/About";

function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <Hero />
      <Statistics />
      <Programs />
      <About />
    </main>
  );
}

export default HomePage;