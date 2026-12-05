import { lazy, Suspense, useCallback, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { CosmicAtmosphereProvider } from './context/CosmicAtmosphereContext';
import GlobalCosmicEnvironment from './components/background/GlobalCosmicEnvironment';
import Preloader from './components/effects/Preloader';
import CustomCursor from './components/effects/CustomCursor';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';

const Education = lazy(() => import('./components/sections/Education'));
const FeaturedProject = lazy(() => import('./components/sections/FeaturedProject'));
const Skills = lazy(() => import('./components/sections/Skills'));
const Experience = lazy(() => import('./components/sections/Experience'));
const Contact = lazy(() => import('./components/sections/Contact'));
const Footer = lazy(() => import('./components/layout/Footer'));

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const handlePreloaderDone = useCallback(() => setPreloaderDone(true), []);

  return (
    <CosmicAtmosphereProvider>
      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'rgba(5, 8, 22, 0.92)',
            color: 'rgba(255, 255, 255, 0.9)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '12px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.875rem',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          },
          success: {
            iconTheme: { primary: '#4A7BF7', secondary: '#050816' },
          },
          error: {
            iconTheme: { primary: '#7C6AE8', secondary: '#050816' },
          },
        }}
      />

      <div className="hidden md:block">
        <CustomCursor />
      </div>

      <GlobalCosmicEnvironment />
      {!preloaderDone && <Preloader onComplete={handlePreloaderDone} />}

      <div>
        <Navbar />
        <main className="relative z-[1]">
          <Hero />
          <About />
          <Suspense fallback={null}>
            <Education />
            <FeaturedProject />
            <Skills />
            <Experience />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </CosmicAtmosphereProvider>
  );
}
