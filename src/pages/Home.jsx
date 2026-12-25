import Hero from "../sections/Hero";
import HorizontalGallery from "../sections/HorizontalGallery";
import ContactSection from "../components/ContactSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <HorizontalGallery />
      <ContactSection />
    </main>
  );
}