import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Package, Truck, Shield, Globe, Clock, MapPin, Phone, Mail, CheckCircle, ArrowRight, Quote, BarChart, Snowflake, Zap, Layers, HardHat, Tractor, Factory } from 'lucide-react';
const Button = ({
  children,
  variant = 'primary',
  className = '',
  ...props
}) => {
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 rounded-none font-bold uppercase tracking-wider transition-all duration-300 transform active:scale-95";
  const variants = {
    primary: "bg-[#cc0000] text-white hover:bg-[#990000] shadow-md hover:shadow-xl",
    secondary: "bg-[#0a0a0a] text-white hover:bg-[#1a1a1a] border border-[#0a0a0a] shadow-sm",
    outline: "border-2 border-[#cc0000] text-[#cc0000] hover:bg-[#cc0000] hover:text-white"
  };
  return <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>;
};
const SectionHeading = ({
  title,
  subtitle,
  centered = true
}) => <div className={`mb-16 ${centered ? 'text-center flex flex-col items-center' : ''}`}>
    <motion.h2 initial={{
    opacity: 0,
    y: 20
  }} whileInView={{
    opacity: 1,
    y: 0
  }} viewport={{
    once: true
  }} className="text-4xl md:text-5xl font-black text-[#0a0a0a] mb-4 tracking-widest uppercase">
      {title}
    </motion.h2>
    <div className={`w-24 h-1 bg-[#cc0000] mb-6 ${centered ? '' : 'mt-2'}`} />
    {subtitle && <motion.p initial={{
    opacity: 0,
    y: 20
  }} whileInView={{
    opacity: 1,
    y: 0
  }} viewport={{
    once: true
  }} transition={{
    delay: 0.1
  }} className="text-lg text-slate-600 max-w-2xl mx-auto">
        {subtitle}
      </motion.p>}
  </div>;
const FadeIn = ({
  children,
  delay = 0,
  className = ""
}) => <motion.div initial={{
  opacity: 0,
  y: 20
}} whileInView={{
  opacity: 1,
  y: 0
}} viewport={{
  once: true,
  margin: "-50px"
}} transition={{
  duration: 0.6,
  delay
}} className={className}>
    {children}
  </motion.div>;
