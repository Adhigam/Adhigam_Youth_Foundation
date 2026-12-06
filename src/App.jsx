import React, { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

const About = lazy(() => import('./components/About'));
const Programs = lazy(() => import('./components/Programs'));
const Impact = lazy(() => import('./components/Impact'));
const Events = lazy(() => import('./components/Events'));
const Gallery = lazy(() => import('./components/Gallery'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Volunteer = lazy(() => import('./components/Volunteer'));
const Donate = lazy(() => import('./components/Donate'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

const SectionFallback = () => <div className="min-h-[320px] bg-cream" aria-hidden="true" />;

function App() {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      <Hero />
      <Suspense fallback={<SectionFallback />}>
        <About />
        <Programs />
        <Impact />
        <Events />
        <Gallery />
        <Testimonials />
        <Volunteer />
        <Donate />
        <Contact />
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
