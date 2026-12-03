import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { LogoProvider } from './context/LogoContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DivisionsSection } from './components/DivisionsSection';
import {
  FormulaRequestTool,
  type FormulaPrefill,
} from './components/FormulaRequestTool';
import { YieldCalculator } from './components/YieldCalculator';
import { B2BPortal } from './components/B2BPortal';
import { FaqLocationSection } from './components/FaqLocationSection';
import { Footer } from './components/Footer';
import { LogoCustomizerModal } from './components/LogoCustomizerModal';
import type { BusinessDivision } from './data/catalog';

export default function App() {
  const [formulaPrefill, setFormulaPrefill] = useState<FormulaPrefill | null>(null);

  const scrollToFormulaLab = () => {
    const el = document.getElementById('lineas-de-color');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectDivisionForQuote = (division: BusinessDivision) => {
    if (division.id === 'automotriz') {
      setFormulaPrefill({
        tab: 'automotriz',
        timestamp: Date.now(),
      });
    } else if (division.id === 'industrial') {
      setFormulaPrefill({
        tab: 'hogar-industria',
        line: 'Epóxico Industrial 2K (Pisos y Acero)',
        quantity: 'Cubeta 19 litros',
        timestamp: Date.now(),
      });
    } else {
      setFormulaPrefill({
        tab: 'hogar-industria',
        line: 'Acrílica Lavable (Interior / Exterior)',
        quantity: '1 galón (3.785 L)',
        timestamp: Date.now(),
      });
    }
    scrollToFormulaLab();
  };

  const handleTransferFromCalculator = (prefill: FormulaPrefill) => {
    setFormulaPrefill(prefill);
    scrollToFormulaLab();
  };

  return (
    <MotionConfig reducedMotion="user">
      <LogoProvider>
        <div className="min-h-screen flex flex-col bg-[#121417] text-white">
          <Navbar />
          <main className="flex-1">
            <HeroSection />
            <DivisionsSection onSelectDivisionForQuote={handleSelectDivisionForQuote} />
            <FormulaRequestTool prefill={formulaPrefill} />
            <YieldCalculator onTransferToQuote={handleTransferFromCalculator} />
            <B2BPortal />
            <FaqLocationSection />
          </main>
          <Footer />
          <LogoCustomizerModal />
        </div>
      </LogoProvider>
    </MotionConfig>
  );
}
