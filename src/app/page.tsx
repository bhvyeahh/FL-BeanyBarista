"use client";

import React, { useState } from "react";
import { Star, Menu, X, Instagram, Facebook, Twitter, ArrowRight, MapPin, Clock } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence, Variants } from "framer-motion";

// --- Data & Content ---

const MENU_CATEGORIES = [
  {
    id: "coffee",
    title: "Signature Coffee",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop", 
    badge: "Bestseller",
    items: [
      { name: "Espresso", price: "$3.50", desc: "A rich, concentrated form of coffee served in small, strong shots." },
      { name: "Cortado", price: "$4.00", desc: "Espresso mixed with a roughly equal amount of warm milk." },
      { name: "Honey Oat Latte", price: "$5.50", desc: "Espresso, oat milk, local honey, and a dash of cinnamon." },
      { name: "Cappuccino", price: "$4.50", desc: "Equal parts espresso, steamed milk, and velvety foam." },
      { name: "Cold Brew", price: "$5.00", desc: "Steeped for 18 hours for a smooth, low-acid finish." },
    ]
  },
  {
    id: "specialty",
    title: "Specialty Lattes",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=1887&auto=format&fit=crop", 
    badge: "Must Try",
    items: [
      { name: "Matcha Latte", price: "$5.50", desc: "Ceremonial grade matcha whisked to perfection with steamed milk." },
      { name: "Golden Turmeric", price: "$5.50", desc: "Turmeric, ginger, black pepper, and cinnamon. Anti-inflammatory goodness." },
      { name: "Spiced Chai", price: "$5.00", desc: "House-made chai concentrate with star anise and cardamom." },
      { name: "Lavender Fog", price: "$5.25", desc: "Earl Grey tea, vanilla syrup, and steamed milk with lavender buds." },
      { name: "Rose Pistachio", price: "$6.00", desc: "A floral delight with crushed pistachios and rose water syrup." },
    ]
  },
  {
    id: "pastries",
    title: "Fresh Pastries",
    image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?q=80&w=1935&auto=format&fit=crop",
    badge: "Baked Daily",
    items: [
      { name: "Almond Croissant", price: "$4.75", desc: "Buttery pastry filled with almond frangipane and topped with sliced almonds." },
      { name: "Morning Bun", price: "$4.25", desc: "Flaky dough rolled with cinnamon sugar and orange zest." },
      { name: "Blueberry Scone", price: "$3.75", desc: "Tender, crumbly scone packed with fresh blueberries and lemon glaze." },
      { name: "Banana Walnut Bread", price: "$4.00", desc: "Moist, dense, and toasted to perfection. Served with espresso butter." },
    ]
  },
  {
    id: "savory",
    title: "Savory & Brunch",
    image: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=2070&auto=format&fit=crop",
    badge: "Kitchen",
    items: [
      { name: "Avocado Toast", price: "$12.00", desc: "Sourdough, smashed avocado, chili flakes, radish, and microgreens." },
      { name: "Breakfast Burrito", price: "$11.00", desc: "Scrambled eggs, potato, cheddar, black beans, and salsa verde." },
      { name: "Grilled Cheese", price: "$9.50", desc: "A blend of aged cheddar and gruyère on rustic country loaf." },
      { name: "Quiche of the Day", price: "$8.50", desc: "Flaky crust with seasonal vegetables and creamy custard." },
    ]
  }
];