const Navbar = ({
  currentPage,
  setCurrentPage
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = ['Home', 'Services', 'Quote', 'About', 'Contact'];
  const isLightTop = ['Contact', 'About', 'Services'].includes(currentPage);
  return <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          {}
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setCurrentPage('Home')}>
            <div className="flex items-center gap-1 font-black text-3xl tracking-tighter italic">
              <span className="text-[#cc0000]">GIANT</span>
              <span className={scrolled || isLightTop ? 'text-[#0a0a0a]' : 'text-white'}>LOGISTICS</span>
            </div>
          </div>
          {}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => <button key={link} onClick={() => setCurrentPage(link)} className={`text-sm font-bold uppercase tracking-wider transition-colors hover:text-[#cc0000] ${currentPage === link ? 'text-[#cc0000]' : currentPage === 'Contact' ? 'text-[#cc0000]' : scrolled || isLightTop ? 'text-[#0a0a0a]' : 'text-white lg:hover:text-[#cc0000]'}`}>
                {link}
              </button>)}
            <Button onClick={() => setCurrentPage('Quote')} variant="primary" className="!py-2.5 !px-5 text-sm">
              Get a Quote
            </Button>
          </nav>
          {}
          <button className="lg:hidden p-2 text-slate-900" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} className={scrolled || isLightTop ? 'text-[#cc0000]' : 'text-slate-900 sm:text-white'} />}
          </button>
        </div>
      </div>
      {}
      <AnimatePresence>
        {isOpen && <motion.div initial={{
        opacity: 0,
        height: 0
      }} animate={{
        opacity: 1,
        height: 'auto'
      }} exit={{
        opacity: 0,
        height: 0
      }} className="lg:hidden bg-white border-t border-slate-100 overflow-hidden shadow-xl">
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map(link => <button key={link} onClick={() => setCurrentPage(link)} className={`text-sm font-medium transition-colors hover:text-red-600 ${currentPage === link ? 'text-red-600' : scrolled ? 'text-slate-600' : 'text-slate-600 lg:text-slate-200 lg:hover:text-white'}`}>
                {link}
                </button>)}
              <Button onClick={() => {
            setCurrentPage('Quote');
            setIsOpen(false);
          }} className="w-full mt-4">
                Get a Quote
              </Button>
            </div>
          </motion.div>}
      </AnimatePresence>
    </header>;
};
const Footer = ({
  setCurrentPage
}) => <footer className="bg-[#0a0a0a] text-slate-300 pt-20 pb-10 border-t-8 border-[#cc0000]">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 lg:gap-x-20 gap-y-12 mb-16">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="font-black text-3xl tracking-tighter italic">
              <span className="text-[#cc0000]">GIANT</span>
              <span className="text-white">LOGISTICS</span>
            </div>
          </div>
          <p className="text-slate-400 mb-6 leading-relaxed">
            Delivering excellence across the United States and the globe. We provide enterprise-grade logistics solutions that move at the speed of your business.
          </p>
          <div className="flex gap-4">
            {}
            <a href="mailto:jr@glogistics-llc.com" className="w-10 h-10 bg-white/5 flex items-center justify-center hover:bg-[#cc0000] hover:text-white transition-colors duration-300" title="Email Us">
              <Mail size={18} />
            </a>
            
            {}
            <a href="https://www.linkedin.com/company/giant-logistics-llc" target="_blank" className="w-10 h-10 bg-white/5 flex items-center justify-center hover:bg-[#cc0000] hover:text-white transition-colors duration-300" title="Follow us on LinkedIn">
              <Mail size={18} />
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-white font-black uppercase tracking-widest text-lg mb-6">Quick Links</h4>
          <ul className="space-y-3">
            {['Home', 'About', 'Services', 'Quote'].map(link => <li key={link}>
                <button onClick={() => setCurrentPage(link)} className="hover:text-[#cc0000] font-bold uppercase tracking-wider text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#cc0000]" />
                  {link}
                </button>
              </li>)}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-black uppercase tracking-widest text-lg mb-6">Services</h4>
          <ul className="space-y-3">
            {['Full Truckload (FTL)', 'Less Than Truckload (LTL)', 'Temperature Controlled', 'Flatbed / Open Deck', 'Expedite', 'Over-dimensional', 'Other'].map(service => <li key={service}>
                <a href="#" className="hover:text-[#cc0000] font-bold uppercase tracking-wider text-sm transition-colors flex items-center gap-2 group">
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-[#cc0000]" />
                  {service}
                </a>
              </li>)}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-black uppercase tracking-widest text-lg mb-6">Contact Us</h4>
          <ul className="space-y-4 font-medium">
            <li className="flex items-start gap-3">
              <MapPin className="text-[#cc0000] mt-1 flex-shrink-0" size={18} />
              <span>730 Holiday Drive<br />Pittsburgh, PA 15220</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-[#cc0000] flex-shrink-0" size={18} />
              <span>+1 (346) 739-8510</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-[#cc0000] flex-shrink-0" size={18} />
              <span>jr@glogistics-llc.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500 font-bold uppercase tracking-widest">
        <p>© 2026 Giant Logistics LLC. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>;
const HomeView = ({
  setCurrentPage
}) => {
  return <div className="w-full">
      {}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#0a0a0a]">
        {}
        <div className="absolute inset-0 z-0 opacity-60">
          <img src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Truck" className="w-full h-full object-cover grayscale mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[#cc0000]/20 skew-x-[-20deg] translate-x-32" />
          <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-[#cc0000]/30 skew-x-[20deg] translate-x-16 translate-y-16 blur-3xl" />
        </div>
        {}
        <div className="container mx-auto px-6 relative z-30 flex flex-col items-start justify-center min-h-[85vh]">
          <div className="max-w-3xl w-full flex flex-col items-start text-left">
            <motion.div initial={{
            opacity: 0,
            x: -30
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.8,
            delay: 0.1
          }} className="flex flex-col items-start">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-[#cc0000] text-white text-sm font-bold uppercase tracking-widest mb-8 shadow-sm">
                Enterprise Logistics Redefined
              </div>
              <h1 className="text-7xl md:text-9xl font-black text-white leading-none mb-4 tracking-tighter uppercase italic">
                GIANT
              </h1>
              <h2 className="text-4xl md:text-6xl font-black text-[#cc0000] mb-8 tracking-widest uppercase bg-white/5 backdrop-blur-sm p-2 border-l-8 border-[#cc0000]">
                LOGISTICS
              </h2>
              <p className="text-xl text-slate-300 mb-12 leading-relaxed max-w-2xl">
                Experience the raw power of modern freight. We provide seamless, robust, and ultra-efficient supply chain management built for scale.
              </p>
              <div className="flex flex-col sm:flex-row justify-start gap-4 w-full sm:w-auto">
                <Button onClick={() => setCurrentPage('Services')} className="h-14 px-10 text-lg w-full sm:w-auto">
                  Explore Services
                  <ArrowRight className="ml-2" size={20} />
                </Button>
                <Button onClick={() => setCurrentPage('Quote')} variant="outline" className="h-14 px-10 text-lg w-full sm:w-auto bg-white text-[#0a0a0a] border-2 border-white sm:bg-[#0a0a0a]/50 sm:text-white backdrop-blur-sm hover:bg-white hover:text-[#0a0a0a]">
                  Get a Quote
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
        {}
        <div className="hidden md:block absolute bottom-0 left-0 w-full h-16 bg-white skew-y-[-2deg] origin-bottom-left z-20" />
      </section>
      {}
      {}
      {}
      <section className="py-24 bg-[#0a0a0a] relative z-20 pt-32 border-t border-white/5">
        <div className="container mx-auto px-6">
          <SectionHeading title={<span className="text-white">Sectors We Empower</span>} subtitle={<span className="text-slate-400">Providing specialized logistics architecture for the world's most demanding industries.</span>} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[{
            icon: Zap,
            title: 'Energy & Infrastructure',
            desc: 'Critical logistics for power generation, renewable energy installations, and large-scale infrastructure projects requiring specialized transport and timing precision.',
            img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80'
          }, {
            icon: Factory,
            title: 'Industrial & Manufacturing',
            desc: 'Heavy-duty transport solutions for raw materials, finished machinery, and equipment.',
            img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80'
          }, {
            icon: HardHat,
            title: 'Construction & Building Materials',
            desc: 'Reliable transport for structural steel, heavy machinery, and critical job-site deliveries that keep your projects on schedule.',
            img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80'
          }, {
            icon: Tractor,
            title: 'Agriculture & Farm Equipment',
            desc: 'Precision logistics for high-value agricultural machinery, harvesting equipment, and seasonal supply chain demands across the heartland.',
            img: 'https://cdn.dev.fun/asset/1543ad5ebf4a01a7cdb8/AF11_Combine_C516C_Header_6267_01-24copy-238d94975ae14e17a0be26f3fdc2f1e6_b44d97ce.jpg'
          }, {
            icon: Snowflake,
            title: 'Food Service, Cold Storage, Pharmaceuticals',
            desc: 'Temperature-controlled logistics for perishables, frozen goods, and pharmaceutical products requiring precise climate management throughout the supply chain.',
            img: 'https://cdn.dev.fun/asset/1543ad5ebf4a01a7cdb8/1634835177119_4499fd7a.jpeg'
          }, {
            icon: Shield,
            title: 'Metals & Steel',
            desc: 'Specialized transport solutions for structural steel, coils, plate, and industrial alloys requiring expert securement and equipment.',
            img: 'https://cdn.dev.fun/asset/1543ad5ebf4a01a7cdb8/industrial-steel-supply_9ac02aa5.jpg'
          }].map((sector, i) => <FadeIn key={i} delay={i * 0.1}>
                <div className="group relative min-h-[450px] lg:h-[500px] overflow-hidden border-b-8 border-transparent hover:border-[#cc0000] transition-all duration-500">
                  {}
                  <div className="absolute inset-0">
                    <img src={sector.img} alt={sector.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-40 group-hover:opacity-60" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
                  </div>
                  
                  {}
                  <div className="relative h-full p-6 pb-10 flex flex-col justify-end">
                    <div className="w-12 h-12 text-[#cc0000] mb-4 group-hover:-translate-y-1 transition-transform duration-300">
                      <sector.icon size={36} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl md:text-2xl font-black text-white mb-2 uppercase tracking-wider">{sector.title}</h3>
                    <p className="text-slate-400 text-sm md:text-base font-medium leading-tight md:leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                      {sector.desc}
                    </p>
                    <div className="w-10 h-1 bg-[#cc0000] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                  </div>
                </div>
              </FadeIn>)}
          </div>
        </div>
      </section>
      {}
      <section className="py-24 bg-slate-50 border-t border-slate-200 relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-100 skew-x-12 translate-x-1/4 opacity-50 z-0" />
        <div className="container mx-auto px-6 relative z-10">
          <SectionHeading title="Operational Protocol" subtitle="We've streamlined shipping into three effortless steps." />
          <div className="relative max-w-5xl mx-auto">
            {}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-[#cc0000]/20 -translate-y-1/2" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              {[{
              step: '01',
              title: 'Book Shipment',
              desc: 'Get a quote and book a shipment through your personally assigned team member.'
            }, {
              step: '02',
              title: 'We Transport',
              desc: 'Our nationwide and global network takes over, ensuring secure and rapid transit.'
            }, {
              step: '03',
              title: 'Delivery',
              desc: 'Real-time tracking until the load safely reaches its final destination.'
            }].map((item, i) => <FadeIn key={i} delay={i * 0.2} className="relative text-center">
                  <div className="w-16 h-16 mx-auto bg-[#0a0a0a] border-4 border-slate-50 flex items-center justify-center relative z-10 shadow-lg mb-6 text-white font-black text-xl rounded-none skew-x-[-10deg]">
                    <div className="skew-x-[10deg]">{item.step}</div>
                  </div>
                  <h3 className="text-2xl font-black text-[#0a0a0a] mb-3 uppercase tracking-wider">{item.title}</h3>
                  <p className="text-slate-600">{item.desc}</p>
                </FadeIn>)}
            </div>
          </div>
        </div>
      </section>
      {}
      <section className="py-24 bg-[#0a0a0a] text-white overflow-hidden relative border-y-8 border-[#cc0000]">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#cc0000] skew-x-[-30deg] translate-x-3/4 opacity-10" />
        <div className="container mx-auto px-6 relative z-10">
          <SectionHeading title={<span className="text-white">The Giant Advantage</span>} subtitle={<span className="text-slate-400">Why industry leaders trust us with their critical supply chains.</span>} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[{
            icon: Clock,
            title: 'Unmatched Speed',
            desc: 'Optimized routing for the fastest delivery times possible.'
          }, {
            icon: Shield,
            title: 'Maximum Security',
            desc: 'Enterprise-grade protocols to keep your cargo safe.'
          }, {
            icon: Globe,
            title: 'Global Reach',
            desc: 'Operating seamlessly across the United States and 150+ countries worldwide.'
          }, {
            icon: Phone,
            title: '24/7 Support',
            desc: 'Dedicated logistics experts always ready to assist you.'
          }].map((feature, i) => <FadeIn key={i} delay={i * 0.1} className="h-full">
                <div className="h-full p-8 bg-[#151515] hover:bg-[#1a1a1a] transition-colors duration-300 border-l-4 border-[#cc0000] group relative overflow-hidden flex flex-col">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 skew-x-12 translate-x-8 -translate-y-8 group-hover:bg-white/10 transition-colors" />
                  <feature.icon className="text-[#cc0000] mb-6 relative z-10" size={36} />
                  <h3 className="text-xl font-black mb-3 uppercase tracking-wider relative z-10">{feature.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed relative z-10">{feature.desc}</p>
                </div>
              </FadeIn>)}
          </div>
        </div>
      </section>
      {}
    {}
      <section className="py-32 relative overflow-hidden bg-[#cc0000]">
        {}
        <div className="absolute inset-0 z-0">
          <img src="https://cdn.dev.fun/asset/1543ad5ebf4a01a7cdb8/_1086822_b5780614.jpg" alt="Logistics Background" className="w-full h-full object-cover grayscale mix-blend-multiply opacity-40" />
          {}
          <div className="absolute inset-0 bg-gradient-to-b from-[#cc0000]/80 via-[#cc0000]/40 to-[#cc0000]/80" />
        </div>

        {}
        <div className="absolute top-0 left-0 w-full h-8 bg-[#0a0a0a] skew-y-1 origin-top-left z-10" />
        
        <div className="container mx-auto px-6 relative z-20 text-center">
          <FadeIn>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 uppercase tracking-widest drop-shadow-lg">
              Ready to Optimize Your Logistics?
            </h2>
            <p className="text-white text-xl mb-10 max-w-2xl mx-auto font-medium tracking-wide drop-shadow-md">
              Get a customized quote today and see how Giant Logistics can accelerate your business growth.
            </p>
            <Button onClick={() => setCurrentPage('Quote')} variant="secondary" className="h-14 px-10 text-lg border-2 border-white/20">
              Request a Quote Now
            </Button>
          </FadeIn>
        </div>
      </section>
    </div>;
};
const QuoteView = () => {
  const handleQuoteSubmit = async e => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const rawData = Object.fromEntries(formData.entries());
    const formattedData = {
      "Timestamp": new Date().toLocaleString(),
      "Submission Type": 'Quote Request',
      "Name": rawData.name,
      "Email": rawData.email,
      "Service": rawData.service || 'Not specified',
      "Origin": `${rawData.originCity}, ${rawData.originCountry}`,
      "Destination": `${rawData.destCity}, ${rawData.destCountry}`,
      "Weight(lbs)": rawData.weight,
      "Dimensions (in)": rawData.dims,
      "Message": "Quote Request - See Details"
    };
    const scriptURL = 'https://script.google.com/macros/s/AKfycbwhYtmDhXqhpr8BLbE-oT2VXfA4tuDujhoOnryF56-JSTOvS79JxNkHNjEL2PyPYcJz/exec';
    try {
      await fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify(formattedData),
        headers: {
          'Content-Type': 'application/json'
        }
      });
      alert("Quote request transmitted successfully to the logistics hub!");
      e.target.reset();
    } catch (error) {
      console.error('Transmission Error:', error);
      const body = `Quote Request Detail:\n\nName: ${formattedData["Name"]}\nService: ${formattedData["Service"]}\nOrigin: ${formattedData["Origin"]}\nDestination: ${formattedData["Destination"]}\nWeight: ${formattedData["Weight(lbs)"]}\nDimensions: ${formattedData["Dimensions (in)"]}`;
      window.location.href = `mailto:jr@glogistics-llc.com?subject=Quote Request Fallback&body=${encodeURIComponent(body)}`;
    }
  };
  return <div className="pt-32 pb-24 min-h-screen bg-slate-50 relative">
      <div className="absolute top-0 left-0 w-full h-96 bg-[#0a0a0a] skew-y-[-2deg] origin-top-left z-0 overflow-hidden">
        {}
        <div className="absolute inset-0">
          <img src="https://cdn.dev.fun/asset/1543ad5ebf4a01a7cdb8/LG_1042652_678804f9.jpg" alt="Background" className="w-full h-full object-cover opacity-20 grayscale mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30" />
        </div>
      </div>
      <div className="container mx-auto px-6 max-w-3xl relative z-10">
        <SectionHeading title={<span className="text-white drop-shadow-md">Request a Quote</span>} subtitle={<span className="text-slate-300 drop-shadow">Fill out the details below and our team will get back to you within 2 hours.</span>} />
        <FadeIn className="bg-white rounded-none shadow-2xl p-8 md:p-12 border-t-8 border-[#cc0000]">
          <form className="space-y-8" onSubmit={handleQuoteSubmit}>
            {}
            <div>
              <h3 className="text-xl font-black text-[#0a0a0a] mb-4 flex items-center gap-2 uppercase tracking-wider">
                <Package className="text-[#cc0000]" /> Service Type
              </h3>
              <div className="flex flex-wrap justify-center gap-4">
                {['FTL', 'LTL', 'Refrigerated', 'Flatbed / Open Deck', 'Expedite', 'Over-dimensional', 'Other'].map(type => <label key={type} className="relative cursor-pointer group h-full w-[45%] md:w-auto md:min-w-[160px] flex-grow md:flex-grow-0">
                    <input type="radio" name="service" value={type} className="peer sr-only" />
                    <div className="flex items-center justify-center h-full p-2 py-4 sm:p-4 px-4 rounded-none border-2 border-slate-200 text-center font-bold uppercase tracking-wider text-[11px] sm:text-sm text-slate-600 peer-checked:border-[#cc0000] peer-checked:text-[#cc0000] peer-checked:bg-[#cc0000]/5 transition-all group-hover:border-slate-400">
                      {type}
                    </div>
                  </label>)}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {}
              <div className="space-y-4">
                <h3 className="text-xl font-black text-[#0a0a0a] flex items-center gap-2 uppercase tracking-wider">
                  <MapPin className="text-[#cc0000]" /> Origin
                </h3>
                <div className="space-y-4">
                  <input type="text" name="originCity" placeholder="City or Port" className="w-full px-4 py-3 rounded-none border-2 border-slate-200 focus:border-[#cc0000] focus:ring-0 outline-none transition-all bg-slate-50" />
                  <input type="text" name="originCountry" placeholder="Country" className="w-full px-4 py-3 rounded-none border-2 border-slate-200 focus:border-[#cc0000] focus:ring-0 outline-none transition-all bg-slate-50" />
                </div>
              </div>
              {}
              <div className="space-y-4">
                <h3 className="text-xl font-black text-[#0a0a0a] flex items-center gap-2 uppercase tracking-wider">
                  <MapPin className="text-[#cc0000]" /> Destination
                </h3>
                <div className="space-y-4">
                  <input type="text" name="destCity" placeholder="City or Port" className="w-full px-4 py-3 rounded-none border-2 border-slate-200 focus:border-[#cc0000] focus:ring-0 outline-none transition-all bg-slate-50" />
                  <input type="text" name="destCountry" placeholder="Country" className="w-full px-4 py-3 rounded-none border-2 border-slate-200 focus:border-[#cc0000] focus:ring-0 outline-none transition-all bg-slate-50" />
                </div>
              </div>
            </div>
            {}
            <div>
              <h3 className="text-xl font-black text-[#0a0a0a] mb-4 flex items-center gap-2 uppercase tracking-wider">
                <BarChart className="text-[#cc0000]" /> Cargo Details
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <input type="number" name="weight" placeholder="Total Weight (lbs)" className="w-full px-4 py-3 rounded-none border-2 border-slate-200 focus:border-[#cc0000] focus:ring-0 outline-none transition-all bg-slate-50" />
                <input type="text" name="dims" placeholder="Dimensions (L x W x H in)" className="w-full px-4 py-3 rounded-none border-2 border-slate-200 focus:border-[#cc0000] focus:ring-0 outline-none transition-all bg-slate-50" />
              </div>
            </div>
            {}
            <div className="pt-6 border-t-2 border-slate-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" name="name" required placeholder="Full Name" className="w-full px-4 py-3 rounded-none border-2 border-slate-200 focus:border-[#cc0000] focus:ring-0 outline-none transition-all bg-slate-50" />
                <input type="email" name="email" required placeholder="Email Address" className="w-full px-4 py-3 rounded-none border-2 border-slate-200 focus:border-[#cc0000] focus:ring-0 outline-none transition-all bg-slate-50" />
              </div>
            </div>
            <Button type="submit" className="w-full py-4 text-xl mt-8">
              Submit Request
            </Button>
          </form>
        </FadeIn>
      </div>
    </div>;
};
const ServicesView = ({
  setCurrentPage
}) => {
  const services = [{
    title: "Full Truckload (FTL)",
    desc: "For high-volume shipments requiring dedicated space, our FTL service provides direct, point-to-point transit. Enjoy faster delivery times, reduced handling, and maximum security for your most critical loads.",
    icon: Truck,
    img: "https://cdn.dev.fun/asset/1543ad5ebf4a01a7cdb8/Ground-Transportation-FTL-Trucking-Mexico-USA-Canada-e1623050655997-1024x512_e011ed3b.webp"
  }, {
    title: "Less Than Truckload (LTL)",
    desc: "Optimize your shipping budget with our efficient LTL network. We consolidate your freight with other shipments, offering flexible, cost-effective transport without compromising on reliability or tracking visibility.",
    icon: Layers,
    img: "https://cdn.dev.fun/asset/1543ad5ebf4a01a7cdb8/_1086822_b5780614.jpg"
  }, {
    title: "Temperature Controlled",
    desc: "Protect your sensitive cargo with our state-of-the-art refrigerated transport. From pharmaceuticals to perishables, we maintain precise climate conditions throughout the entire journey with real-time monitoring.",
    icon: Snowflake,
    img: "https://cdn.dev.fun/asset/1543ad5ebf4a01a7cdb8/blog-reefer-freight_7a738c00.jpg"
  }, {
    title: "Flatbed / Open Deck",
    desc: "Specialized transport for freight that exceeds standard dimensions. Our open deck solutions provide expert securement for industrial machinery, construction materials, and oversized equipment that requires versatile loading options.",
    icon: Shield,
    img: "https://cdn.dev.fun/asset/1543ad5ebf4a01a7cdb8/drop deck_ce448774.jpeg"
  }, {
    title: "Expedite",
    desc: "When time is your most critical asset, our expedited shipping ensures your freight never stops moving. Dedicated, non-stop transport for your most urgent deliveries.",
    icon: Zap,
    img: "https://cdn.dev.fun/asset/1543ad5ebf4a01a7cdb8/thumbnail_image001_be798690.jpg"
  }, {
    title: "Over-dimensional",
    desc: "Specialized transport for heavy, oversized, or unusually shaped cargo. Our experienced team handles all permitting, routing, and escort logistics.",
    icon: Package,
    img: "https://cdn.dev.fun/asset/1543ad5ebf4a01a7cdb8/thumbnail_image_216ad584.png"
  }, {
    title: "Other",
    desc: "Have a unique logistics challenge? We provide customized solutions tailored exactly to your complex supply chain requirements.",
    icon: Globe,
    img: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  }];
  return <div className="pt-24 min-h-screen bg-white">
      {}
      <div className="bg-[#0a0a0a] py-32 text-center relative border-b-8 border-[#cc0000] overflow-hidden">
        {}
        <div className="absolute inset-0 z-0">
          <img src="https://cdn.dev.fun/asset/1543ad5ebf4a01a7cdb8/LG_1042604_a99de0bb.jpg" alt="Background" className="w-full h-full object-cover opacity-20 grayscale mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <SectionHeading title={<span className="text-white">Our Services</span>} subtitle={<span className="text-slate-400">End-to-end supply chain mastery.</span>} />
        </div>
      </div>
      {}
      <div className="container mx-auto px-6 py-24 space-y-32 relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 -translate-x-1/2 hidden md:block" />
        {services.map((service, i) => <div key={i} className={`flex flex-col gap-12 items-center relative ${i % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
            <div className="hidden md:block absolute left-1/2 top-1/2 w-4 h-4 bg-[#cc0000] -translate-x-1/2 -translate-y-1/2 rotate-45 z-10" />
            <FadeIn className="w-full md:w-1/2">
              <div className="relative rounded-none overflow-hidden shadow-2xl group border-4 border-[#0a0a0a]">
                <div className="absolute inset-0 bg-[#cc0000]/30 mix-blend-multiply group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img src={service.img} alt={service.title} className="w-full h-[400px] object-cover transform group-hover:scale-110 grayscale group-hover:grayscale-0 transition-all duration-700" />
              </div>
            </FadeIn>
            <FadeIn className="w-full md:w-1/2 space-y-6 md:px-12">
              <div className="w-16 h-16 bg-[#0a0a0a] text-white flex items-center justify-center skew-x-[-10deg]">
                <div className="skew-x-[10deg]"><service.icon size={32} /></div>
              </div>
              <h2 className="text-4xl font-black text-[#0a0a0a] tracking-widest uppercase">{service.title}</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">{service.desc}</p>
              <ul className="space-y-3 pt-4">
                {['Real-time visibility', 'Dedicated support', 'Customs clearance'].map((item, j) => <li key={j} className="flex items-center gap-3 text-[#0a0a0a] font-bold uppercase tracking-wide">
                    <CheckCircle className="text-[#cc0000]" size={20} />
                    {item}
                  </li>)}
              </ul>
              <div className="pt-6">
                <Button variant="secondary" onClick={() => setCurrentPage('Quote')}>
                  Get a Quote
                </Button>
              </div>
            </FadeIn>
          </div>)}
      </div>
    </div>;
};
const AboutView = () => {
  return <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="container mx-auto px-6">
        {}
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-32">
          <FadeIn className="w-full lg:w-1/2 space-y-8">
            <h1 className="text-5xl md:text-6xl font-black text-[#0a0a0a] leading-tight tracking-widest uppercase">
              Moving the Nation & the World,<br /> <span className="text-[#cc0000]">One Load at a Time.</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed font-medium">
              Representing three premier asset-based brokers, Giant Logistics commands a formidable fleet of over 2,500 trucks and 5,000 trailers. This massive internal capacity is amplified by our network of 25,000 vetted, premium carriers, providing the uncompromising scale essential for the world's most demanding supply chains.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8 border-t-4 border-[#0a0a0a]">
              <div>
                <h4 className="text-xl font-black text-[#0a0a0a] mb-2 uppercase tracking-wider">Our Mission</h4>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">To provide radically transparent, perfectly executed heavy-duty freight solutions.</p>
              </div>
              <div>
                <h4 className="text-xl font-black text-[#0a0a0a] mb-2 uppercase tracking-wider">Our Vision</h4>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">A world where scale and distance are conquered by operational excellence.</p>
              </div>
            </div>
          </FadeIn>
          <FadeIn className="w-full lg:w-1/2">
            <div className="relative rounded-none overflow-hidden shadow-2xl border-l-8 border-[#cc0000]">
              <img src="https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Warehouse" className="w-full h-[600px] object-cover grayscale" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent flex items-end p-10">
                <div className="text-white">
                  <Quote size={40} className="text-[#cc0000] mb-4 opacity-50" />
                  <p className="text-2xl font-bold leading-snug mb-4 tracking-wide uppercase">"Logistics is the engine of the national and global economy. We are the fuel."</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
        {}
        <div className="bg-[#0a0a0a] rounded-none p-12 md:p-20 relative overflow-hidden border-t-8 border-[#cc0000]">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 relative z-10 text-center">
            {[{
            num: '150+',
            label: 'US & Global Regions Support'
          }, {
            num: '2.5M+',
            label: 'Shipments Delivered'
          }, {
            num: '99.9%',
            label: 'On-Time Rate'
          }, {
            num: '24/7',
            label: 'Tracking & Communication'
          }].map((stat, i) => <FadeIn key={i} delay={i * 0.1}>
                <div className="text-5xl md:text-6xl font-black text-white mb-4 tracking-tighter">{stat.num}</div>
                <div className="text-[#cc0000] font-bold tracking-widest uppercase text-sm">{stat.label}</div>
              </FadeIn>)}
          </div>
        </div>
      </div>
    </div>;
};
const ContactView = () => {
  const handleContactSubmit = async e => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    const submissionData = {
      "Timestamp": new Date().toLocaleString(),
      "Submission Type": 'Contact Message',
      "Name": `${data.firstName} ${data.lastName}`.trim(),
      "Email": data.email,
      "Service": "N/A",
      "Origin": "N/A",
      "Destination": "N/A",
      "Weight(lbs)": "N/A",
      "Dimensions (in)": "N/A",
      "Message": data.message
    };
    const scriptURL = 'https://script.google.com/macros/s/AKfycbwhYtmDhXqhpr8BLbE-oT2VXfA4tuDujhoOnryF56-JSTOvS79JxNkHNjEL2PyPYcJz/exec';
    try {
      await fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify(submissionData),
        headers: {
          'Content-Type': 'application/json'
        }
      });
      alert("Message transmitted successfully to Giant Logistics HQ!");
      e.target.reset();
    } catch (error) {
      console.error('Transmission Error:', error);
      window.location.href = `mailto:jr@glogistics-llc.com?subject=Contact Fallback`;
    }
  };
  return <div className="pt-32 pb-24 min-h-screen bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeading title="Get in Touch" subtitle="Our team is ready to assist you around the clock." />
        <div className="flex flex-col lg:flex-row gap-8">
          {}
          <FadeIn className="w-full lg:w-2/3 bg-slate-50 p-8 md:p-12 rounded-none border-t-8 border-[#0a0a0a]">
            <h3 className="text-2xl font-black text-[#0a0a0a] mb-8 uppercase tracking-wider">Send us a Message</h3>
            <form className="space-y-6" onSubmit={handleContactSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold uppercase tracking-wider text-[#0a0a0a] mb-2">First Name</label>
                  <input type="text" name="firstName" required className="w-full px-4 py-3 rounded-none border-2 border-slate-200 focus:border-[#cc0000] focus:ring-0 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-bold uppercase tracking-wider text-[#0a0a0a] mb-2">Last Name</label>
                  <input type="text" name="lastName" required className="w-full px-4 py-3 rounded-none border-2 border-slate-200 focus:border-[#cc0000] focus:ring-0 outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold uppercase tracking-wider text-[#0a0a0a] mb-2">Email Address</label>
                <input type="email" name="email" required className="w-full px-4 py-3 rounded-none border-2 border-slate-200 focus:border-[#cc0000] focus:ring-0 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold uppercase tracking-wider text-[#0a0a0a] mb-2">Message</label>
                <textarea rows="4" name="message" required className="w-full px-4 py-3 rounded-none border-2 border-slate-200 focus:border-[#cc0000] focus:ring-0 outline-none transition-all resize-none"></textarea>
              </div>
              <Button type="submit" className="w-full py-4 text-xl">Send Message</Button>
            </form>
          </FadeIn>
          {}
          <FadeIn delay={0.2} className="w-full lg:w-1/3 space-y-8">
            <div className="bg-[#cc0000] text-white p-8 rounded-none shadow-xl border-l-8 border-[#0a0a0a]">
              <h3 className="text-2xl font-black mb-6 uppercase tracking-wider">US & Global HQ</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="bg-[#0a0a0a] p-3 rounded-none skew-x-[-10deg]"><MapPin size={20} className="text-white skew-x-[10deg]" /></div>
                  <div>
                    <p className="font-bold uppercase tracking-wide mb-1">Address</p>
                    <p className="text-white/80 text-sm leading-relaxed font-medium">730 Holiday Drive<br />Pittsburgh, PA 15220</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-[#0a0a0a] p-3 rounded-none skew-x-[-10deg]"><Phone size={20} className="text-white skew-x-[10deg]" /></div>
                  <div>
                    <p className="font-bold uppercase tracking-wide mb-1">Phone</p>
                    <p className="text-white/80 text-sm font-medium">+1 (346) 739-8510</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-[#0a0a0a] p-3 rounded-none skew-x-[-10deg]"><Mail size={20} className="text-white skew-x-[10deg]" /></div>
                  <div>
                    <p className="font-bold uppercase tracking-wide mb-1">Email</p>
                    <p className="text-white/80 text-sm font-medium">jr@glogistics-llc.com</p>
                  </div>
                </li>
              </ul>
            </div>
            {}
            <div className="bg-slate-200 h-[250px] rounded-none overflow-hidden relative group border-4 border-[#0a0a0a]">
              <div className="absolute inset-0 bg-transparent pointer-events-none transition-colors duration-300 z-10" />
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d350000.0!2d-80.06338456417537!3d40.43147814467007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8834f16f48068503%3A0x8df915a15aa21b34!2sPittsburgh%2C%20PA!5e0!3m2!1sen!2sus!4v1714496464010!5m2!1sen!2sus" className="w-full h-full border-0 grayscale group-hover:grayscale-0 transition-all duration-500 relative z-0" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Interactive Map of Pittsburgh, PA"></iframe>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>;
};
export default function App() {
  const [currentPage, setCurrentPage] = useState('Home');
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [currentPage]);
  const renderPage = () => {
    switch (currentPage) {
      case 'Home':
        return <HomeView setCurrentPage={setCurrentPage} />;
      case 'Quote':
        return <QuoteView />;
      case 'Services':
        return <ServicesView setCurrentPage={setCurrentPage} />;
      case 'About':
        return <AboutView />;
      case 'Contact':
        return <ContactView />;
      default:
        return <HomeView setCurrentPage={setCurrentPage} />;
    }
  };
  return <div className="min-h-screen bg-white font-sans text-slate-900 antialiased selection:bg-[#cc0000] selection:text-white">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <AnimatePresence mode="wait">
        <motion.main key={currentPage} initial={{
        opacity: 0,
        y: 10
      }} animate={{
        opacity: 1,
        y: 0
      }} exit={{
        opacity: 0,
        y: -10
      }} transition={{
        duration: 0.3
      }}>
          {renderPage()}
        </motion.main>
      </AnimatePresence>
      <Footer setCurrentPage={setCurrentPage} />
    </div>;
}
