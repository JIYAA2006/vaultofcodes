import AnimatedBackground from './components/AnimatedBackground';
import Cta from './components/Cta';
import Footer from './components/Footer';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Navbar from './components/Navbar';
import Programs from './components/Programs';
import Software from './components/Software';
import Statistics from './components/Statistics';
import WhatWeDo from './components/WhatWeDo';
import WhyVaultofCodes from './components/WhyVaultofCodes';
import Community from './components/Community';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased">
      <AnimatedBackground />
      <div className="relative">
        <Navbar />
        <main>
          <Hero />
          <WhatWeDo />
          <Programs />
          <Software />
          <WhyVaultofCodes />
          <Statistics />
          <HowItWorks />
          <Community />
          <Cta />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
