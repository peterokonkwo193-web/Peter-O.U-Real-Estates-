import { Hero } from "@/components/home/hero";
import { CompanyStats } from "@/components/home/stats";
import { FeaturedListings } from "@/components/home/featured-listings";
import { FeaturedLocations } from "@/components/home/featured-locations";
import { InvestmentTeaser } from "@/components/home/investment-teaser";
import { LuxuryGallery } from "@/components/home/gallery";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { RecentProperties } from "@/components/home/recent-properties";
import { Testimonials } from "@/components/home/testimonials";
import { Partners } from "@/components/home/partners";
import { NewsletterBanner } from "@/components/home/newsletter-banner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CompanyStats />
      <FeaturedListings />
      <FeaturedLocations />
      <InvestmentTeaser />
      <LuxuryGallery />
      <WhyChooseUs />
      <RecentProperties />
      <Testimonials />
      <Partners />
      <NewsletterBanner />
    </>
  );
}
