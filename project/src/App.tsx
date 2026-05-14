import { useState, useEffect } from 'react';
import { Leaf, Phone, Mail, MapPin, CheckCircle2, ChevronDown, Menu, X, Star, Scissors, Palette, Layers, Flower2, TreePine, Grid3x3 as Grid3X3, Droplets, Blocks, CalendarCheck, Building2 } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

const SERVICES = [
  {
    icon: Scissors,
    title: 'Lawn Care & Maintenance',
    desc: 'Regular mowing, edging, and lawn upkeep to keep your property looking its best all season long.',
  },
  {
    icon: Palette,
    title: 'Landscape Design',
    desc: 'Custom outdoor designs that blend beauty and function — tailored to your home or business.',
  },
  {
    icon: Layers,
    title: 'Mulch & Rock Installation',
    desc: 'Fresh mulch and decorative rock to define beds, retain moisture, and sharpen curb appeal.',
  },
  {
    icon: Flower2,
    title: 'Flower Beds & Planting',
    desc: 'Seasonal color and perennial plantings that bring life and character to your outdoor spaces.',
  },
  {
    icon: TreePine,
    title: 'Tree & Shrub Trimming',
    desc: 'Precise trimming and shaping that promotes healthy growth and a polished, structured look.',
  },
  {
    icon: Grid3X3,
    title: 'Sod Installation',
    desc: 'Instant green coverage with quality sod — expertly installed for fast, beautiful results.',
  },
  {
    icon: Droplets,
    title: 'Drainage Solutions',
    desc: 'Effective drainage systems to protect your landscape and prevent water damage to your property.',
  },
  {
    icon: Blocks,
    title: 'Retaining Walls',
    desc: 'Durable, attractive retaining walls built to control erosion, add structure, and elevate your yard.',
  },
  {
    icon: CalendarCheck,
    title: 'Seasonal Cleanups',
    desc: 'Spring and fall cleanups that clear debris, refresh your property, and prepare it for the season ahead.',
  },
  {
    icon: Building2,
    title: 'Commercial Landscaping',
    desc: 'Reliable landscaping programs for commercial properties — keeping your business looking its best year-round.',
  },
];

const WHY_US = [
  'Locally Owned & Operated',
  'Dependable Scheduling',
  'Clean, Professional Work',
  'Affordable Pricing',
  'Residential & Commercial Services',
  'Free Estimates',
  'Quality Workmanship',
  'Friendly Customer Service',
];

const GALLERY_IMAGES = [
  {
    url: 'https://images.pexels.com/photos/1453499/pexels-photo-1453499.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Freshly Mowed Lawn',
  },
  {
    url: 'https://images.pexels.com/photos/1301856/pexels-photo-1301856.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Mulch Bed Installation',
  },
  {
    url: 'https://images.pexels.com/photos/1002703/pexels-photo-1002703.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Flower Bed Planting',
  },
  {
    url: 'https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Retaining Wall Build',
  },
  {
    url: 'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Backyard Landscaping',
  },
  {
    url: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Commercial Property',
  },
];

