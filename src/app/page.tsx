import Hero from "@/components/Hero";
import FeatureGallery from "@/components/FeatureGallery";
import CollectionGrid from "@/components/CollectionGrid";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="max-w-[1440px] mx-auto min-h-screen">
      <Hero />
      <FeatureGallery />
      <CollectionGrid />
      <Services />
      <Testimonials />
      <FAQ />
      <section className="bg-petal-white py-48 lg:py-64 px-6 lg:px-20 text-center overflow-hidden">
        <div className="max-w-[1440px] mx-auto flex flex-col items-center justify-center">
          <h2 className="text-[18vw] lg:text-[15vw] leading-[0.8] font-display font-medium text-jet-black tracking-tighter select-none opacity-10 cursor-default">
            RAXPA
          </h2>
          <div className="h-px w-24 bg-jet-black/20 my-12"></div>
          <p className="text-sm md:text-lg font-bold uppercase tracking-[0.3em] text-jet-black opacity-40">
            Rare & Exotic Plant Association
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
