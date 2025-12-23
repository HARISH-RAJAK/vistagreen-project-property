import React, { Suspense } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const HeroSection = React.lazy(() => import('@/components/HeroSection'));
const AboutSection = React.lazy(() => import('@/components/AboutSection'));
const HighlightsSection = React.lazy(() => import('@/components/HighlightsSection'));
const AmenitiesSection = React.lazy(() => import('@/components/AmenitiesSection'));
const LocationSection = React.lazy(() => import('@/components/LocationSection'));
const GallerySection = React.lazy(() => import('@/components/GallerySection'));
const TestimonialsSection = React.lazy(() => import('@/components/TestimonialsSection'));
const CTASection = React.lazy(() => import('@/components/CTASection'));

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Suspense fallback={<div>Loading...</div>}>
        <HeroSection />
        <AboutSection />
        <HighlightsSection />
        <AmenitiesSection />
        <LocationSection />
        <GallerySection />
        <TestimonialsSection />
        <CTASection />
      </Suspense>
      <Footer />
    </main>
  );
};

export default Index;
