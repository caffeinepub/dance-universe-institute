import { useEffect } from 'react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import HomeHero from '@/components/sections/HomeHero';
import AboutTeaser from '@/components/sections/AboutTeaser';
import DanceStylesGrid from '@/components/sections/DanceStylesGrid';
import FeaturesBenefits from '@/components/sections/FeaturesBenefits';
import Services from '@/components/sections/Services';
import SocialProof from '@/components/sections/SocialProof';
import CTABand from '@/components/sections/CTABand';

export default function HomePage() {
  useDocumentMeta(
    'Dance Universe Institute - Step Into Confidence, Dance Into Excellence',
    'Premier dance institute in Ahmednagar with 10+ years of excellence. Learn Bollywood, Hip Hop, Contemporary, Classical and 20+ dance styles. Expert choreography by Mr. Sagar Alchetti.'
  );

  return (
    <div className="flex flex-col">
      <HomeHero />
      <AboutTeaser />
      <DanceStylesGrid />
      <FeaturesBenefits />
      <Services />
      <SocialProof />
      <CTABand />
    </div>
  );
}
