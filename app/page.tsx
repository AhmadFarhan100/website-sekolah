import { Navbar } from "@/components/ui/navbar";
import { Hero } from "@/components/ui/hero";
import { About } from "@/components/ui/about";
import { VisionMission } from "@/components/ui/vision-mission";
import { Teachers } from "@/components/ui/teachers";
import { Statistics } from "@/components/ui/statistics";
import { Gallery } from "@/components/ui/gallery";
import { Contact } from "@/components/ui/contact";
import { Footer } from "@/components/ui/footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <VisionMission />
      <Teachers />
      <Statistics />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}