"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Coffee } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="large"
        background="blurBottom"
        cardStyle="solid"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="The Backyard Brew"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="The Backyard Brew"
      description="Hand-crafted coffee served with a smile in our cozy garden setting."
      buttons={[
        {
          text: "View Menu",
          href: "#products",
        },
        {
          text: "Visit Us",
          href: "#contact",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-beans_23-2148173344.jpg",
          imageAlt: "cozy backyard coffee shop",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/barista-is-preparing-cappuccino-blank-white-cup-spills-milk-foam-heart-shape-cafe-shop_346278-513.jpg",
          imageAlt: "cozy backyard coffee shop",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-beans-wooden-spoon-paper_114579-16912.jpg",
          imageAlt: "cozy backyard coffee shop",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/barista-pouring-milk-into-coffee-coffee-shop_1303-19413.jpg",
          imageAlt: "cozy backyard coffee shop",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/lifestyle-portrait-charming-young-brunette-green-silk-dress-sitting-city-cafe-terrace-drinking-morning-coffee-light-building-trees-background_197531-28174.jpg",
          imageAlt: "cozy backyard coffee shop",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-coffee-beans-organic-background_23-2148872803.jpg",
          imageAlt: "cozy backyard coffee shop",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="Our Story"
      title="A Garden-Fresh Approach"
      description="Born from a love for community and quality coffee, The Backyard Brew is more than a café; it's a neighborhood gathering spot."
      subdescription="We source the finest beans and roast them locally, ensuring every cup delivers a perfect experience."
      icon={Coffee}
      imageSrc="http://img.b2bpic.net/free-photo/smiley-friends-cafe-enjoying-their-time_23-2148735439.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyNine
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      features={[
        {
          title: "Locally Roasted",
          description: "Freshly roasted beans for optimal flavor.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-person-holding-roasted-coffee-beans_23-2148251689.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/big-hermetic-metallic-package-filled-with-freshly-baked-roasted-coffee_346278-412.jpg",
          buttonText: "Learn More",
        },
        {
          title: "Garden Seating",
          description: "Relax in our beautiful backyard garden.",
          imageSrc: "http://img.b2bpic.net/free-photo/cup-coffee-with-roasted-coffee-beans_23-2150698803.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/close-up-hand-pouring-milk-delicious-coffee-cup_23-2148865585.jpg",
          buttonText: "Learn More",
        },
        {
          title: "Expert Baristas",
          description: "Trained professionals behind every cup.",
          imageSrc: "http://img.b2bpic.net/free-photo/hands-with-coffee-beans_23-2147776822.jpg",
          titleImageSrc: "http://img.b2bpic.net/free-photo/coffee-bag-beans-white-table_23-2151989767.jpg",
          buttonText: "Learn More",
        },
      ]}
      title="Why Choose Us"
      description="Quality meets craftsmanship in every pour."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Classic Espresso",
          price: "$3.50",
          variant: "Hot",
          imageSrc: "http://img.b2bpic.net/free-photo/view-3d-coffee-cup_23-2151083718.jpg",
        },
        {
          id: "p2",
          name: "Iced Latte",
          price: "$5.00",
          variant: "Cold",
          imageSrc: "http://img.b2bpic.net/free-photo/iced-coffee-clear-glass-terrazzo-table_23-2151984964.jpg",
        },
        {
          id: "p3",
          name: "Cold Brew",
          price: "$4.50",
          variant: "Cold",
          imageSrc: "http://img.b2bpic.net/free-photo/blank-white-plastic-stand-up-pouch-bag-with-zipper-isolated_23-2151965909.jpg",
        },
        {
          id: "p4",
          name: "Pour Over",
          price: "$6.00",
          variant: "Hot",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-bean-bag-with-eucalyptus-roasted-coffee_23-2151989748.jpg",
        },
        {
          id: "p5",
          name: "Cappuccino",
          price: "$4.50",
          variant: "Hot",
          imageSrc: "http://img.b2bpic.net/free-photo/iced-coffee-glass-terrazzo-table_23-2151984965.jpg",
        },
        {
          id: "p6",
          name: "Flat White",
          price: "$4.00",
          variant: "Hot",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-bag-with-coffee-beans-window_23-2151965869.jpg",
        },
      ]}
      title="Our Menu"
      description="Explore our selection of handcrafted beverages."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "10,000+",
          title: "Cups Served",
          description: "Quality coffee poured with love.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hands-holding-chickpeas-bag_23-2148972888.jpg",
        },
        {
          id: "m2",
          value: "500+",
          title: "Happy Neighbors",
          description: "Community members served annually.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-colleagues-chatting-break-time_23-2149308481.jpg",
        },
        {
          id: "m3",
          value: "20+",
          title: "Bean Origins",
          description: "Ethically sourced coffee beans.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-barista-with-two-cups-coffee_23-2148522978.jpg",
        },
      ]}
      title="Our Impact"
      description="Building community, one cup at a time."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          title: "Great Vibe",
          quote: "The best coffee in the neighborhood!",
          name: "John D.",
          role: "Regular",
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-good-looking-office-lady-enjoying-hot-coffee-holding-cup-sitttin-cafe-alone_197531-22846.jpg",
        },
        {
          id: "t2",
          title: "Amazing Garden",
          quote: "I love working from the garden area.",
          name: "Sarah L.",
          role: "Designer",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-satisfied-customer-making-ok-gesture_74855-2298.jpg",
        },
        {
          id: "t3",
          title: "Baristas are Pro",
          quote: "Consistent quality every single time.",
          name: "Mark K.",
          role: "Coffee Enthusiast",
          imageSrc: "http://img.b2bpic.net/free-photo/dreamy-wrinkled-woman-pensioner-with-blonde-hair-minimal-makeup-dressed-warm-grey-sweater-dreams-about-something-pleasant-drinks-coffee_273609-46818.jpg",
        },
        {
          id: "t4",
          title: "My Morning Spot",
          quote: "I never skip a morning here.",
          name: "Emily P.",
          role: "Teacher",
          imageSrc: "http://img.b2bpic.net/free-photo/team-young-colleagues-having-meeting-cafe_273609-16250.jpg",
        },
        {
          id: "t5",
          title: "Cozy Atmosphere",
          quote: "Feels just like home.",
          name: "David W.",
          role: "Local",
          imageSrc: "http://img.b2bpic.net/free-photo/good-day-only-with-good-coffee_329181-2927.jpg",
        },
      ]}
      title="Community Love"
      description="What our customers are saying."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you offer vegan options?",
          content: "Yes, we have a variety of plant-based milk alternatives.",
        },
        {
          id: "f2",
          title: "Is there free Wi-Fi?",
          content: "Yes, we offer free high-speed Wi-Fi for all customers.",
        },
        {
          id: "f3",
          title: "Are you pet-friendly?",
          content: "Yes, our outdoor garden area is pet-friendly.",
        },
      ]}
      sideTitle="Common Questions"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Get In Touch"
      description="Have a question or want to host an event? Reach out to us."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/view-beautiful-woman-looking-away-with-coffee_197531-33702.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="The Backyard Brew"
      copyrightText="© 2024 The Backyard Brew | All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
