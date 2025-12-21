import Hero from '@/components/Hero';
import CurrentFocus from '@/components/CurrentFocus';
import Timeline from '@/components/Timeline';
import ProjectSpotlight from '@/components/ProjectSpotlight';
import Leadership from '@/components/Leadership';
import TechStack from '@/components/TechStack';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <CurrentFocus />
      <Timeline />
      <ProjectSpotlight />
      <Leadership />
      <TechStack />
      <Footer />
    </main>
  );
}
