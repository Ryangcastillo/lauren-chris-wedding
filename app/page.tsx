import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import PhotoGallery from './components/PhotoGallery';
import OurStory from './components/OurStory';
import EventDetails from './components/EventDetails';
import RSVPSection from './components/RSVPSection';
import Footer from './components/Footer';
import BackgroundVideo from './components/BackgroundVideo';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <PhotoGallery />
      <BackgroundVideo />
      <OurStory />
      <EventDetails />
      <RSVPSection />
      <Footer />
    </div>
  );
}
