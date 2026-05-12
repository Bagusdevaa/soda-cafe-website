import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { DayTimeline } from '@/components/sections/DayTimeline';
import { DualConcept } from '@/components/sections/DualConcept';
import { FindUs } from '@/components/sections/FindUs';
import { Franchise } from '@/components/sections/Franchise';
import { Hero } from '@/components/sections/Hero';
import { Menu } from '@/components/sections/Menu';
import { Reviews } from '@/components/sections/Reviews';
import { TheSpace } from '@/components/sections/TheSpace';
import { LiquidGap } from '@/components/ui/LiquidDivider';
import { MarqueeStrip } from '@/components/ui/MarqueeStrip';
import { MARQUEE_ITEMS } from '@/lib/data';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <LiquidGap from="#1A3A2A" to="#0D1F17" />
      <DualConcept />
      <LiquidGap from="#0D1F17" to="#F5F7F2" />
      <TheSpace />
      <MarqueeStrip items={MARQUEE_ITEMS} />
      <Menu />
      <DayTimeline />
      <Reviews />
      <Franchise />
      <LiquidGap from="#0D1F17" to="#F5F7F2" />
      <FindUs />
      <Footer />
    </>
  );
}
