"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Droplets, MapPin, Wrench } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="medium"
        sizing="largeSizeMediumTitles"
        background="fluid"
        cardStyle="soft-shadow"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Acasă",
          id: "hero",
        },
        {
          name: "Despre Noi",
          id: "about",
        },
        {
          name: "Servicii",
          id: "features",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Best Instal SRL"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "gradient-bars",
      }}
      title="Execuție impecabilă. Zi de zi."
      description="Branșamente apă și canal, demolări, pavaje, subtraversări. O echipă serioasă, utilată profesional, care termină lucrarea corect — prima dată."
      buttons={[
        {
          text: "Solicită ofertă gratuită",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/construction-site-silhouette-sky-city-material_1127-2350.jpg?_wi=1",
          imageAlt: "Echipa la lucru",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/male-worker-with-bulldozer-sand-quarry_1303-28094.jpg?_wi=1",
          imageAlt: "Utilaj pe santier",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/senior-man-taking-walk-outdoors-city_23-2150579697.jpg?_wi=1",
          imageAlt: "Pavaje curte",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-house-blueprints-with-yellow-helmet_329181-3497.jpg",
          imageAlt: "Planificare santier",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-ongoing-construction-with-tracks-bulldozer-abandoned-land_181624-32699.jpg",
          imageAlt: "Lucrari utilitati",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/professional-repairmen-enlisted-air-conditioner-check-refilling-freon-expert-african-american-mechanic-colleague-using-manometers-precisely-measure-pressure-condenser_482257-65757.jpg",
          imageAlt: "Echipa Best Instal",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Experiență și Profesionalism"
      description="Best Instal SRL este partenerul tău de încredere pentru infrastructura subterană. Punem preț pe punctualitate, calitate și o comunicare transparentă pentru fiecare proiect, indiferent de complexitate."
      imageSrc="http://img.b2bpic.net/free-photo/site-engineer-construction-site_53876-42833.jpg"
      imageAlt="Echipa Best Instal la lucru"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={false}
      features={[
        {
          title: "Branșamente Apă/Canal",
          description: "Conexiuni rapide și sigure pentru orice tip de proprietate.",
          bentoComponent: "reveal-icon",
          icon: Droplets,
          imageSrc: "http://img.b2bpic.net/free-photo/construction-site-silhouette-sky-city-material_1127-2350.jpg?_wi=2",
          imageAlt: "professional construction worker underground pipes",
        },
        {
          title: "Demolări și Site Prep",
          description: "Pregătirea terenului pentru proiecte de construcții la orice scară.",
          bentoComponent: "reveal-icon",
          icon: Wrench,
          imageSrc: "http://img.b2bpic.net/free-photo/male-worker-with-bulldozer-sand-quarry_1303-28094.jpg?_wi=2",
          imageAlt: "excavator on construction site detail",
        },
        {
          title: "Pavaje și Subtraversări",
          description: "Soluții de pavare durabile și tehnici avansate de subtraversare.",
          bentoComponent: "reveal-icon",
          icon: MapPin,
          imageSrc: "http://img.b2bpic.net/free-photo/senior-man-taking-walk-outdoors-city_23-2150579697.jpg?_wi=2",
          imageAlt: "workers paving residential courtyard",
        },
      ]}
      title="Serviciile Noastre Specializate"
      description="Oferim soluții complete pentru proiecte de construcții și instalații, respectând standardele de calitate."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Construcții Vest",
        "Urban Dev",
        "Aqua Infrastructură",
        "Infrasud",
        "Modern Build",
        "Civil Works",
        "Paving Expert",
      ]}
      logos={[
        "http://img.b2bpic.net/free-vector/logo-company-called-company_779267-2432.jpg",
        "http://img.b2bpic.net/free-vector/flat-construction-template_23-2147740564.jpg",
        "http://img.b2bpic.net/free-vector/flat-labor-day-badge-collection_52683-18739.jpg",
        "http://img.b2bpic.net/free-vector/hand-drawn-construction-template-design_23-2149828306.jpg",
        "http://img.b2bpic.net/free-vector/hand-drawn-design-labour-day-labels_23-2148477942.jpg",
        "http://img.b2bpic.net/free-vector/gradient-handyman-quality-services-business-card-template_742173-5282.jpg",
        "http://img.b2bpic.net/free-vector/world-environment-day-lable-collection-with-ribbons_23-2147619628.jpg",
      ]}
      title="Parteneri de încredere"
      description="Colaborăm cu lideri din industrie pentru a asigura succesul fiecărui proiect."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Ion Mureșan",
          role: "Proprietar",
          company: "Rezidențial",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-young-man-pointing-camera_1262-3266.jpg?_wi=1",
        },
        {
          id: "2",
          name: "Maria Popa",
          role: "Project Manager",
          company: "Construcții Urbane",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-holding-schematics_23-2148269799.jpg",
        },
        {
          id: "3",
          name: "Andrei S.",
          role: "Dezvoltator",
          company: "Apartamente Nou",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-professional-partners-posing-photo-smiling-looking-camera-african-american-successful-office-employer-caucasian-businesswoman-taking-selfie-teamwork-business-concept_74855-6842.jpg",
        },
        {
          id: "4",
          name: "Elena V.",
          role: "Arhitect",
          company: "Design Studio",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-engineer-job-site-work-hours_23-2151589590.jpg",
        },
        {
          id: "5",
          name: "Radu T.",
          role: "Administrator",
          company: "Blocuri noi",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-young-man-pointing-camera_1262-3266.jpg?_wi=2",
        },
      ]}
      kpiItems={[
        {
          value: "150+",
          label: "Proiecte finalizate",
        },
        {
          value: "10+",
          label: "Ani experiență",
        },
        {
          value: "100%",
          label: "Clienti multumiti",
        },
      ]}
      title="Ce spun clienții noștri"
      description="Am ajutat numeroși proprietari și dezvoltatori să își ducă proiectele la bun sfârșit cu eficiență."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "gradient-bars",
      }}
      text="Sunteți gata să începeți proiectul? Echipa Best Instal este pregătită să vă ofere soluția optimă pentru orice lucrare de infrastructură."
      buttons={[
        {
          text: "Sună acum",
          href: "tel:+40700000000",
        },
        {
          text: "Solicită ofertă",
          href: "mailto:office@bestinstal.ro",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Despre Noi",
          items: [
            {
              label: "Cine suntem",
              href: "#about",
            },
            {
              label: "Portofoliu",
              href: "#features",
            },
          ],
        },
        {
          title: "Servicii",
          items: [
            {
              label: "Apă și Canal",
              href: "#features",
            },
            {
              label: "Demolări",
              href: "#features",
            },
            {
              label: "Pavaje",
              href: "#features",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Timișoara, România",
              href: "#",
            },
            {
              label: "office@bestinstal.ro",
              href: "mailto:office@bestinstal.ro",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Best Instal SRL. Toate drepturile rezervate."
      bottomRightText="Realizat cu profesionalism"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
