import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyInteresting from './components/WhyInteresting';
import RouteSection from './components/RouteSection';
import Roles from './components/Roles';
import Calculator from './components/Calculator';
import Potential from './components/Potential';
import Faq from './components/Faq';
import FinalCta from './components/FinalCta';

function App() {
  const [price, setPrice] = useState('');

  return (
    <div className="min-h-screen bg-night font-body text-ink">
      <Header />
      <main>
        <Hero />
        <WhyInteresting />
        <RouteSection />
        <Roles />
        <Calculator price={price} onChangePrice={setPrice} />
        <Potential price={price} />
        <Faq />
        <FinalCta />
      </main>
    </div>
  );
}

export default App;