const SERVICES_OPTIONS = [
  'Lawn Care & Maintenance',
  'Landscape Design',
  'Mulch & Rock Installation',
  'Flower Beds & Planting',
  'Tree & Shrub Trimming',
  'Sod Installation',
  'Drainage Solutions',
  'Retaining Walls',
  'Seasonal Cleanups',
  'Commercial Landscaping',
  'Other',
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-2">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
            className="flex items-center gap-2 shrink-0"
          >
            <img src="/image.png" alt="D&T Landscape Logo" className="h-14 w-auto" />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-forest-700 transition-colors rounded-md hover:bg-forest-50"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
              className="ml-4 px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-white text-sm font-semibold rounded-full transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Free Estimate
            </a>
          </nav>

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="flex flex-col px-4 py-3 gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className="px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-forest-700 hover:bg-forest-50 rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick('#contact'); }}
              className="mt-2 px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-white text-sm font-semibold rounded-full text-center transition-colors"
            >
              Free Estimate
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0d2605 0%, #1e4f10 30%, #2e6a1b 60%, #3d8226 100%)',
      }}
    >
      {/* Background texture overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("https://images.pexels.com/photos/1453499/pexels-photo-1453499.jpeg?auto=compress&cs=tinysrgb&w=1920")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay',
        }}
      />
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-900/70 via-forest-800/50 to-forest-900/80" />

      {/* Decorative bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80H1440V30C1200 70 960 10 720 40C480 70 240 10 0 30V80Z" fill="white" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24 pb-32">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
          <Leaf size={14} className="text-lime-300" />
          <span className="text-lime-200 text-sm font-medium">Professional Landscaping Services</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-6">
          Beautiful Landscapes.{' '}
          <span className="text-gold-400">Reliable Service.</span>
          <br />
          Outdoor Spaces Built to Last.
        </h1>

        <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          D&T Landscape provides dependable landscaping, lawn care, hardscaping, and outdoor property
          services for homes and businesses.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => handleScroll('#contact')}
            className="px-8 py-4 bg-gold-500 hover:bg-gold-600 text-white font-semibold rounded-full text-base transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Request a Free Estimate
          </button>
          <button
            onClick={() => handleScroll('#services')}
            className="px-8 py-4 bg-white/15 hover:bg-white/25 text-white font-semibold rounded-full text-base transition-all duration-200 border border-white/30 backdrop-blur-sm flex items-center justify-center gap-2"
          >
            View Services
            <ChevronDown size={18} />
          </button>
        </div>

        {/* Trust indicators */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 text-white/70 text-sm">
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="text-gold-400 fill-gold-400" />
              ))}
            </div>
            <span>5-Star Service</span>
          </div>
          <div className="hidden sm:block w-px h-5 bg-white/30" />
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-lime-400" />
            <span>Free Estimates</span>
          </div>
          <div className="hidden sm:block w-px h-5 bg-white/30" />
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-lime-400" />
            <span>Locally Owned</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const handleScroll = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-forest-50 rounded-full px-4 py-1.5 mb-4">
            <Leaf size={14} className="text-forest-600" />
            <span className="text-forest-700 text-sm font-medium">What We Offer</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-4">
            Our Landscaping Services
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-lg">
            From routine maintenance to complete outdoor transformations, we do it all.
          </p>
        </div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className="w-12 h-12 bg-forest-50 group-hover:bg-forest-100 rounded-xl flex items-center justify-center mb-4 transition-colors">
                  <Icon size={22} className="text-forest-600" />
                </div>
                <h3 className="font-display font-semibold text-gray-900 mb-2 text-sm leading-snug">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">{service.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={handleScroll}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-forest-700 hover:bg-forest-800 text-white font-semibold rounded-full transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Get a Free Quote
          </button>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/1453499/pexels-photo-1453499.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Lawn care"
                className="rounded-2xl object-cover h-48 w-full shadow-md"
              />
              <img
                src="https://images.pexels.com/photos/1002703/pexels-photo-1002703.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Garden design"
                className="rounded-2xl object-cover h-48 w-full shadow-md mt-8"
              />
              <img
                src="https://images.pexels.com/photos/2132180/pexels-photo-2132180.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Hardscaping"
                className="rounded-2xl object-cover h-48 w-full shadow-md -mt-4"
              />
              <img
                src="https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Backyard landscape"
                className="rounded-2xl object-cover h-48 w-full shadow-md mt-4"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-gold-500 text-white rounded-2xl px-5 py-3 shadow-lg">
              <div className="text-2xl font-display font-bold">100%</div>
              <div className="text-xs font-medium opacity-90">Satisfaction Focus</div>
            </div>
          </div>

          {/* Text content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-forest-50 rounded-full px-4 py-1.5 mb-5">
              <Leaf size={14} className="text-forest-600" />
              <span className="text-forest-700 text-sm font-medium">About D&T Landscape</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-6">
              Outdoor Spaces You Can{' '}
              <span className="text-forest-700">Be Proud Of</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              D&T Landscape is focused on dependable service, clean work, and helping customers create
              outdoor spaces they can be proud of. Whether it's routine lawn care, a fresh landscape
              design, or a full outdoor improvement project, our goal is to deliver quality work with
              honest communication.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              We take pride in every property we touch — showing up on time, communicating clearly, and
              leaving your space looking better than we found it. From small residential yards to larger
              commercial properties, we bring the same dedication to every job.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { number: '10+', label: 'Years Experience' },
                { number: '500+', label: 'Projects Completed' },
                { number: '100%', label: 'Free Estimates' },
                { number: '5★', label: 'Customer Rating' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                  <div className="text-2xl font-display font-bold text-forest-700">{stat.number}</div>
                  <div className="text-sm text-gray-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why-us" className="py-20 bg-forest-900 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-lime-400 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-400 rounded-full translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 mb-4">
            <Star size={14} className="text-gold-400 fill-gold-400" />
            <span className="text-white/80 text-sm font-medium">The D&T Difference</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
            Why Choose D&T Landscape?
          </h2>
          <p className="text-white/60 max-w-xl mx-auto text-lg">
            We're committed to quality, reliability, and giving every customer an experience they can trust.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_US.map((item) => (
            <div
              key={item}
              className="bg-white/8 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/12 transition-colors duration-200"
            >
              <div className="w-10 h-10 bg-lime-500/20 rounded-xl flex items-center justify-center mb-4">
                <CheckCircle2 size={20} className="text-lime-400" />
              </div>
              <p className="text-white font-medium leading-snug">{item}</p>
            </div>
          ))}
        </div>

        {/* River accent stripe */}
        <div className="mt-14 flex justify-center">
          <div className="flex items-center gap-3">
            <div className="h-px w-16 bg-river-500/50" />
            <div className="w-2 h-2 rounded-full bg-river-500" />
            <div className="h-px w-16 bg-river-500/50" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-forest-50 rounded-full px-4 py-1.5 mb-4">
            <Leaf size={14} className="text-forest-600" />
            <span className="text-forest-700 text-sm font-medium">Our Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-4">
            Project Gallery
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-lg">
            A glimpse at the quality and care we bring to every project.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_IMAGES.map((img, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
            >
              <img
                src={img.url}
                alt={img.caption}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white font-medium text-sm">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', phone: '', email: '', service: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-forest-50 rounded-full px-4 py-1.5 mb-4">
            <Leaf size={14} className="text-forest-600" />
            <span className="text-forest-700 text-sm font-medium">Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-4">
            Request a Free Estimate
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-lg">
            Tell us about your project and we'll get back to you with a free, no-obligation estimate.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-forest-800 rounded-2xl p-8 text-white">
              <h3 className="font-display font-semibold text-xl mb-6">Contact Information</h3>
              <div className="space-y-5">
                <a
                  href="tel:5555555555"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-gold-500/30 transition-colors">
                    <Phone size={18} className="text-gold-400" />
                  </div>
                  <div>
                    <div className="text-xs text-white/50 uppercase tracking-wider mb-0.5">Phone</div>
                    <div className="font-medium group-hover:text-gold-300 transition-colors">(555) 555-5555</div>
                  </div>
                </a>
                <a
                  href="mailto:info@dtlandscape.com"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-gold-500/30 transition-colors">
                    <Mail size={18} className="text-gold-400" />
                  </div>
                  <div>
                    <div className="text-xs text-white/50 uppercase tracking-wider mb-0.5">Email</div>
                    <div className="font-medium group-hover:text-gold-300 transition-colors">info@dtlandscape.com</div>
                  </div>
                </a>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-gold-400" />
                  </div>
                  <div>
                    <div className="text-xs text-white/50 uppercase tracking-wider mb-0.5">Service Area</div>
                    <div className="font-medium">Local residential and commercial properties</div>
                  </div>
                </div>
              </div>

              {/* River accent line */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-white/50 text-sm">
                  For urgent projects, please call or email us directly.
                </p>
                <a
                  href="mailto:info@dtlandscape.com"
                  className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-gold-500 hover:bg-gold-600 text-white text-sm font-semibold rounded-full transition-colors w-full justify-center"
                >
                  <Mail size={16} />
                  Email Us Directly
                </a>
              </div>
            </div>

            <div className="bg-river-500/10 border border-river-500/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-river-500" />
                <span className="text-sm font-medium text-gray-700">Quick Tip</span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Include as much detail as possible about your project for the most accurate estimate. Photos are always welcome!
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 bg-forest-50 rounded-full flex items-center justify-center mb-5">
                    <CheckCircle2 size={36} className="text-forest-600" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-gray-900 mb-3">
                    Request Received!
                  </h3>
                  <p className="text-gray-600 max-w-sm leading-relaxed">
                    Thank you! Your estimate request has been received. Please call or email us directly if your project is urgent.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-2.5 border border-forest-700 text-forest-700 font-medium rounded-full text-sm hover:bg-forest-50 transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="name">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Jane Smith"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="phone">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="(555) 555-5555"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="email">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="service">
                      Service Needed *
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent transition-all bg-white"
                    >
                      <option value="">Select a service...</option>
                      {SERVICES_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5" htmlFor="message">
                      Project Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us more about your project — property size, goals, timeline, etc."
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-forest-700 hover:bg-forest-800 text-white font-semibold rounded-xl transition-all duration-200 shadow-sm hover:shadow-md text-sm"
                  >
                    Request My Free Estimate
                  </button>

                  <p className="text-center text-xs text-gray-400">
                    No spam. No commitment. We'll reach out promptly to discuss your project.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-forest-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <img src="/image.png" alt="D&T Landscape" className="h-16 w-auto mb-4 brightness-110" />
            <p className="text-white/60 leading-relaxed max-w-xs text-sm">
              Professional landscaping services you can count on. Serving residential and commercial
              properties with quality work and honest communication.
            </p>
            <div className="mt-5 flex gap-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-gold-400 fill-gold-400" />
                ))}
              </div>
              <span className="text-white/50 text-sm">Top-rated local service</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">
              Contact Us
            </h4>
            <div className="space-y-3">
              <a href="tel:5555555555" className="flex items-center gap-3 text-white/60 hover:text-white text-sm transition-colors">
                <Phone size={15} className="text-gold-400 shrink-0" />
                (555) 555-5555
              </a>
              <a href="mailto:info@dtlandscape.com" className="flex items-center gap-3 text-white/60 hover:text-white text-sm transition-colors">
                <Mail size={15} className="text-gold-400 shrink-0" />
                info@dtlandscape.com
              </a>
              <div className="flex items-start gap-3 text-white/60 text-sm">
                <MapPin size={15} className="text-gold-400 shrink-0 mt-0.5" />
                <span>Local residential and commercial properties</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <span>© {new Date().getFullYear()} D&T Landscape. All rights reserved.</span>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-river-500" />
            <span>Professional Landscaping Services</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <WhyUs />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
