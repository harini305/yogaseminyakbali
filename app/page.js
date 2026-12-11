import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Studio from '@/components/Studio';
import Classes from '@/components/Classes';
import Schedule from '@/components/Schedule';
import Training from '@/components/Training';
import Teachers from '@/components/Teachers';
import Visit from '@/components/Visit';
import Footer from '@/components/Footer';
import Dialogs from '@/components/Dialogs';
import Motion from '@/components/Motion';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Studio />
        <Classes />
        <Schedule />
        <Training />
        <Teachers />
        <Visit />
      </main>
      <Footer />
      <WhatsAppFloat />
      <Dialogs />
      <Motion />
    </>
  );
}
