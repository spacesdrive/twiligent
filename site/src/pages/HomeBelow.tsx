import { MotionConfig } from 'motion/react';
import { useMotionPaused } from '@/lib/motion';
import { WorksWith } from '@/components/landing/home/WorksWith';
import { Mission } from '@/components/landing/home/Mission';
import { StepNav } from '@/components/landing/home/StepNav';
import { MeasureSection } from '@/components/landing/features/MeasureSection';
import { CompareSection } from '@/components/landing/features/CompareSection';
import { TrackSection } from '@/components/landing/features/TrackSection';
import { PublishSection } from '@/components/landing/features/PublishSection';
import { ReplySection } from '@/components/landing/features/ReplySection';
import { Integrations } from '@/components/landing/sections/Integrations';
import { Connectors } from '@/components/landing/sections/Connectors';
import { Facts } from '@/components/landing/sections/Facts';
import { Releases } from '@/components/landing/sections/Releases';
import { Faq } from '@/components/landing/sections/Faq';
import { Cta } from '@/components/landing/sections/Cta';

// the page below the hero, in the reference's order: what it runs on, the mission, four steps through the product,
// how to reach it from code, the facts, recent releases, questions and the call to action
export default function HomeBelow() {
  const [paused] = useMotionPaused();
  return (
    <MotionConfig reducedMotion={paused ? 'always' : 'user'}>
      <WorksWith />
      <div className="relative">
        <Mission />
        <MeasureSection />
        <CompareSection />
        <TrackSection />
        <PublishSection />
        <ReplySection />
        <StepNav />
      </div>
      <Integrations />
      <Connectors />
      <Facts />
      <Releases />
      <Faq />
      <Cta />
    </MotionConfig>
  );
}
