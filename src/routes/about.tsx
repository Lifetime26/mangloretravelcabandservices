import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout, GoldLink } from "@/components/SiteLayout";
import { BRAND, whatsappLink } from "@/lib/booking";
import coastImage from "@/assets/murudeshwara.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Mangalore Travel Cabs And Taxi Services" },
      { name: "description", content: "15 years of taxi service experience in Mangalore. Get to know our local team, travel services and commitment to comfortable, dependable journeys." },
      { property: "og:title", content: "About Mangalore Travel Cabs And Taxi Services" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <section className="bg-navy-deep py-12 text-primary-foreground sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2 lg:gap-16">
          <div>
            <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-primary-foreground/75">
              <Link to="/" className="hover:text-gold">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">About Us</span>
            </nav>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">About Travels</p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.18] sm:text-5xl">15 Years Of Experience In Taxi Services</h1>
            <p className="mt-5 text-xl text-gold">Trusted Travels In Mangalore</p>
            <p className="mt-5 max-w-xl text-base leading-8 text-primary-foreground/80">Local knowledge, thoughtful service and comfortable journeys across Coastal Karnataka. Get to know the people behind your next ride.</p>
          </div>
          <figure className="overflow-hidden rounded-3xl">
            <img src={coastImage} alt="Murudeshwara temple beside the Arabian Sea on the Karnataka coast" className="aspect-[4/3] w-full object-cover" />
            <figcaption className="pt-3 text-sm text-primary-foreground/70">Murudeshwara, Coastal Karnataka</figcaption>
          </figure>
        </div>
      </section>
      <section className="bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-12 px-5 sm:space-y-16">
          <div className="grid gap-4 md:grid-cols-[240px_1fr] md:gap-12">
            <h2 className="font-display text-2xl font-bold text-primary">Rooted in Mangalore</h2>
            <p className="text-base leading-8 text-muted-foreground">At {BRAND}, we bring 15 years of taxi service experience to every journey. Based in Mangalore, we help families, pilgrims, holidaymakers and business travellers enjoy comfortable travel at reasonable fares. From a quick city ride to a planned getaway, our aim is to make your journey smooth from pickup to drop-off.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-[240px_1fr] md:gap-12">
            <h2 className="font-display text-2xl font-bold text-primary">Travel for every occasion</h2>
            <p className="text-base leading-8 text-muted-foreground">Our services include local taxi bookings, airport transfers, chauffeur-driven car rentals and outstation trips. Whether you are heading to a business meeting, visiting temples along the coast or exploring Karnataka with your family, our experienced local drivers help you travel with confidence. Choose from our range of vehicles to suit your group size, comfort preferences and budget.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-[240px_1fr] md:gap-12">
            <h2 className="font-display text-2xl font-bold text-primary">Care in every journey</h2>
            <p className="text-base leading-8 text-muted-foreground">We believe dependable travel starts with attentive service. Clean, air-conditioned vehicles, courteous drivers, timely pickups and clear quotes are at the heart of what we do. Our team takes time to understand your itinerary and helps you plan a ride that fits your needs, with convenient booking by phone or WhatsApp.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-[240px_1fr] md:gap-12">
            <h2 className="font-display text-2xl font-bold text-primary">Here when you need us</h2>
            <p className="text-base leading-8 text-muted-foreground">We are available 24/7 for your travel enquiries and bookings. For outstation journeys and longer tours, booking ahead gives us time to help arrange your preferred vehicle and travel plan. Get in touch with your dates and destination, and let us help make your next journey from Mangalore a comfortable one.</p>
          </div>
        </div>
      </section>
      <section className="bg-secondary py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="font-display text-3xl font-bold text-primary">Let’s plan your next journey</h2>
          <p className="mt-4 leading-7 text-muted-foreground">Share your dates, destination and group size. We’ll help you choose a vehicle and provide a clear quote.</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-5">
            <GoldLink href={whatsappLink(`Hi ${BRAND}, I would like to plan a trip. Please help me with a vehicle and quote.`)}>Plan Your Trip</GoldLink>
            <Link to="/fleet" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">Explore Our Cabs <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
