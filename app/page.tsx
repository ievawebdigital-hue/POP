'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  Star, 
  Menu, 
  X, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  Award, 
  Users, 
  Zap, 
  Sparkles, 
  ArrowUp, 
  ExternalLink, 
  Paintbrush, 
  Layers, 
  Home, 
  Building, 
  Scissors,
  Check
} from 'lucide-react';

// Contact details & WhatsApp preset builders
const PHONE_NUMBER_1 = "7088920598";
const PHONE_NUMBER_2 = "9759714003";
const CONTRACTOR_NUMBER = "7540885130";

const makeWhatsAppUrl = (text: string) => {
  return `https://wa.me/91${CONTRACTOR_NUMBER}?text=${encodeURIComponent(text)}`;
};

export default function HomeLandingPage() {
  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Back to top visible state
  const [backToTopVisible, setBackToTopVisible] = useState(false);

  // Gallery Filter & Lightbox state
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Before/After slider position (percentage 0 to 100)
  const [sliderPosition, setSliderPosition] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);

  // FAQ search and active accordion item state
  const [faqSearch, setFaqSearch] = useState('');
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setBackToTopVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Before & After slider move handler
  const handleSliderMove = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) { // Left mouse button clicked and dragged
      handleSliderMove(e.clientX);
    }
  };

  // Data Definition: Services
  const services = [
    {
      id: 'cemented-pop',
      title: 'Cemented POP Design',
      desc: 'Heavy-duty, weather-resistant cemented plaster of Paris designs crafted for both interior highlights and grand exterior facades.',
      benefits: ['Crack-proof formula', 'Elegant smooth texture', 'Ideal for pillars & elevation'],
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      whatsappMsg: 'Hi BURRAKH POP, I want to get a price quotation for Cemented POP Design work at my property.',
    },
    {
      id: 'false-ceiling',
      title: 'False Ceiling Installation',
      desc: 'Luxurious designer false ceilings utilizing premium Gypsum, architectural metal grid systems, and custom ambient lighting layouts.',
      benefits: ['Thermal & acoustic insulation', 'Conceals wiring completely', 'Custom spot & cove lights'],
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
      whatsappMsg: 'Hi BURRAKH POP, I would like to schedule a free site visit for False Ceiling work in Dehradun.',
    },
    {
      id: 'pvc-panels',
      title: 'PVC Wall & Ceiling Panels',
      desc: 'Waterproof, termite-resistant PVC panels available in luxurious wood-grain, marble, and contemporary high-gloss textures.',
      benefits: ['100% moisture & water proof', 'Zero maintenance required', 'Super-fast 1-day installation'],
      image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80',
      whatsappMsg: 'Hi BURRAKH POP, I am looking for PVC wall and ceiling panel installation. Please share the rate chart.',
    },
    {
      id: 'decorative-ceiling',
      title: 'Decorative Ceiling Design',
      desc: 'Exclusive custom hand-carved borders, central medallions, floral cornices, and artistic circular dome plasterwork.',
      benefits: ['Bespoke artistic details', 'Matches modern & classic decor', 'High-density premium plaster'],
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      whatsappMsg: 'Hi BURRAKH POP, I am interested in custom Decorative POP Ceilings. Can you share catalogs?',
    },
    {
      id: 'pillar-design',
      title: 'Structural Pillar Design',
      desc: 'Make your indoor or gate pillars look majestic. Premium Roman-style, fluted, and geometrical decorative pillar moldings.',
      benefits: ['Increases property value', 'Durable high-impact cement base', 'Symmetrical handcrafted precision'],
      image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80',
      whatsappMsg: 'Hi BURRAKH POP, I want to discuss Pillar Designs for my residential property.',
    },
    {
      id: 'boundary-wall',
      title: 'Boundary Wall Decorative Design',
      desc: 'Elevate your home exterior elevation with premium cement plaster moldings, linear modern grooves, and textured boundary designs.',
      benefits: ['Extreme weather endurance', 'Stunning curb appeal', 'Premium luxury look from outside'],
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
      whatsappMsg: 'Hi BURRAKH POP, I want an exterior boundary wall molding design quote.',
    },
    {
      id: 'residential-pop',
      title: 'Residential POP Packages',
      desc: 'Turnkey interior plastering, false ceilings, and wall panel systems customized for modern kitchens, master bedrooms, and main halls.',
      benefits: ['Dust-free vacuum installation', 'Child-safe non-toxic materials', 'Personalized design blueprinting'],
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
      whatsappMsg: 'Hi BURRAKH POP, I need complete residential false ceiling and POP services for my house.',
    },
    {
      id: 'commercial-pop',
      title: 'Commercial Ceiling Contracts',
      desc: 'Heavy-duty linear false ceilings, fire-retardant panels, and premium decorative plaster for showrooms, offices, and restaurants.',
      benefits: ['Strict compliance with fire safety', 'Nondisruptive night-shift work', 'Fast commercial scaling'],
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      whatsappMsg: 'Hi BURRAKH POP, I want to discuss commercial POP and ceiling contracts for our business venue.',
    }
  ];

  // Data Definition: Why Choose Us
  const whyChooseUsData = [
    { title: 'Experienced Craftsmanship', text: 'Over 20+ years of dedicated POP handcrafting and building. Led by Meherban, our team is known for unmatched precision.', icon: Award },
    { title: 'Latest 2026 Designs', text: 'Access our catalog of 500+ modern, premium trends including magnetic track-light ceilings and minimalist wooden PVC layouts.', icon: Sparkles },
    { title: 'High-Grade Materials', text: 'We use genuine high-purity Plaster of Paris, authentic anti-rust galvanized iron (GI) channels, and durable high-density PVC panels.', icon: ShieldCheck },
    { title: 'Affordable Direct Rates', text: 'We work directly with you. No middlemen, no builders commissions, and zero hidden costs on our itemized material sheets.', icon: Zap },
    { title: 'Custom Architectural Designs', text: 'Every layout is custom fit. We measure and design ceilings that maximize your rooms height, light reflection, and ventilation.', icon: Paintbrush },
    { title: 'Fast Delivery & Site Cleanup', text: 'We value your time. We execute projects at rapid speed, delivering spotless site cleanups immediately post-installation.', icon: Clock },
    { title: 'Local Trusted Contractor', text: 'Deeply trusted across Dehradun, Uttarakhand. We offer reliable post-project warranty support for structural plaster strength.', icon: Users },
    { title: 'Free Estimates & Site Visits', text: 'Get an absolute transparent quotation. We visit your property for detailed measurements for ₹0 with absolutely no obligations.', icon: CheckCircle2 }
  ];

  // Data Definition: Gallery
  const galleryItems = [
    { id: 1, category: 'False Ceilings', title: 'Minimalist Cove Bedroom Ceiling', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80' },
    { id: 2, category: 'POP Work', title: 'Handcarved Plaster Medallion', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80' },
    { id: 3, category: 'PVC Panels', title: 'Luxury Wooden PVC Wall Panel', image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=800&q=80' },
    { id: 4, category: 'Pillars & Boundary Walls', title: 'Modern Gate Pillars Moldings', image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80' },
    { id: 5, category: 'False Ceilings', title: 'Geometric Gypsum Hall Ceiling', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80' },
    { id: 6, category: 'Pillars & Boundary Walls', title: 'Exterior Elevation Plaster Work', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80' },
    { id: 7, category: 'PVC Panels', title: 'High-Gloss Fluted Panel Layout', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80' },
    { id: 8, category: 'POP Work', title: 'Luxury Classical Crown Molding', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80' }
  ];

  const filteredGallery = activeFilter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  // Data Definition: Process Timeline
  const processTimeline = [
    { step: '01', title: 'WhatsApp Inquiry', desc: 'Send us your basic ideas, reference designs, or room size. Get instant guidance from Meherban Contractor.' },
    { step: '02', title: 'Free Site Visit', desc: 'We visit your site in Dehradun at a time that works for you. No visiting fees, completely free.' },
    { step: '03', title: 'Precise Measurement', desc: 'We take exact measurements of your walls and ceilings, inspecting moisture levels and structural state.' },
    { step: '04', title: 'Design Discussion', desc: 'Browse through our expansive catalog of contemporary 2026 plaster designs and select the style that matches your dream home.' },
    { step: '05', title: 'Transparent Quotation', desc: 'We provide an itemized pricing layout listing the precise material quantities and transparent labor rates. Zero hidden charges.' },
    { step: '06', title: 'Premium Material Check', desc: 'High-quality materials are delivered directly to your site. You verify the brands and material grade before work starts.' },
    { step: '07', title: 'Craftsman Execution', desc: 'Our highly trained artisans carry out plastering and framing using advanced tools to ensure perfect alignment and zero sagging.' },
    { step: '08', title: 'Spotless Handover', desc: 'We conduct rigorous light testing across all corners, vacuum away dust, and hand over your luxurious new ceiling!' }
  ];

  // Data Definition: Google Reviews Ready Placeholder
  const googleReviews = [
    { name: 'Rajeev Negi', rating: 5, date: 'June 2026', text: 'Meherban contractor and his team did an outstanding job with the false ceiling of our new home in Banjarawala. The alignment of coves and lighting channels is absolutely perfect! Honest pricing and very respectful team.', area: 'Banjarawala' },
    { name: 'Priya Sharma', rating: 5, date: 'May 2026', text: 'Highly recommend BURRAKH team. They installed gorgeous wooden PVC panels in our living room and a premium pop ceiling in our bedroom. Completed the work 2 days before the deadline!', area: 'Rajpur Road' },
    { name: 'Amit Dobhal', rating: 5, date: 'April 2026', text: 'The boundary wall molding and gate pillar designs they completed look majestic. Passersby often ask us who did the plasterwork. Best exterior POP contractor in Dehradun.', area: 'Patel Nagar' },
    { name: 'Sanjay Rawat', rating: 5, date: 'March 2026', text: 'We hired them for our office ceiling in Dehradun. Extremely professional execution with minimal dust. They worked during night hours to avoid disturbing our daily business operations.', area: 'GMS Road' }
  ];

  // Data Definition: Service Areas for Local SEO
  const serviceAreas = [
    'Dehradun City', 'Banjarawala', 'Patel Nagar', 'Prem Nagar', 'Raipur', 
    'Doiwala', 'Mussoorie', 'Haridwar', 'Rishikesh', 'Clement Town', 
    'Vikas Nagar', 'Sahaspur', 'Herbertpur', 'Kanhaiya Vihar', 'Rajpur Road', 
    'GMS Road', 'Subhash Nagar', 'Karanpur', 'Dharampur', 'Dehrakhas'
  ];

  // Data Definition: 20 SEO-Optimized FAQs
  const faqList = [
    { q: 'What makes BURRAKH POP the best contractor in Dehradun?', a: 'With over 20 years of experience, direct-contractor affordable pricing, a zero-obligation free site visit, and a highly skilled team of local artisans, we provide premium craftsmanship and long-term warranties for all POP & ceiling designs.' },
    { q: 'How is the false ceiling cost calculated in Dehradun?', a: 'Pricing is primarily calculated on a square foot basis. It starts from ₹95/sq.ft for premium False Ceilings, ₹75/sq.ft for PVC panels, and ₹115/sq.ft for Cemented POP work. The actual price depends on the selected design complexity, lighting coves, and site conditions.' },
    { q: 'Do you charge for taking measurements or site visits?', a: 'Absolutely not! We offer 100% Free Site Visits and accurate dimension measurements across Banjarawala, Raipur, Patel Nagar, and all of Dehradun, with no obligations.' },
    { q: 'What materials do you use for False Ceilings?', a: 'We use premium high-strength Plaster of Paris (POP), authentic moisture-resistant Gypsum sheets, and heavy-duty, rust-proof galvanized iron (GI) metal channels for solid, sag-free support framing.' },
    { q: 'Are PVC wall and ceiling panels suitable for humid rooms?', a: 'Yes, PVC panels are 100% waterproof, termite-proof, and anti-corrosive. They are perfect for walls or ceilings that experience moisture, dampness, or leakages.' },
    { q: 'How many days does it take to complete false ceiling in a living room?', a: 'Normally, a standard living room ceiling takes 3 to 5 days, depending on the complexity of the POP cove lighting shapes and plaster curing time.' },
    { q: 'What is the main difference between POP and Gypsum board false ceilings?', a: 'Gypsum boards are factory-made sheets that are mounted quickly with fewer joints, while POP is a powder applied manually on a wire mesh, allowing for highly intricate, customized, and artistic hand-carved classical designs.' },
    { q: 'Can you work on commercial buildings like offices and hotels in Rishikesh or Mussoorie?', a: 'Yes! We actively undertake large-scale commercial ceiling contracts for hotels, showrooms, offices, and cafes across Dehradun, Rishikesh, Mussoorie, and Haridwar.' },
    { q: 'Do you provide warranties on structural plaster or ceilings?', a: 'Yes, we stand behind our workmanship. We provide full warranty support against cracking, sagging, or frame loose-joints under normal room conditions.' },
    { q: 'Do we need to vacate the house during false ceiling installation?', a: 'Not necessarily. We employ dust-minimizing cutting techniques and clean up the work site daily. For a single room installation, vacating the house is not required.' },
    { q: 'How do you handle lighting wiring in false ceilings?', a: 'We install high-quality fire-retardant flexible conduits inside the ceiling frame. Our team places wires at precise spots for coves, strip lights, and spotlights before finishing the ceiling surface.' },
    { q: 'What is cemented POP, and where is it used?', a: 'Cemented POP is a highly durable mixture of Portland cement and plaster compounds designed for high-strength outdoor applications, such as gate pillars, exterior boundary wall designs, and elevation panels.' },
    { q: 'Can I choose my own design or do you provide a design catalog?', a: 'Both! We have a catalog of over 500+ latest design drawings (modern, classical, minimalist, circular, wooden-mix) and can also replicate any photo or architectural drawing you share.' },
    { q: 'Do you offer services in Prem Nagar and Clement Town?', a: 'Yes, we cover Prem Nagar, Clement Town, Patel Nagar, Raipur, Banjarawala, Doiwala, and all surrounding areas of Dehradun district.' },
    { q: 'How long does a POP false ceiling last?', a: 'With premium materials and proper frame leveling like we do, a POP false ceiling easily lasts 20 to 30 years without any sagging or structural issues.' },
    { q: 'Can PVC panels be painted?', a: 'PVC panels come pre-finished with realistic colors, textures, and protective coatings, so they do not require any painting or polishing.' },
    { q: 'How do I clean and maintain my false ceiling?', a: 'For gypsum and POP ceilings, regular dusting with a soft brush or micro-fiber cloth is sufficient. PVC panels can be wiped clean with a damp cloth if they get dirty.' },
    { q: 'What is the minimum height required for false ceiling installation?', a: 'We require a minimum room height of 9 feet, as a typical false ceiling drops down by about 4 to 6 inches to hide wiring, frames, and lighting.' },
    { q: 'Do you collaborate with independent architects or interior designers?', a: 'Yes, we regularly collaborate with leading architects, engineers, and interior decorators in Uttarakhand, executing their exact layout drafts on-site with high precision.' },
    { q: 'How do we book a free estimate with BURRAKH POP?', a: 'You can tap the WhatsApp or Call button on our website! Meherban Contractor will directly answer your query, clarify pricing, and schedule a convenient site visit for you.' }
  ];

  const filteredFaqs = faqList.filter(
    faq => faq.q.toLowerCase().includes(faqSearch.toLowerCase()) || 
           faq.a.toLowerCase().includes(faqSearch.toLowerCase())
  );

  return (
    <div className="relative min-h-screen bg-charcoal-900 font-sans text-stone-200 scroll-smooth">
      
      {/* GLOBAL TOP ACTION BAR */}
      <div className="bg-charcoal-950 text-gold-300 text-xs py-2 px-4 flex justify-between items-center z-50 relative border-b border-white/5 font-mono">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Free Site Visit
          </span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline">Banjarawala Road, Kanhaiya Vihar, Dehradun</span>
        </div>
        <div className="flex gap-4">
          <a href={`tel:${CONTRACTOR_NUMBER}`} className="hover:text-white transition flex items-center gap-1">
            <Phone size={12} /> Contact Contractor: {CONTRACTOR_NUMBER}
          </a>
        </div>
      </div>

      {/* STICKY HEADER */}
      <header className="sticky top-0 z-40 bg-[#0F0F0F]/90 backdrop-blur-md border-b border-white/5 shadow-xl transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center gap-4">
          
          {/* Logo Brand block */}
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group">
            <Image 
              src="/logo.png" 
              alt="BURRAKH POP Logo" 
              width={40} 
              height={40} 
              className="w-8 h-8 sm:w-10 sm:h-10 object-contain rounded-md"
              priority
            />
            <div className="flex flex-col">
              <span className="font-serif text-base sm:text-lg font-bold text-white tracking-widest flex items-center gap-1.5">
                BURRAKH <span className="text-[#C5A059] font-sans text-[10px] border border-[#C5A059] px-1 rounded">POP</span>
              </span>
              <span className="text-[8.5px] uppercase tracking-[0.2em] text-stone-400 font-mono">Ceiling &amp; Decorative Experts</span>
            </div>
          </a>

          {/* Desktop Nav links */}
          <nav className="hidden lg:flex lg:gap-5 xl:gap-7 items-center text-xs uppercase tracking-wider text-stone-300 font-medium whitespace-nowrap shrink">
            <a href="#about" className="hover:text-[#C5A059] transition">About Us</a>
            <a href="#services" className="hover:text-[#C5A059] transition">Services</a>
            <a href="#why-choose-us" className="hover:text-[#C5A059] transition">Why Us</a>
            <a href="#gallery" className="hover:text-[#C5A059] transition">Gallery</a>
          </nav>

          {/* CTA Buttons in Header */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <a 
              href={`tel:${CONTRACTOR_NUMBER}`} 
              className="bg-white/5 hover:bg-white/10 text-white font-medium text-xs px-3.5 py-2 rounded-lg flex items-center gap-1.5 border border-white/5 hover:border-[#C5A059]/30 transition"
              id="header_call_button"
            >
              <Phone size={13} className="text-[#C5A059]" />
              <span>Call Now</span>
            </a>
            <a 
              href={makeWhatsAppUrl("Hello BURRAKH POP, I visited your website and would like to talk regarding false ceiling work.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-500 text-white font-semibold text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-md shadow-green-900/20 hover:shadow-green-500/10 transition animate-pulse-whatsapp"
              id="header_whatsapp_button"
            >
              <MessageCircle size={14} />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile hamburger toggle */}
          <button 
            className="lg:hidden text-white hover:text-[#C5A059] transition p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-[108px] inset-x-0 bg-charcoal-950 border-b border-white/5 z-30 p-6 flex flex-col gap-4 lg:hidden shadow-2xl font-mono text-stone-200"
          >
            <div className="grid grid-cols-2 gap-4 text-xs uppercase tracking-wider">
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#C5A059] border-b border-white/5">About Us</a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#C5A059] border-b border-white/5">Services</a>
              <a href="#why-choose-us" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#C5A059] border-b border-white/5">Why Choose Us</a>
              <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#C5A059] border-b border-white/5">Gallery</a>
            </div>
            <div className="flex flex-col gap-2.5 pt-4 mt-2 border-t border-white/5">
              <div className="text-[10px] text-stone-400 text-center uppercase tracking-widest font-sans mb-1">Direct Contact info</div>
              <a 
                href={`tel:${CONTRACTOR_NUMBER}`} 
                className="bg-white/5 hover:bg-white/10 text-white font-medium py-3 rounded-lg text-sm text-center flex items-center justify-center gap-2 border border-white/5 hover:border-[#C5A059]/30 transition"
              >
                <Phone size={15} className="text-[#C5A059]" />
                Call Meherban: {CONTRACTOR_NUMBER}
              </a>
              <a 
                href={makeWhatsAppUrl("Hi BURRAKH POP, I visited your mobile site and need a free quotation visit.")}
                className="bg-green-600 hover:bg-green-500 text-white font-semibold py-3 rounded-lg text-sm text-center flex items-center justify-center gap-2 shadow-lg shadow-green-900/30 transition animate-pulse-whatsapp"
              >
                <MessageCircle size={16} />
                Get Free Estimate on WhatsApp
              </a>
              <div className="flex justify-around text-[11px] text-stone-400 mt-2">
                <span>Irfan: {PHONE_NUMBER_1}</span>
                <span>•</span>
                <span>{PHONE_NUMBER_2}</span>
              </div>
            </div>
          </motion.div>
        )}
      </ AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-charcoal-900 text-white overflow-hidden py-16 px-4">
        {/* Background Image with absolute fill */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1920&q=80"
            alt="Luxury false ceiling crafted by professional contractor in Dehradun"
            fill
            priority
            className="object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/80 to-charcoal-900/45"></div>
          {/* Subtle gold decorative grid */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,160,69,0.08),transparent)]"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
          {/* Free Site Visit Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/5 border border-[#C5A059]/30 px-4 py-1.5 rounded-full text-[#C5A059] text-xs uppercase tracking-widest font-semibold mb-6 shadow-lg shadow-[#C5A059]/5"
          >
            <Sparkles size={13} className="text-[#C5A059]" />
            <span>✨ Free Site Visit &amp; Direct Rates in Dehradun</span>
          </motion.div>

          {/* Premium display typography main heading */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight max-w-4xl"
          >
            Premium POP &amp; <span className="text-[#C5A059] drop-shadow-sm font-sans font-extrabold italic uppercase block sm:inline">False Ceiling</span> Experts in Dehradun
          </motion.h1>

          {/* Subheading focusing on key benefits */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-sm sm:text-lg text-stone-300 max-w-3xl leading-relaxed font-light"
          >
            Transform your home or commercial space with durable Cemented POP, high-end False Ceilings, PVC Panels, elegant Pillar Designs, and Boundary Wall handiwork. Handcrafted by 
            <strong className="text-white font-medium"> Meherban Contractor</strong> with flawless precision.
          </motion.p>

          {/* Prompt CTAs inside Hero */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4"
          >
            <a 
              href={makeWhatsAppUrl("Hi BURRAKH POP, I am looking for a beautiful false ceiling design. Please share details and some past project catalogs.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-500 text-white text-sm sm:text-base font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-3 shadow-xl shadow-green-950/50 hover:shadow-green-500/20 transform hover:-translate-y-0.5 transition duration-200 animate-pulse-whatsapp"
              id="hero_whatsapp_cta"
            >
              <MessageCircle size={20} />
              <span>Get Free Estimate on WhatsApp</span>
            </a>
            
            <a 
              href={`tel:${CONTRACTOR_NUMBER}`} 
              className="bg-[#151515] hover:bg-[#C5A059] hover:text-black text-[#C5A059] border border-[#C5A059]/20 text-sm sm:text-base font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-3 transition duration-200"
              id="hero_call_cta"
            >
              <Phone size={18} className="text-[#C5A059]" />
              <span>Call Now: {CONTRACTOR_NUMBER}</span>
            </a>
          </motion.div>

          {/* Trust badges and direct contact list */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 pt-8 border-t border-white/5 w-full max-w-3xl flex flex-wrap justify-center gap-y-4 gap-x-8 text-xs text-stone-400 uppercase tracking-widest font-mono"
          >
            <div className="flex items-center gap-2">
              <span className="text-[#C5A059]">✔</span> Direct Contractor Pricing
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#C5A059]">✔</span> No Hidden Costs
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#C5A059]">✔</span> 500+ Design Catalogs
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST SECTION / BADGING RIBBON */}
      <section className="bg-[#121212] py-6 border-y border-white/5 shadow-md">
        <div className="max-w-7xl mx-auto px-4 overflow-hidden relative">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 text-center">
            {[
              'Premium Finish', 'Quality Materials', 'Affordable Pricing', 'Experienced Team',
              'On-Time Delivery', 'Resi & Commercial', 'Free Site Visit', 'Free Quotation'
            ].map((badge, idx) => (
              <div 
                key={idx} 
                className="flex flex-col items-center justify-center p-2 rounded bg-white/[0.02] border border-white/5 hover:border-[#C5A059]/20 transition-all"
              >
                <CheckCircle2 size={16} className="text-[#C5A059] mb-1" />
                <span className="text-[10px] sm:text-xs font-semibold text-stone-200 tracking-wider uppercase">{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section id="about" className="py-20 px-4 max-w-7xl mx-auto scroll-mt-16 text-left">
        <div className="bg-charcoal-900 border border-white/5 rounded-3xl p-6 sm:p-10 lg:p-14 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,160,69,0.08),transparent_60%)] pointer-events-none"></div>
          
          <div className="grid lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Left Column: Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-[#C5A059] text-[10px] font-mono tracking-widest uppercase bg-white/5 border border-[#C5A059]/30 px-3 py-1 rounded">
                <Sparkles size={12} />
                <span>About BURRAKH POP</span>
              </div>
              
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                Trusted POP &amp; False Ceiling Contractor in Dehradun, Uttarakhand
              </h2>
              
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-light">
                <strong className="text-white font-semibold">BURRAKH POP &amp; Ceiling Works</strong> is a trusted POP and false ceiling contractor based in Dehradun, Uttarakhand, specializing in premium Cemented POP Designs, False Ceiling Work, PVC Wall &amp; Ceiling Panels, Decorative Ceiling Designs, Pillar Designs, Boundary Wall Plasterwork, and commercial ceiling projects.
              </p>
              
              <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-light">
                We provide customized solutions for residential and commercial spaces, combining quality materials, skilled craftsmanship, modern designs, and professional execution. Our services include free site visits and transparent quotations, helping customers create stylish, durable, and beautifully finished interiors and exteriors.
              </p>

              {/* Highlight Cards Grid */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#121212] border border-white/5 rounded-xl p-4 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#C5A059]/10 border border-[#C5A059]/20 flex items-center justify-center text-[#C5A059] shrink-0">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-xs">Customized Solutions</h4>
                    <p className="text-stone-400 text-[11px] mt-0.5 font-light">Tailored for residential &amp; commercial interiors/exteriors.</p>
                  </div>
                </div>

                <div className="bg-[#121212] border border-white/5 rounded-xl p-4 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#C5A059]/10 border border-[#C5A059]/20 flex items-center justify-center text-[#C5A059] shrink-0">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-xs">Free Site Visits &amp; Quotes</h4>
                    <p className="text-stone-400 text-[11px] mt-0.5 font-light">Transparent quotations with zero hidden costs.</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a 
                  href={makeWhatsAppUrl("Hello BURRAKH POP, I read about your services on your website and would like to book a free site visit.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-500 text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl flex items-center gap-2 transition shadow-lg shadow-green-900/30"
                  id="about_whatsapp_btn"
                >
                  <MessageCircle size={16} />
                  <span>Book Free Site Visit</span>
                </a>
                <a 
                  href={`tel:${CONTRACTOR_NUMBER}`}
                  className="bg-white/5 hover:bg-white/10 text-white font-medium text-xs sm:text-sm px-6 py-3 rounded-xl flex items-center gap-2 border border-white/10 hover:border-[#C5A059]/30 transition"
                  id="about_call_btn"
                >
                  <Phone size={16} className="text-[#C5A059]" />
                  <span>Call Contractor Meherban</span>
                </a>
              </div>
            </div>

            {/* Right Column: Visual / Brand Badge Showcase */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-charcoal-800 group">
                <Image 
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"
                  alt="BURRAKH POP & Ceiling Works - Premium False Ceiling Craftsmen in Dehradun"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                
                {/* Floating Brand Badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-[#0F0F0F]/90 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center gap-3">
                  <Image 
                    src="/logo.png" 
                    alt="BURRAKH POP Logo" 
                    width={48} 
                    height={48} 
                    className="w-12 h-12 object-contain rounded-lg shrink-0"
                  />
                  <div>
                    <h3 className="font-serif text-white font-bold text-sm tracking-wide">BURRAKH POP &amp; Ceiling Works</h3>
                    <p className="text-[10px] text-[#C5A059] font-mono uppercase tracking-wider">Dehradun, Uttarakhand</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section id="why-choose-us" className="py-20 px-4 max-w-7xl mx-auto scroll-mt-16 text-center">
        <div className="max-w-3xl mx-auto mb-16">
          <span className="text-[#C5A059] text-[10px] font-mono tracking-widest uppercase bg-white/5 border border-[#C5A059]/30 px-3 py-1 rounded">Outstanding Value</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3 text-white">Why Choose BURRAKH POP &amp; Ceiling?</h2>
          <p className="text-stone-400 mt-4 text-sm sm:text-base font-light">We combine traditional craftsmanship and high-tech metal frames to create ceilings that stand flat, bright, and solid for decades.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUsData.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div 
                key={idx}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="bg-gradient-to-br from-white/5 to-transparent border border-white/5 p-6 rounded-2xl hover:border-[#C5A059]/30 transition-all text-left flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] mb-5 shadow-inner">
                  <IconComponent size={24} />
                </div>
                <h3 className="font-sans font-semibold text-white text-base">{item.title}</h3>
                <p className="text-stone-400 mt-2 text-xs leading-relaxed font-light">{item.text}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic CTA between sections */}
        <div className="mt-12 bg-[#121212] border border-[#C5A059]/20 rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(197,160,69,0.15),transparent)] pointer-events-none"></div>
          <div className="relative z-10 text-left">
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-white">Confused about which design fits your room layout?</h4>
            <p className="text-stone-400 text-xs sm:text-sm mt-1">Chat directly with Contractor Meherban. Get direct tips on spacing &amp; coves.</p>
          </div>
          <a 
            href={makeWhatsAppUrl("Hi Meherban Contractor, I am confused about design choices for my false ceiling. Can you help me select?")}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 bg-green-600 hover:bg-green-500 text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-lg flex items-center gap-2 transition whitespace-nowrap shadow-lg shadow-green-900/30 shrink-0"
          >
            <MessageCircle size={16} />
            <span>Consult on WhatsApp</span>
          </a>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-20 bg-[#121212] border-y border-white/5 px-4 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#C5A059] text-[10px] font-mono tracking-widest uppercase bg-white/5 border border-[#C5A059]/30 px-3 py-1 rounded">Our Professional Expertise</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3 text-white">Premium False Ceiling &amp; POP Services</h2>
            <p className="text-stone-400 mt-4 text-sm sm:text-base font-light">From modern geometric recessed lightings to classic Roman plaster pillars, we deliver top construction tier quality.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <div 
                key={idx}
                className="bg-charcoal-900 rounded-2xl overflow-hidden border border-white/5 hover:border-[#C5A059]/30 shadow-2xl transition-all duration-300 flex flex-col h-full group"
                id={`service-${service.id}`}
              >
                {/* Image Wrap */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-charcoal-800">
                  <Image 
                    src={service.image}
                    alt={`${service.title} expert service in Dehradun`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] to-transparent"></div>
                  <span className="absolute bottom-3 left-4 text-white text-xs uppercase tracking-wider font-semibold font-mono drop-shadow-md">
                    Premium Quality
                  </span>
                </div>

                {/* Content Block */}
                <div className="p-6 flex flex-col flex-grow text-left">
                  <h3 className="font-sans font-bold text-white text-lg group-hover:text-[#C5A059] transition duration-150">{service.title}</h3>
                  <p className="text-stone-400 mt-2 text-xs leading-relaxed font-light flex-grow">{service.desc}</p>
                  
                  {/* Benefits Checkpoints */}
                  <div className="mt-4 pt-4 border-t border-white/5 flex flex-col gap-1.5 text-stone-300">
                    {service.benefits.map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-1.5 text-[11px]">
                        <Check size={12} className="text-[#C5A059] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* WhatsApp Quick Quote CTA */}
                  <div className="mt-5 pt-1">
                    <a 
                      href={makeWhatsAppUrl(service.whatsappMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-[#151515] hover:bg-[#C5A059] hover:text-black text-[#C5A059] border border-[#C5A059]/20 text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-200"
                      id={`quote_btn_${service.id}`}
                    >
                      <MessageCircle size={14} />
                      <span>Get Free Quote</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BEFORE & AFTER SHOWCASE SECTION */}
      <section id="before-after" className="py-20 px-4 max-w-7xl mx-auto scroll-mt-16 text-center">
        <div className="max-w-3xl mx-auto mb-12">
          <span className="text-[#C5A059] text-[10px] font-mono tracking-widest uppercase bg-white/5 border border-[#C5A059]/30 px-3 py-1 rounded">Interactive Demo</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3 text-white">Before &amp; After Project Transformation</h2>
          <p className="text-stone-400 mt-4 text-sm sm:text-base font-light">Drag the interactive gold divider to witness how we turn dusty brickwork and dangling electrical cables into a spectacular modern luxury ceiling.</p>
        </div>

        {/* Interactive Slider element */}
        <div className="max-w-4xl mx-auto bg-charcoal-900 p-4 rounded-3xl border border-white/5 shadow-2xl">
          <div 
            ref={sliderRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative h-[300px] sm:h-[450px] w-full rounded-2xl overflow-hidden cursor-ew-resize select-none touch-none shadow-inner border border-white/5"
          >
            {/* Before Stage (Underneath) */}
            <div className="absolute inset-0 z-0 bg-stone-900">
              <Image 
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80"
                alt="Bare concrete brick room with dangling wires before false ceiling work"
                fill
                sizes="(max-width: 1024px) 100vw, 1200px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 bg-red-600/95 text-white text-[10px] font-bold font-mono tracking-widest uppercase px-3 py-1 rounded border border-red-500 shadow-lg">
                Before: Untouched Concrete &amp; Wires
              </div>
            </div>

            {/* After Stage (Clipped) */}
            <div 
              className="absolute inset-0 z-10 pointer-events-none"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              <Image 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
                alt="Beautiful completed false ceiling with premium cove lighting"
                fill
                sizes="(max-width: 1024px) 100vw, 1200px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 right-4 bg-green-600/95 text-white text-[10px] font-bold font-mono tracking-widest uppercase px-3 py-1 rounded border border-green-500 shadow-lg">
                After: BURRAKH POP Luxury Finish
              </div>
            </div>

            {/* Slider Divider Bar */}
            <div 
              className="absolute top-0 bottom-0 z-20 w-1 bg-[#C5A059] cursor-ew-resize flex items-center justify-center pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-8 h-8 rounded-full bg-stone-950 text-[#C5A059] border-2 border-[#C5A059] flex items-center justify-center shadow-lg transform -translate-x-3.5">
                <Scissors size={14} className="transform rotate-90" />
              </div>
            </div>
          </div>
          
          <div className="flex justify-between items-center mt-4 px-2 text-stone-400 text-xs">
            <span>👈 Drag Left to reveal &ldquo;After&rdquo; project state</span>
            <span className="hidden sm:inline font-mono text-[10px] text-stone-500">Position: {Math.round(sliderPosition)}%</span>
            <span>Drag Right to see &ldquo;Before&rdquo; construction structure 👉</span>
          </div>
        </div>

        {/* Quick CTA to leverage transformation */}
        <div className="text-center mt-10">
          <a 
            href={makeWhatsAppUrl("Hi BURRAKH POP, I saw the before-after comparison slider. I have a similar bare room and want to plan my ceiling design.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#151515] hover:bg-[#C5A059] hover:text-black text-[#C5A059] border border-[#C5A059]/30 text-xs sm:text-sm font-bold px-6 py-3 rounded-xl transition shadow-xl shadow-[#C5A059]/5"
            id="before_after_whatsapp_cta"
          >
            <MessageCircle size={15} />
            <span>Plan My Transformation</span>
          </a>
        </div>
      </section>



      {/* FILTERABLE PREMIUM GALLERY SECTION */}
      <section id="gallery" className="py-20 px-4 max-w-7xl mx-auto scroll-mt-16 text-center">
        <div className="max-w-3xl mx-auto mb-12">
          <span className="text-[#C5A059] text-[10px] font-mono tracking-widest uppercase bg-white/5 border border-[#C5A059]/30 px-3 py-1 rounded">Exquisite Portfolios</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3 text-white">BURRAKH Premium Design Gallery</h2>
          <p className="text-stone-400 mt-4 text-sm sm:text-base font-light">Explore real-world project photos. Handcrafted plaster details, false ceilings, robust boundary elevations, and PVC works completed in Uttarakhand.</p>
        </div>

        {/* Gallery Filter Tab Nav */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10 font-mono text-xs uppercase tracking-wider">
          {['All', 'False Ceilings', 'POP Work', 'PVC Panels', 'Pillars & Boundary Walls'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-lg border transition-all ${
                activeFilter === filter 
                  ? 'bg-[#C5A059] text-black border-[#C5A059] shadow-lg font-semibold' 
                  : 'bg-white/5 text-stone-300 border-white/5 hover:bg-white/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {filteredGallery.map((item, index) => (
            <motion.div 
              layout
              key={item.id}
              onClick={() => setLightboxIndex(index)}
              className="group relative h-64 rounded-2xl overflow-hidden bg-charcoal-800 cursor-pointer shadow-xl border border-white/5 hover:border-[#C5A059]/20 transition-all duration-300"
            >
              <Image 
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-stone-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-left">
                <span className="text-[#C5A059] text-[10px] font-mono uppercase tracking-widest">{item.category}</span>
                <h4 className="text-white text-sm font-semibold mt-1">{item.title}</h4>
                <p className="text-stone-300 text-[9px] font-mono uppercase tracking-widest mt-1">Tap to View Fullscreen</p>
              </div>
              <span className="absolute top-3 right-3 bg-stone-950/50 text-white p-1 rounded-full text-[10px] opacity-100 sm:opacity-0 group-hover:opacity-100 transition duration-200">
                🔍
              </span>
            </motion.div>
          ))}
        </div>

        {/* Gallery Lightbox Overlay Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-stone-950/95 z-50 flex flex-col items-center justify-center p-4"
              onClick={() => setLightboxIndex(null)}
            >
              <button 
                className="absolute top-6 right-6 text-white hover:text-gold-400 p-2 z-50 bg-stone-900 rounded-full"
                onClick={() => setLightboxIndex(null)}
              >
                <X size={24} />
              </button>

              <div 
                className="relative max-w-4xl w-full h-[65vh] sm:h-[75vh]"
                onClick={(e) => e.stopPropagation()} // Prevent clicking modal close on image click
              >
                <Image 
                  src={filteredGallery[lightboxIndex].image}
                  alt={filteredGallery[lightboxIndex].title}
                  fill
                  className="object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Lightbox Information & Actions */}
              <div 
                className="text-center text-white mt-6 max-w-xl px-4"
                onClick={(e) => e.stopPropagation()}
              >
                <span className="text-gold-400 font-mono text-xs uppercase tracking-widest">{filteredGallery[lightboxIndex].category}</span>
                <h3 className="text-lg sm:text-xl font-bold mt-1">{filteredGallery[lightboxIndex].title}</h3>
                <p className="text-stone-400 text-xs mt-2 font-light">Custom craftsmanship made in Dehradun with premium grade plaster and GI framing.</p>
                
                <div className="mt-5 flex gap-4 justify-center">
                  <a 
                    href={makeWhatsAppUrl(`Hi BURRAKH POP, I want to enquire about building this design: ${filteredGallery[lightboxIndex].title} (${filteredGallery[lightboxIndex].category})`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 hover:bg-green-500 text-white font-semibold text-xs px-5 py-2.5 rounded-lg flex items-center gap-2 transition"
                  >
                    <MessageCircle size={14} />
                    <span>Inquire this Design</span>
                  </a>
                  <button 
                    className="bg-stone-800 hover:bg-stone-700 text-white text-xs px-5 py-2.5 rounded-lg"
                    onClick={() => setLightboxIndex(null)}
                  >
                    Back to Gallery
                  </button>
                </div>
              </div>

              {/* Lightbox navigation buttons */}
              <div 
                className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between z-40 pointer-events-none"
                onClick={(e) => e.stopPropagation()}
              >
                <button 
                  className="bg-stone-900/80 hover:bg-gold-500 hover:text-white text-white p-3 rounded-full pointer-events-auto transition"
                  onClick={() => {
                    const prevIndex = (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length;
                    setLightboxIndex(prevIndex);
                  }}
                >
                  ◀
                </button>
                <button 
                  className="bg-stone-900/80 hover:bg-gold-500 hover:text-white text-white p-3 rounded-full pointer-events-auto transition"
                  onClick={() => {
                    const nextIndex = (lightboxIndex + 1) % filteredGallery.length;
                    setLightboxIndex(nextIndex);
                  }}
                >
                  ▶
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </section>

      {/* PROCESS TIMELINE SECTION */}
      <section id="timeline" className="py-20 bg-[#121212] border-y border-white/5 px-4 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#C5A059] text-[10px] font-mono tracking-widest uppercase bg-white/5 border border-[#C5A059]/30 px-3 py-1 rounded">Streamlined Steps</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3 text-white">Our Premium Process Timeline</h2>
            <p className="text-stone-400 mt-4 text-sm sm:text-base font-light">From initial greeting on WhatsApp to final dust cleanup, we keep our timeline transparent and stress-free.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {processTimeline.map((step, idx) => (
              <div 
                key={idx}
                className="bg-gradient-to-br from-white/5 to-transparent border border-white/5 p-6 rounded-2xl relative hover:border-[#C5A059]/30 transition-all text-left flex flex-col"
              >
                {/* Visual Step number */}
                <div className="absolute top-4 right-4 font-mono font-black text-3xl text-white/5 group-hover:text-[#C5A059]/10 transition duration-150">
                  {step.step}
                </div>
                
                <div className="w-9 h-9 rounded-full bg-[#C5A059] text-black font-bold font-mono text-sm flex items-center justify-center mb-6">
                  {step.step}
                </div>

                <h3 className="font-sans font-bold text-white text-base">{step.title}</h3>
                <p className="text-stone-400 mt-2 text-xs leading-relaxed font-light">{step.desc}</p>
                
                {/* Little connector arrow for desktop */}
                {idx < 7 && (
                  <div className="hidden lg:block absolute top-[4.5rem] -right-3.5 z-10 text-stone-700">
                    <ArrowRight size={16} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GOOGLE REVIEWS SHOWCASE SECTION */}
      <section id="reviews" className="py-20 px-4 max-w-7xl mx-auto scroll-mt-16 text-center">
        <div className="max-w-3xl mx-auto mb-16">
          <span className="text-[#C5A059] text-[10px] font-mono tracking-widest uppercase bg-white/5 border border-[#C5A059]/30 px-3 py-1 rounded">Honest Feedback</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3 text-white">Highly Rated on Google Maps</h2>
          
          <div className="flex items-center justify-center gap-1.5 mt-4">
            <span className="text-white font-extrabold text-2xl font-mono">5.0</span>
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            </div>
            <span className="text-stone-400 text-sm font-mono ml-1.5">(Based on latest local Dehradun customer audits)</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {googleReviews.map((review, idx) => (
            <div 
              key={idx}
              className="bg-gradient-to-br from-white/5 to-transparent border border-white/5 p-6 rounded-2xl flex flex-col justify-between hover:border-[#C5A059]/20 transition-all text-left"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex text-amber-500">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} size={13} fill="currentColor" />)}
                  </div>
                  <span className="text-[10px] text-stone-500 font-mono font-semibold">{review.date}</span>
                </div>
                <p className="text-stone-300 text-xs italic font-light leading-relaxed">&ldquo;{review.text}&rdquo;</p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <h4 className="font-sans font-bold text-white text-xs">{review.name}</h4>
                  <p className="text-[9px] uppercase tracking-wider text-stone-500 font-mono flex items-center gap-1 mt-0.5">
                    <MapPin size={9} /> {review.area}, Dehradun
                  </p>
                </div>
                <span className="bg-green-950/40 text-green-400 border border-green-500/30 text-[9px] px-1.5 py-0.5 rounded font-mono font-bold uppercase">
                  Verified
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="https://maps.google.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#C5A059] hover:text-[#D4B577] font-mono text-xs uppercase tracking-wider font-bold transition border-b border-[#C5A059] pb-1"
          >
            <span>View all verified Google reviews</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </section>

      {/* SERVICE AREAS LOCAL SEO MAP GRID */}
      <section id="areas" className="py-20 bg-charcoal-950 text-white border-y border-white/5 px-4 scroll-mt-16 text-center">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#C5A059] text-[10px] font-mono tracking-widest uppercase bg-white/5 border border-[#C5A059]/30 px-3 py-1 rounded">Uttarakhand Service Map</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3 text-white">Our Active Dehradun Service Areas</h2>
            <p className="text-stone-400 mt-4 text-sm sm:text-base font-light">We offer complete POP, False Ceiling, PVC panel services, and free site audits at the following locations in and around Dehradun:</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
            {serviceAreas.map((area, idx) => (
              <a 
                key={idx}
                href={makeWhatsAppUrl(`Hello BURRAKH POP, do you offer free site estimation visits in ${area}?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-br from-white/5 to-transparent border border-white/5 p-4 rounded-xl hover:border-[#C5A059]/30 text-center transition-all group hover:from-white/[0.08]"
              >
                <div className="text-stone-500 group-hover:text-[#C5A059] transition text-[11px] font-mono mb-1 flex items-center justify-center gap-1">
                  <MapPin size={10} /> 
                  <span>Uttarakhand</span>
                </div>
                <h4 className="text-white text-xs sm:text-sm font-semibold tracking-wide">{area}</h4>
                <span className="text-[9px] uppercase tracking-wider text-stone-500 font-mono mt-1.5 block group-hover:text-green-400 transition">Book Free visit →</span>
              </a>
            ))}
          </div>

          <div className="text-center mt-12 bg-white/[0.02] p-6 rounded-2xl border border-white/5 max-w-3xl mx-auto">
            <h4 className="font-sans font-semibold text-white text-sm">Don&apos;t see your neighborhood listed above?</h4>
            <p className="text-stone-400 text-xs mt-1">Don&apos;t worry! We cover almost all rural and urban pin codes around Dehradun, Rishikesh, and Haridwar districts.</p>
            <a 
              href={makeWhatsAppUrl("Hi BURRAKH POP, I live near Dehradun and want to check if you can provide service at my village/locality.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-[#C5A059] hover:text-[#D4B577] text-xs font-mono font-semibold uppercase tracking-wider transition"
            >
              <span>Check location coverage on WhatsApp</span>
              <ArrowRight size={12} />
            </a>
          </div>

        </div>
      </section>

      {/* SEO ACCORDION FAQ SECTION */}
      <section id="faq" className="py-20 px-4 max-w-4xl mx-auto scroll-mt-16 text-center">
        <div className="mb-12">
          <span className="text-[#C5A059] text-[10px] font-mono tracking-widest uppercase bg-white/5 border border-[#C5A059]/30 px-3 py-1 rounded">Help &amp; Knowledge</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3 text-white">20 SEO Optimized FAQs Answering Everything</h2>
          <p className="text-stone-400 mt-4 text-sm sm:text-base font-light">Get fast answers regarding our raw materials, Dehradun contractor rates, warranties, scheduling, and PVC panel structural lifetimes.</p>
 
          {/* Quick FAQ filter input */}
          <div className="mt-8 max-w-md mx-auto relative">
            <input 
              type="text" 
              placeholder="🔍 Search FAQ topics..." 
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              className="w-full bg-stone-900/80 border border-white/10 rounded-xl py-3 pl-4 pr-10 text-xs sm:text-sm focus:outline-none focus:border-[#C5A059] text-white shadow-inner"
            />
            {faqSearch && (
              <button 
                onClick={() => setFaqSearch('')} 
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white text-xs font-mono"
              >
                Clear
              </button>
            )}
          </div>
        </div>
 
        <div className="space-y-3.5">
          {filteredFaqs.map((faq, idx) => {
            const isExpanded = expandedFaqIndex === idx;
            return (
              <div 
                key={idx} 
                className="bg-charcoal-800 rounded-xl border border-white/5 overflow-hidden shadow-md text-left"
              >
                <button 
                  onClick={() => setExpandedFaqIndex(isExpanded ? null : idx)}
                  className="w-full text-left py-4 px-5 flex justify-between items-center hover:bg-white/[0.02] transition"
                >
                  <span className="font-sans font-semibold text-white text-xs sm:text-sm pr-4">{faq.q}</span>
                  <span className="text-[#C5A059]">
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </span>
                </button>
                
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 border-t border-white/5 text-xs sm:text-sm text-stone-400 font-light leading-relaxed bg-charcoal-900/40">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
 
          {filteredFaqs.length === 0 && (
            <div className="text-center py-10 bg-charcoal-800 rounded-xl border border-dashed border-white/10 text-stone-400 text-xs">
              No matching FAQs found. Tap button below to ask Meherban Contractor directly!
            </div>
          )}
        </div>
 
        <div className="text-center mt-10">
          <a 
            href={makeWhatsAppUrl("Hi BURRAKH POP, I have a specific question that is not covered in your FAQ. My question is:")}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#151515] border border-[#C5A059]/30 hover:bg-[#C5A059] hover:text-black text-[#C5A059] text-xs font-bold py-3 px-6 rounded-xl transition inline-flex items-center gap-1.5 shadow-lg shadow-[#C5A059]/5"
            id="faq_whatsapp_cta"
          >
            <MessageCircle size={15} />
            <span>Ask Us On WhatsApp</span>
          </a>
        </div>
      </section>
 
      {/* GOOGLE MAPS EMBED & LOCAL CITATION SECTION */}
      <section id="location" className="py-20 bg-[#121212] border-y border-white/5 px-4 scroll-mt-16 text-left">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-5">
            <span className="text-[#C5A059] text-[10px] font-mono tracking-widest uppercase bg-white/5 border border-[#C5A059]/30 px-3 py-1 rounded">Physical Office</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-3 text-white">Visit Our Workshop</h2>
            <p className="text-stone-400 mt-4 text-xs sm:text-sm leading-relaxed font-light">
              We are headquartered at Banjarawala Road in Dehradun. Visit us to inspect raw plaster quality samples, browse catalogs, and discuss complex commercial interior plans.
            </p>
 
            <div className="mt-8 space-y-4 text-xs sm:text-sm text-stone-300 font-light">
              <div className="flex items-start gap-3">
                <MapPin className="text-[#C5A059] shrink-0 mt-0.5" size={18} />
                <div>
                  <h4 className="font-sans font-bold text-white text-xs uppercase tracking-wider">Address</h4>
                  <p className="mt-1">Banjarawala Road, Kanhaiya Vihar, Dehradun, Uttarakhand, 248001, India</p>
                </div>
              </div>
 
              <div className="flex items-start gap-3">
                <Clock className="text-[#C5A059] shrink-0 mt-0.5" size={18} />
                <div>
                  <h4 className="font-sans font-bold text-white text-xs uppercase tracking-wider">Operating Hours</h4>
                  <p className="mt-1">Monday - Sunday: 8:00 AM - 8:00 PM (Open 7 Days a week)</p>
                </div>
              </div>
 
              <div className="flex items-start gap-3">
                <Phone className="text-[#C5A059] shrink-0 mt-0.5" size={18} />
                <div>
                  <h4 className="font-sans font-bold text-white text-xs uppercase tracking-wider">Direct Lines</h4>
                  <p className="mt-1 flex flex-col gap-1 text-white font-medium">
                    <span>Meherban (Contractor): 7540885130</span>
                    <span>Irfan: 7088920598 / 9759714003</span>
                  </p>
                </div>
              </div>
            </div>
 
            <div className="mt-8 flex gap-4">
              <a 
                href="https://maps.google.com/?q=Banjarawala+Road+Dehradun+Uttarakhand" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#151515] border border-[#C5A059]/30 hover:bg-[#C5A059] hover:text-black text-[#C5A059] text-xs font-bold py-3 px-5 rounded-lg flex items-center gap-2 transition shadow-lg shadow-[#C5A059]/5"
                id="maps_directions_button"
              >
                <MapPin size={14} className="text-[#C5A059]" />
                <span>Get Directions on Google Maps</span>
              </a>
            </div>
          </div>
 
          <div className="lg:col-span-7 h-[300px] sm:h-[450px] w-full rounded-2xl overflow-hidden shadow-2xl border border-white/5 relative bg-charcoal-900">
            {/* Embedded Google Maps iFrame */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13781.082717904286!2d78.02674485!3d30.2683936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39092bd9d9dc4dbd%3A0x6739f75ecfcfcffb!2sBanjarawala%2C%20Dehradun%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1720800000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="BURRAKH POP Dehradun workshop maps coordinates"
              className="absolute inset-0"
            ></iframe>
          </div>

        </div>
      </section>

      {/* STRONG CALL TO ACTION BANNER (BOTTOM PERSUASION) */}
      <section className="bg-charcoal-950 text-white relative py-24 px-4 overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=80"
            alt="Luxurious interior living room decorated ceiling with warm lights"
            fill
            className="object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-charcoal-950/90"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="text-[#C5A059] text-[10px] font-mono uppercase tracking-[0.25em] bg-white/5 border border-[#C5A059]/30 px-3 py-1 rounded inline-block mb-4">Step Into Premium Living</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight leading-tight">Ready to Transform Your Home?</h2>
          <p className="text-stone-400 mt-6 text-sm sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Do not settle for generic builders finishing. Lock in authentic high-purity plastering, custom metallic coves, and premium water-proof PVC panel designs today.
          </p>

          {/* Badging indicator */}
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-xs font-mono text-stone-400">
            <span>🛡️ Lifetime Sagging Protection Warranty</span>
            <span>⭐ 5.0 Google Maps Rating</span>
            <span>✨ ₹0 Site Measurement Visits</span>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href={makeWhatsAppUrl("Hi BURRAKH POP, I am ready to start my false ceiling/POP design project. Let's schedule my free measurement visit!")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-500 text-white text-sm sm:text-base font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-2.5 shadow-xl transition transform hover:-translate-y-0.5 animate-pulse-whatsapp"
              id="bottom_banner_whatsapp"
            >
              <MessageCircle size={18} />
              <span>Chat on WhatsApp (Free Estimate)</span>
            </a>
            
            <a 
              href={`tel:${CONTRACTOR_NUMBER}`} 
              className="bg-stone-900 hover:bg-stone-800 text-white border border-white/5 text-sm sm:text-base font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-2.5 transition"
              id="bottom_banner_call"
            >
              <Phone size={18} className="text-[#C5A059]" />
              <span>Call Contractor Meherban</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-charcoal-950 text-stone-400 pt-16 pb-12 px-4 border-t border-white/5 text-xs sm:text-sm font-light">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: Brand details */}
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-3">
              <Image 
                src="/logo.png" 
                alt="BURRAKH POP Logo" 
                width={44} 
                height={44} 
                className="w-11 h-11 object-contain rounded-md"
              />
              <h4 className="font-serif text-white font-bold text-lg tracking-widest flex items-center gap-1.5">
                BURRAKH <span className="text-[#C5A059] font-sans text-xs border border-[#C5A059] px-1 rounded">POP</span>
              </h4>
            </div>
            <p className="text-stone-400 text-xs leading-relaxed font-light">
              Dehradun&apos;s luxury ceiling design and premium Plaster of Paris specialists. Leading home owners and commercial renovators trust us for sag-free, brilliant plaster aesthetics.
            </p>
            <div className="pt-2 text-stone-500 text-[10px] uppercase font-mono tracking-widest">
              Established in Dehradun, Uttarakhand
            </div>
          </div>

          {/* Col 2: Service links */}
          <div className="space-y-4 text-left">
            <h4 className="text-white text-xs uppercase tracking-widest font-mono font-semibold">Services Rendered</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#services" className="hover:text-[#C5A059] transition">Cemented POP Design</a></li>
              <li><a href="#services" className="hover:text-[#C5A059] transition">False Ceiling Work</a></li>
              <li><a href="#services" className="hover:text-[#C5A059] transition">PVC Wall &amp; Ceiling Panels</a></li>
              <li><a href="#services" className="hover:text-[#C5A059] transition">Decorative Moldings &amp; Cornices</a></li>
              <li><a href="#services" className="hover:text-[#C5A059] transition">Pillar &amp; Boundary Plasterwork</a></li>
              <li><a href="#services" className="hover:text-[#C5A059] transition">Commercial Ceiling Projects</a></li>
            </ul>
          </div>

          {/* Col 3: Quick navigation */}
          <div className="space-y-4 text-left">
            <h4 className="text-white text-xs uppercase tracking-widest font-mono font-semibold">Quick Navigation</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#about" className="hover:text-[#C5A059] transition">About Us</a></li>
              <li><a href="#why-choose-us" className="hover:text-[#C5A059] transition">Why Choose Us</a></li>
              <li><a href="#gallery" className="hover:text-[#C5A059] transition">Portfolio Gallery</a></li>
              <li><a href="#before-after" className="hover:text-[#C5A059] transition">Transformation Slider</a></li>
              <li><a href="#timeline" className="hover:text-[#C5A059] transition">Process Steps</a></li>
              <li><a href="#faq" className="hover:text-[#C5A059] transition">FAQ Knowledge Base</a></li>
            </ul>
          </div>

          {/* Col 4: Address / Contact */}
          <div className="space-y-4 text-left">
            <h4 className="text-white text-xs uppercase tracking-widest font-mono font-semibold">Address &amp; Contact</h4>
            <p className="text-stone-400 text-xs leading-relaxed">
              Banjarawala Road, Kanhaiya Vihar, Dehradun, Uttarakhand, 248001, India
            </p>
            <div className="space-y-1.5 text-xs text-stone-300">
              <p><strong>Contractor Meherban:</strong> 7540885130</p>
              <p><strong>Lead Irfan:</strong> 7088920598 / 9759714003</p>
              <p className="text-[10px] text-stone-500 font-mono">Working Hours: 8:00 AM - 8:00 PM</p>
            </div>
          </div>

        </div>

        {/* Legal bar */}
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-stone-500">
          <p>© 2026 BURRAKH POP &amp; Ceiling Works. All rights reserved. Direct Uttarakhand contractor rate sheets.</p>
          <div className="flex gap-4">
            <a href="#faq" className="hover:text-[#C5A059] transition">Privacy Policy</a>
            <span>•</span>
            <a href="#faq" className="hover:text-[#C5A059] transition">Terms &amp; Conditions</a>
          </div>
        </div>
      </footer>

      {/* PERSISTENT FLOATING ACTIONS FOR EXTREME MOBILE CONVERSIONS */}
      <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 z-40 flex flex-row md:flex-col gap-2.5 max-w-sm mx-auto md:max-w-none">
        
        {/* WhatsApp Float */}
        <a 
          href={makeWhatsAppUrl("Hi BURRAKH POP, I would like to schedule a free ceiling measurement visit at my property in Dehradun.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 md:flex-none bg-green-600 hover:bg-green-500 text-white p-3.5 rounded-full flex items-center justify-center gap-2 shadow-2xl hover:scale-105 transition-all animate-pulse-whatsapp"
          title="Instant WhatsApp Chat"
          id="float_whatsapp_action"
        >
          <MessageCircle size={20} />
          <span className="text-xs font-bold md:hidden">WhatsApp Chat</span>
        </a>

        {/* Call Float */}
        <a 
          href={`tel:${CONTRACTOR_NUMBER}`}
          className="flex-1 md:flex-none bg-stone-950 text-[#C5A059] border border-white/5 hover:border-[#C5A059]/30 hover:bg-[#121212] p-3.5 rounded-full flex items-center justify-center gap-2 shadow-2xl hover:scale-105 transition-all"
          title="Call Contractor Instantly"
          id="float_call_action"
        >
          <Phone size={19} />
          <span className="text-xs font-bold md:hidden">Call Now</span>
        </a>

        {/* Directions Float */}
        <a 
          href="https://maps.google.com/?q=Banjarawala+Road+Dehradun+Uttarakhand"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 md:flex-none bg-blue-600 hover:bg-blue-500 text-white p-3.5 rounded-full flex items-center justify-center gap-2 shadow-2xl hover:scale-105 transition-all"
          title="Google Maps Navigation"
          id="float_maps_action"
        >
          <MapPin size={19} />
          <span className="text-xs font-bold md:hidden">Directions</span>
        </a>

        {/* Back To Top Action */}
        <AnimatePresence>
          {backToTopVisible && (
            <motion.button 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hidden md:flex bg-stone-900 text-white hover:text-[#C5A059] p-3.5 rounded-full items-center justify-center shadow-2xl border border-white/5 transition"
              title="Back To Top"
            >
              <ArrowUp size={18} />
            </motion.button>
          )}
        </AnimatePresence>

      </div>

    </div>
  );
}
