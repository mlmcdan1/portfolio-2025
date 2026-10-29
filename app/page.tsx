export const metadata = {
  title: 'Matthew McDaniel | Software Engineer',
  description: 'Editorial-style portfolio for Matthew McDaniel, entry-level software engineer.',
};

import Hero from '@/components/Hero';
import AboutPanel from '@/components/AboutPanel';
import LatestSection from '@/components/LatestSection';
import Footer from '@/components/Footer';
import AOSWrapper from '@/utils/AOSWrapper';

export default function Page() {
  return (
    <AOSWrapper>
      <div className="flex flex-col gap-8 pb-20">
        <Hero />
        <AboutPanel />
        <LatestSection />
        <Footer />
      </div>
    </AOSWrapper>
  );
}
