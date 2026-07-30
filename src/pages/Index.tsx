import { Navbar } from "@/components/Navbar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { About } from "@/components/sections/About";
import { Coverage } from "@/components/sections/Coverage";
import { Credentials } from "@/components/sections/Credentials";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Credentials />
        <Services />
        <About />
        <InstagramSection />
        <Testimonials />
        <Process />
        <Coverage />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Index;