// --- Animations ---

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "py-4 bg-[#FFFDF7]/90 backdrop-blur-md shadow-sm" : "py-8 bg-transparent"}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold font-sans tracking-tighter leading-none text-gray-900 z-50 relative">
          Beany<br/><span className="text-gray-600">Barista</span>
        </a>
        
        {/* Desktop Links */}
        <div className="hidden md:flex gap-10 font-medium text-sm tracking-wide text-gray-800">
          <a href="#home" className="hover:text-amber-700 transition-colors">Home</a>
          <a href="#menu" className="hover:text-amber-700 transition-colors">Menu</a>
          <a href="#about" className="hover:text-amber-700 transition-colors">About</a>
          <a href="#location" className="hover:text-amber-700 transition-colors">Location</a>
        </div>

        <button className="hidden md:block bg-gray-900 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all hover:scale-105 active:scale-95">
          Order Online
        </button>

        {/* Mobile Toggle */}
        <button className="md:hidden z-50 p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="text-gray-900" /> : <Menu className="text-gray-900" />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-0 left-0 w-full h-screen bg-[#FFFDF7] flex flex-col items-center justify-center gap-8 z-40"
            >
              <a href="#home" className="text-3xl font-bold text-gray-900" onClick={() => setIsOpen(false)}>Home</a>
              <a href="#menu" className="text-3xl font-bold text-gray-900" onClick={() => setIsOpen(false)}>Menu</a>
              <a href="#about" className="text-3xl font-bold text-gray-900" onClick={() => setIsOpen(false)}>Story</a>
              <a href="#location" className="text-3xl font-bold text-gray-900" onClick={() => setIsOpen(false)}>Visit</a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-24 px-6 bg-[#FFFDF7] overflow-hidden">
      <div className="container mx-auto max-w-7xl text-center z-10 relative">
        
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="flex justify-center items-center gap-2 mb-8"
        >
          <div className="bg-[#FFF8EA] border border-[#F5E6D3] px-5 py-2 rounded-full text-sm font-medium flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow cursor-default">
             <span className="text-gray-600">Google Rating:</span> 
             <div className="flex gap-0.5">
               {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="#1F2937" className="text-gray-900" />)}
             </div>
             <span className="font-bold text-gray-900">4.9</span>
          </div>
        </motion.div>
        
        <motion.h1 
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-6xl md:text-8xl font-bold text-gray-900 mb-8 tracking-tighter leading-[1.1]"
        >
          Brewed to <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900">perfection.</span>
        </motion.h1>
        
        <motion.p 
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ delay: 0.1 }}
          className="text-gray-600 text-lg md:text-xl mb-10 max-w-xl mx-auto leading-relaxed"
        >
          Your daily ritual, elevated. Experience artisan coffee, house-made pastries, and a warm atmosphere in the heart of the city.
        </motion.p>
        
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ delay: 0.2 }}
        >
          <button className="bg-gray-900 text-white px-10 py-4 rounded-full font-medium text-lg hover:bg-gray-800 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-gray-200">
            Explore Menu
          </button>
        </motion.div>

        {/* Hero Image Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="mt-24 grid grid-cols-1 md:grid-cols-12 gap-6 h-[500px] md:h-[600px] items-end"
        >
          {/* Left - Aesthetic Detail */}
          <div className="hidden md:block md:col-span-3 h-[80%] relative rounded-[40px] overflow-hidden translate-y-12 shadow-2xl">
             <Image 
               src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1000&auto=format&fit=crop" 
               alt="Coffee Detail" fill className="object-cover hover:scale-105 transition-transform duration-700" 
             />
             <div className="absolute inset-0 bg-black/10"></div>
          </div>

          {/* Center - Main Feature */}
          <div className="col-span-1 md:col-span-6 h-full relative rounded-[48px] overflow-hidden shadow-2xl z-20 group">
             <Image 
               src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop" 
               alt="Cafe Interior" fill className="object-cover group-hover:scale-105 transition-transform duration-1000" priority
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
             <div className="absolute bottom-10 left-10 text-white text-left">
                <p className="text-sm font-medium uppercase tracking-widest mb-2 opacity-90">Now Roasting</p>
                <p className="text-3xl font-bold">Ethiopia Yirgacheffe</p>
             </div>
          </div>

          {/* Right - Latte Art */}
          <div className="hidden md:block md:col-span-3 h-[80%] relative rounded-[40px] overflow-hidden translate-y-12 shadow-2xl">
              <Image 
               src="https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1937&auto=format&fit=crop" 
               alt="Latte Art" fill className="object-cover hover:scale-105 transition-transform duration-700" 
             />
             <div className="absolute inset-0 bg-black/10"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const MenuSection = () => {
  return (
    <section id="menu" className="py-32 px-6 bg-[#FFFDF7]">
      <div className="container mx-auto max-w-7xl">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeInUp}
          className="text-center mb-24"
        >
          <span className="text-amber-700 font-bold tracking-widest text-sm uppercase mb-4 block">Our Offerings</span>
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 tracking-tight">Curated Menu</h2>
        </motion.div>
        
        <div className="space-y-32">
          {MENU_CATEGORIES.map((cat, idx) => (
            <motion.div 
              key={cat.id} 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className={`flex flex-col md:flex-row gap-12 md:gap-20 items-stretch ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              
              {/* Menu Card */}
              <div className="flex-1 bg-[#FFF8EA] p-10 md:p-16 rounded-[48px] w-full shadow-sm hover:shadow-xl transition-shadow duration-500">
                <div className="flex justify-between items-start mb-12">
                   <h3 className="text-4xl font-bold text-gray-900 tracking-tight">{cat.title}</h3>
                   <div className="bg-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-gray-900 shadow-sm">
                     {cat.items.length} Items
                   </div>
                </div>
                
                <div className="space-y-10">
                  {cat.items.map((item, i) => (
                    <div key={i} className="group">
                      <div className="flex justify-between items-baseline mb-3 relative">
                        <h4 className="font-bold text-xl text-gray-900 group-hover:text-amber-800 transition-colors z-10 bg-[#FFF8EA] pr-4">
                          {item.name}
                        </h4>
                        <div className="flex-grow border-b-2 border-dotted border-gray-300 relative top-[-6px]"></div>
                        <span className="font-bold text-lg text-gray-900 pl-4 bg-[#FFF8EA] z-10">{item.price}</span>
                      </div>
                      <p className="text-gray-500 text-sm leading-relaxed font-medium max-w-[90%]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image Card */}
              <div className="flex-1 w-full relative min-h-[400px] md:min-h-full">
                <div className="relative w-full h-full rounded-[48px] overflow-hidden shadow-2xl group">
                  <Image 
                    src={cat.image} 
                    alt={cat.title} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  />
                  {cat.badge && (
                    <div className="absolute top-8 left-8 bg-[#FFFDF7]/95 backdrop-blur-sm px-5 py-2 rounded-full text-sm font-bold text-gray-900 shadow-lg">
                      {cat.badge}
                    </div>
                  )}
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6 bg-[#FFFDF7]">
      <div className="container mx-auto max-w-7xl">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="bg-[#FFF8EA] rounded-[56px] p-6 md:p-8 flex flex-col lg:flex-row gap-12 lg:gap-20 shadow-lg overflow-hidden"
        >
          {/* Image Side */}
          <div className="relative w-full lg:w-1/2 h-[400px] lg:h-auto rounded-[40px] overflow-hidden shadow-inner">
            <Image 
              src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=2071&auto=format&fit=crop" 
              alt="Cozy Interior" 
              fill 
              className="object-cover hover:scale-105 transition-transform duration-1000"
            />
            {/* Floating Logo Badge */}
            <div className="absolute top-8 left-8 bg-[#FFFDF7]/90 backdrop-blur-md px-5 py-4 rounded-2xl shadow-lg">
               <span className="font-bold text-lg leading-tight block text-gray-900">
                 Beany<br/>Barista
               </span>
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center py-4 lg:py-16 pr-4 lg:pr-12">
             <span className="text-amber-700 font-bold tracking-widest text-sm uppercase mb-4">Our Story</span>
             
             <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8 tracking-tight">
               More than just <br/> a coffee shop.
             </h2>
             
             <p className="text-gray-600 text-lg leading-loose mb-8">
               Latte Haven is a sanctuary in the bustling city. We believe in the power of a pause. Whether you're here for the single-origin pour-over, the house-baked pastries, or just a quiet corner to read, we've designed every detail for your comfort.
             </p>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
               <div className="flex gap-4 items-start">
                  <div className="bg-white p-3 rounded-full shadow-sm">
                    <Clock size={20} className="text-gray-900" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Opening Hours</h4>
                    <p className="text-sm text-gray-600">Mon-Fri: 7am - 8pm</p>
                    <p className="text-sm text-gray-600">Sat-Sun: 8am - 9pm</p>
                  </div>
               </div>
               
               <div className="flex gap-4 items-start">
                  <div className="bg-white p-3 rounded-full shadow-sm">
                    <MapPin size={20} className="text-gray-900" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Find Us</h4>
                    <p className="text-sm text-gray-600">123 Latte Lane</p>
                    <p className="text-sm text-gray-600">Food City, FC 12345</p>
                  </div>
               </div>
             </div>

             <div className="flex gap-4">
                <button className="bg-gray-900 text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200 flex items-center gap-2 group">
                  Get Directions <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#FFFDF7] py-16 text-center border-t border-[#F0E6D6]">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 tracking-tight">Beany Barista</h2>
        
        <div className="flex justify-center gap-8 mb-10">
          <a href="#" className="p-3 bg-[#FFF8EA] rounded-full text-gray-900 hover:bg-gray-200 transition-colors">
            <Instagram size={20} />
          </a>
          <a href="#" className="p-3 bg-[#FFF8EA] rounded-full text-gray-900 hover:bg-gray-200 transition-colors">
            <Twitter size={20} />
          </a>
          <a href="#" className="p-3 bg-[#FFF8EA] rounded-full text-gray-900 hover:bg-gray-200 transition-colors">
            <Facebook size={20} />
          </a>
        </div>
        
        <div className="flex justify-center gap-8 text-sm font-medium text-gray-500 mb-8">
          <a href="#" className="hover:text-gray-900 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gray-900 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-gray-900 transition-colors">Contact</a>
        </div>

        <p className="text-gray-400 text-sm">
          © 2025 Beany Barista Coffee Co. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default function Home() {
  return (
    <main className="bg-[#FFFDF7] min-h-screen text-gray-900 font-sans selection:bg-[#E6D5C3] selection:text-gray-900 scroll-smooth">
      <Navbar />
      <Hero />
      <MenuSection />
      <AboutSection />
      <Footer />
    </main>
  );
}