import BenefitsGrid from '@/components/sections/benefits-grid';
import FaqAccordion from '@/components/sections/faq-accordion';
import HeroSection from '@/components/sections/hero-section';
import { CoreFeatures } from '@/components/sections/core-features';
import ToolsTab from '@/components/sections/tools-tab';
import PricingSection from '@/components/sections/pricing';
import TargetAudience from '@/components/sections/target-audience';
import Categories from '@/components/sections/categories';
import Link from 'next/link';

import Reassurance from '@/components/sections/reassurance';

export default async function Home() {
  return (
    <>
      <HeroSection />
      <CoreFeatures />
      <ToolsTab />
      <BenefitsGrid />
      <TargetAudience />
      <Categories />
      <PricingSection />
      <Reassurance />
      <FaqAccordion />
    </>
  );
}
