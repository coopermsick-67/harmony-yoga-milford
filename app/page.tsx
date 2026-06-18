import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import TrustSection from "@/components/TrustSection";
import AboutSection from "@/components/AboutSection";
import GallerySection from "@/components/GallerySection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const SERVICES = [
  {
    title: "Vinyasa Flow",
    description: "Dynamic, breath-linked movement. Classes range from gentle flow to power vinyasa — pick your pace.",
  },
  {
    title: "Hot Yoga",
    description: "Heated to 95°F to deepen flexibility and detoxify. Modifications always offered for new students.",
  },
  {
    title: "Prenatal Yoga",
    description: "Safe, supportive classes for every trimester. Ease discomfort and prepare your body for birth.",
  },
  {
    title: "Meditation",
    description: "Guided mindfulness sessions to reduce stress and build focus. No experience necessary.",
  },
  {
    title: "Private Sessions",
    description: "One-on-one instruction tailored to your goals — injury recovery, advanced poses, or personal practice.",
  },
  {
    title: "Teacher Training",
    description: "200-hour certified program. Deepen your practice and learn to share it with others.",
  },
  {
    title: "Workshops",
    description: "Monthly specialty workshops — from arm balances to anatomy. Open to all levels.",
  },
];

const TRUST_BADGES = [
  "8 Years Serving Milford",
  "175+ Five-Star Reviews",
  "Certified Instructors",
];

const TESTIMONIALS = [
  {
    name: "Emily R.",
    text: "I walked in nervous and left feeling like I'd found my people. Priya's classes changed my relationship with my body.",
    rating: 5,
  },
  {
    name: "Marcus T.",
    text: "As a guy who thought yoga wasn't for me, I was wrong. The instructors make everyone feel welcome.",
    rating: 5,
  },
  {
    name: "Linda S.",
    text: "The prenatal classes got me through my pregnancy. I felt stronger and more prepared for delivery.",
    rating: 5,
  },
];

const STATS = [
  { value: "8", label: "Years Teaching" },
  { value: "50+", label: "Classes Per Week" },
  { value: "2000+", label: "Students Served" },
  { value: "4.9", label: "Star Rating" },
];

const GALLERY_IMAGES = [
  { alt: "Main studio space", caption: "Our bright, open main studio" },
  { alt: "Hot yoga room", caption: "Heated studio for hot yoga classes" },
  { alt: "Meditation corner", caption: "Quiet meditation and mindfulness space" },
  { alt: "Outdoor class", caption: "Seasonal outdoor sessions in the park" },
  { alt: "Prenatal class", caption: "Specialized prenatal yoga instruction" },
  { alt: "Teacher training", caption: "200-hour teacher training program" },
];

const FAQ_ITEMS = [
  {
    question: "I've never done yoga before. Is that okay?",
    answer: "Absolutely. Most of our students started as complete beginners. Our instructors offer modifications for every pose, and our intro classes are designed specifically for newcomers.",
  },
  {
    question: "What should I bring to my first class?",
    answer: "Just yourself and water. We have mats, blocks, straps, and blankets available for free. Wear comfortable clothing you can move in.",
  },
  {
    question: "How does the free class work?",
    answer: "First-time students get one free class of your choice. Just show up 10 minutes early and let the front desk know it's your first time. No strings attached.",
  },
  {
    question: "Is hot yoga safe for beginners?",
    answer: "Yes, with proper hydration. Our hot yoga classes are kept at a moderate 95°F. Instructors guide you through every session and encourage breaks as needed.",
  },
  {
    question: "Do you offer private sessions?",
    answer: "Yes. Private one-on-one sessions are available for injury recovery, advanced practice, or personal goals. Call us to schedule.",
  },
  {
    question: "What's your class cancellation policy?",
    answer: "You can cancel up to 2 hours before class with no charge. Late cancellations within 2 hours may be subject to a fee.",
  },
];

export default function Home() {
  return (
    <>
      <Navbar businessName="Harmony Yoga" phone="(513) 555-2506" />
      <main>
        <Hero
          businessName="Harmony Yoga Studio"
          headline="Breathe. Move. Transform."
          subheadline="A welcoming space for every body — from beginners to advanced practitioners."
          primaryCta="Try a Free Class"
          secondaryCta="View Classes"
          phone="(513) 555-2506"
          serviceArea="Milford, OH and surrounding areas"
          trustBadges={TRUST_BADGES}
        />
        <ServicesSection services={SERVICES} />
        <TrustSection
          rating={4.9}
          reviewCount={175}
          testimonials={TESTIMONIALS}
          badges={TRUST_BADGES}
        />
        <AboutSection
          headline="More Than a Studio. A Community."
          story="Priya Sharma founded Harmony Yoga Studio in 2018 after a decade of teaching in Cincinnati. She wanted to create a space where Milford locals could find stillness without driving 30 minutes. Today, Harmony welcomes students of all levels — from first-timers to teacher trainees — in a warm, judgment-free environment."
          ownerName="Priya Sharma"
          stats={STATS}
        />
        <GallerySection images={GALLERY_IMAGES} />
        <FAQSection items={FAQ_ITEMS} />
        <ContactSection
          phone="(513) 555-2506"
          address="90 Main St, Milford, OH 45150"
          email="namaste@harmonymilford.com"
          hours="Mon-Fri 6am-9pm, Sat-Sun 8am-6pm"
          serviceArea="Milford, OH and surrounding areas"
        />
      </main>
      <Footer
        businessName="Harmony Yoga Studio"
        category="yoga and wellness"
        serviceArea="Milford, OH"
        phone="(513) 555-2506"
        address="90 Main St, Milford, OH 45150"
      />
    </>
  );
}
