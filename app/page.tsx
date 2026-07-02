"use client";

import React, { useState, useEffect } from 'react';

// --- Inline SVGs for Icons ---
const ChevronDown = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>;
const Search = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>;
const Truck = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 18H3c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v11"/><path d="M14 9h4l4 4v4c0 .6-.4 1-1 1h-2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>;
const Shield = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const Clock = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const CreditCard = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>;
const Eye = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>;
const Plus = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>;
const MenuIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>;
const Star = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#6a5b82" stroke="#6a5b82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;

// --- Helper Components ---
type WavyDividerProps = {
  bgColor: string;
};

const WavyDivider = ({ bgColor }: WavyDividerProps) => (
  <div className="w-full overflow-hidden leading-none" style={{ backgroundColor: bgColor }}>
    <svg className="relative block w-full h-[40px] md:h-[60px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C71.39,23.3,148.24,53.8,217.5,60.85,252.12,64.39,286.72,62.89,321.39,56.44Z" fill="#fcf9f2"></path>
    </svg>
  </div>
);

const WavyDividerBottom = ({ bgColor }: WavyDividerProps) => (
    <div className="w-full overflow-hidden leading-none rotate-180" style={{ backgroundColor: bgColor }}>
      <svg className="relative block w-full h-[40px] md:h-[60px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C71.39,23.3,148.24,53.8,217.5,60.85,252.12,64.39,286.72,62.89,321.39,56.44Z" fill="#fcf9f2"></path>
      </svg>
    </div>
);

export default function BabyStoreHome() {
  // --- State for dynamic elements ---
  const [activeTab, setActiveTab] = useState('FASHION');
  const [timeLeft, setTimeLeft] = useState({ days: 90, hours: 2, minutes: 35, seconds: 54 });

  // Countdown Timer Logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else {
          seconds = 59;
          if (minutes > 0) minutes--;
          else {
            minutes = 59;
            if (hours > 0) hours--;
            else {
              hours = 23;
              if (days > 0) days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // --- Mock Data ---
  const products = [
    { id: 1, name: "Two-Tone Baby Sweater", price: "€69,00 EUR", img: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=600&q=80", category: "FASHION" },
    { id: 2, name: "Adorable Dog-Themed Baby Romper", price: "€59,00 EUR", img: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=600&q=80", category: "FASHION" },
    { id: 3, name: "White Knit Baby Set", price: "€79,00 EUR", img: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=600&q=80", category: "FASHION" },
    { id: 4, name: "Cozy Knit Baby Boy Overall", price: "€79,00 EUR", img: "https://images.unsplash.com/photo-1598539961915-040bb3be3f69?auto=format&fit=crop&w=600&q=80", category: "FASHION" },
  ];

  const testimonials = [
    { name: "Sophia Johnson", text: "furniture is not only functional but looks amazing in my child's room. Highly recommend!", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80" },
    { name: "Emma Harrison", text: "The quality of the baby clothes is outstanding! Soft, comfy, and perfect for my little one. Will definitely buy again!", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80" },
    { name: "Liam Wilson", text: "I bought a few toys for my baby, and the quality is fantastic. Soft, safe, and fun!", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80" }
  ];

  return (
    <div className="min-h-screen bg-[#fcf9f2] font-nunito text-[#4a423e] overflow-x-hidden selection:bg-[#6a5b82] selection:text-white">
      {/* Custom Styles for Fonts and Animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700;800&display=swap');
        .font-fredoka { font-family: 'Fredoka', sans-serif; }
        .font-nunito { font-family: 'Nunito', sans-serif; }
        
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: 200%;
          animation: marquee 20s linear infinite;
        }
        
        /* Custom Scrollbar styling */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #fcf9f2; }
        ::-webkit-scrollbar-thumb { background: #d3c7b6; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #bbaea0; }
        
        .hotspot-pulse {
            box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.7);
            animation: pulse-white 2s infinite;
        }
        @keyframes pulse-white {
            0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.7); }
            70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(255, 255, 255, 0); }
            100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(255, 255, 255, 0); }
        }
      `}} />

      {/* --- HEADER --- */}
      <header className="bg-[#38312e] text-[#fcf9f2] py-4 px-8 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm font-semibold tracking-wide">
          <div className="flex items-center space-x-8">
            <nav className="hidden md:flex space-x-6 items-center">
              <a href="#" className="flex items-center hover:text-[#c4b5a3] transition">Shop <ChevronDown /></a>
              <a href="#" className="flex items-center hover:text-[#c4b5a3] transition">About <ChevronDown /></a>
              <a href="#" className="flex items-center hover:text-[#c4b5a3] transition">Specials <ChevronDown /></a>
              <a href="#" className="flex items-center hover:text-[#c4b5a3] transition">Furniture <ChevronDown /></a>
              <a href="#" className="relative hover:text-[#c4b5a3] transition">
                Big Savings
                <span className="absolute -top-3 -right-6 bg-[#ff6b6b] text-white text-[9px] px-1.5 py-0.5 rounded font-bold">HOT</span>
              </a>
              <a href="#" className="hover:text-[#c4b5a3] transition">Features</a>
            </nav>
          </div>
          <div className="flex items-center">
            <button className="hover:text-[#c4b5a3] transition"><Search /></button>
          </div>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="relative w-full h-[85vh] bg-[#d7c9b8] flex items-center">
        {/* Background Image Setup */}1
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: 'url("/images/baby.jpeg")' }}
        >
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <div className="max-w-xl text-white">
            <h1 className="text-6xl md:text-7xl font-fredoka font-bold leading-tight mb-4 drop-shadow-md">
              Made for Little Ones
            </h1>
            <p className="text-xl md:text-2xl mb-8 font-medium drop-shadow-sm">
              Made for every cuddle.
            </p>
            <button className="bg-[#8b9d77] hover:bg-[#788a66] text-white px-8 py-3.5 rounded-full font-bold text-lg transition shadow-lg">
              Explore Now
            </button>
          </div>
        </div>
      </section>

      {/* --- CATEGORY CARDS (Overlapping) --- */}
      <section className="relative z-20 max-w-7xl mx-auto px-8 -mt-20 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { title: "Toys", img: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=400&q=80", bg: "bg-white" },
            { title: "Fashion", img: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=400&q=80", bg: "bg-white" },
            { title: "Accessories", img: "https://images.unsplash.com/photo-1598539961915-040bb3be3f69?auto=format&fit=crop&w=400&q=80", bg: "bg-white" },
            { title: "Furniture", img: "https://images.unsplash.com/photo-1595935736128-db1f0a261263?auto=format&fit=crop&w=400&q=80", bg: "bg-white" },
          ].map((cat, idx) => (
            <div key={idx} className={`${cat.bg} rounded-3xl p-6 shadow-sm hover:shadow-md transition cursor-pointer flex flex-col items-center group`}>
              <h3 className="font-fredoka font-semibold text-xl mb-4 text-[#4a423e]">{cat.title}</h3>
              <div className="w-full h-40 rounded-2xl overflow-hidden">
                <img src={cat.img} alt={cat.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- FEATURES BAR --- */}
      <section className="border-y border-[#e8dfd1] py-8 mb-20 bg-white">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-[#e8dfd1]">
          {[
            { icon: <Truck />, title: "Free Shipping", desc: "Orders over $110" },
            { icon: <Shield />, title: "Money Guarantee", desc: "Within 30 days for an exchange." },
            { icon: <Clock />, title: "Online Support", desc: "24 hours a day, 7 days a week" },
            { icon: <CreditCard />, title: "Flexible Payment", desc: "Pay with Multiple Credit Cards" },
          ].map((feat, idx) => (
            <div key={idx} className="flex items-center space-x-4 pl-0 md:pl-8 first:pl-0 pt-4 md:pt-0 first:pt-0">
              <div className="text-[#6a5b82]">{feat.icon}</div>
              <div>
                <h4 className="font-fredoka font-semibold text-lg">{feat.title}</h4>
                <p className="text-sm text-gray-500">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- PLAYFUL PICKS SECTION --- */}
      <section className="max-w-7xl mx-auto px-8 mb-24 text-center">
        <h2 className="text-4xl md:text-5xl font-fredoka font-bold mb-10 text-[#4a423e]">Playful Picks for Little Explorers</h2>
        
        {/* Tabs */}
        <div className="flex justify-center space-x-4 mb-12">
          {[
            { id: 'FASHION', count: 5 },
            { id: 'FURNITURE', count: 5 },
            { id: 'TOYS', count: 4 },
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2 rounded-full font-bold text-sm flex items-center space-x-2 transition ${
                activeTab === tab.id ? 'bg-[#6a5b82] text-white' : 'bg-white text-[#8c827a] hover:bg-[#f0ece6]'
              }`}
            >
              <span>{tab.id}</span>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${activeTab === tab.id ? 'bg-white text-[#6a5b82]' : 'bg-[#e8dfd1] text-[#8c827a]'}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map(product => (
            <div key={product.id} className="group text-left">
              <div className="relative bg-white rounded-3xl overflow-hidden mb-4 h-[300px]">
                <img src={product.img} alt={product.name} className="w-full h-full object-cover transition duration-700 group-hover:scale-105" />
                {/* Hover Actions */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-[#6a5b82] hover:text-white transition"><Eye /></button>
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-[#6a5b82] hover:text-white transition"><MenuIcon /></button>
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-[#6a5b82] hover:text-white transition"><Plus /></button>
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-1 line-clamp-1">{product.name}</h3>
              <p className="text-[#8c827a] font-bold">{product.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- SCROLLING MARQUEE --- */}
      <section className="bg-[#bda697] text-white py-6 overflow-hidden relative">
        <div className="animate-marquee whitespace-nowrap flex items-center text-3xl font-fredoka font-bold">
          <span className="mx-8">Designs That Inspire Imagination</span>
          <span className="mx-8">☁️</span>
          <span className="mx-8">Crafting Timeless Furniture for Kids</span>
          <span className="mx-8">🌈</span>
          <span className="mx-8">Sustainable & Safe</span>
          <span className="mx-8">☁️</span>
          {/* Duplicate for seamless loop */}
          <span className="mx-8">Designs That Inspire Imagination</span>
          <span className="mx-8">☁️</span>
          <span className="mx-8">Crafting Timeless Furniture for Kids</span>
          <span className="mx-8">🌈</span>
          <span className="mx-8">Sustainable & Safe</span>
          <span className="mx-8">☁️</span>
        </div>
      </section>

      {/* --- BRAND NEW COLLECTION (SPLIT) --- */}
      <section className="py-24 max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/2">
           {/* Collage approximation */}
           <div className="relative h-[500px] w-full bg-[#e8dfd1] rounded-3xl overflow-hidden p-4 grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1558244402-286dd748c593?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover rounded-2xl" alt="Toys" />
              <div className="grid grid-rows-2 gap-4">
                 <img src="https://images.unsplash.com/photo-1595935736128-db1f0a261263?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover rounded-2xl" alt="Furniture" />
                 <img src="https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover rounded-2xl" alt="Deco" />
              </div>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 py-8 rotate-90 text-xs font-bold tracking-[0.3em] text-gray-400">
                NEW COLLECTION
              </div>
           </div>
        </div>
        <div className="w-full md:w-1/2">
          <p className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-4">Brand New</p>
          <h2 className="text-5xl font-fredoka font-bold text-[#4a423e] mb-6 leading-tight">
            Create a Playful and Stylish Space
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            We're thrilled to introduce our latest collection designed with your little ones in mind. From charming toys that spark creativity to stylish and functional furniture, each piece in this collection is carefully crafted to bring joy, comfort, and style to your child's space.
          </p>
          <button className="bg-[#6a5b82] hover:bg-[#584b6c] text-white px-8 py-3.5 rounded-full font-bold text-lg transition shadow-lg">
            Explore Now
          </button>
        </div>
      </section>

      {/* --- CATEGORY COLOR BLOCKS --- */}
      <WavyDivider bgColor="#fcf9f2" />
      <section className="grid grid-cols-1 md:grid-cols-4 min-h-[400px]">
        {[
          { bg: "bg-[#6c5b81]", title: "Stylish Kids Furniture", subtitle: "Functional designs", img: "https://images.unsplash.com/photo-1595935736128-db1f0a261263?auto=format&fit=crop&w=300&q=80" },
          { bg: "bg-[#e2d5c3]", title: "Cozy Comfort for Your Little One", subtitle: "Stylish Seating", img: "https://images.unsplash.com/photo-1558244402-286dd748c593?auto=format&fit=crop&w=300&q=80", textDark: true },
          { bg: "bg-[#abc0a6]", title: "Playful Kids Fashion", subtitle: "Comfortable outfit", img: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=300&q=80", textDark: true },
          { bg: "bg-[#a68c7c]", title: "Adorable Baby Outfits", subtitle: "Comfortable and Cute", img: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=300&q=80" }
        ].map((block, idx) => (
          <div key={idx} className={`${block.bg} flex flex-col items-center justify-center p-12 text-center group`}>
            <div className="w-48 h-48 rounded-full overflow-hidden mb-8 border-4 border-white/20">
              <img src={block.img} alt={block.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
            </div>
            <p className={`text-sm mb-2 ${block.textDark ? 'text-[#4a423e]' : 'text-white/80'}`}>{block.title}</p>
            <h3 className={`font-fredoka font-bold text-2xl ${block.textDark ? 'text-[#4a423e]' : 'text-white'}`}>{block.subtitle}</h3>
          </div>
        ))}
      </section>

      {/* --- LOWEST PRICE DEAL --- */}
      <section className="py-24 bg-[#fcf9f2]">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center gap-12">
          {/* Interactive Room Image */}
          <div className="w-full md:w-[70%] relative rounded-3xl overflow-hidden shadow-xl">
            <img src="https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=80" alt="Kids Room" className="w-full h-auto object-cover" />
            {/* Hotspots */}
            <div className="absolute top-[60%] left-[30%] w-6 h-6 bg-white rounded-full hotspot-pulse cursor-pointer flex items-center justify-center"><div className="w-2 h-2 bg-gray-800 rounded-full"></div></div>
            <div className="absolute top-[75%] left-[55%] w-6 h-6 bg-white rounded-full hotspot-pulse cursor-pointer flex items-center justify-center"><div className="w-2 h-2 bg-gray-800 rounded-full"></div></div>
            <div className="absolute top-[85%] left-[80%] w-6 h-6 bg-white rounded-full hotspot-pulse cursor-pointer flex items-center justify-center"><div className="w-2 h-2 bg-gray-800 rounded-full"></div></div>
          </div>
          {/* Promo Text */}
          <div className="w-full md:w-[30%] text-center">
            <p className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-2">LIMITED TIME</p>
            <h2 className="text-4xl font-fredoka font-bold text-[#4a423e] mb-8">Lowest Price Deal</h2>
            <div className="bg-white p-6 rounded-3xl shadow-sm inline-block w-full max-w-sm">
              <img src="https://images.unsplash.com/photo-1595935736128-db1f0a261263?auto=format&fit=crop&w=300&q=80" alt="Table" className="w-full h-48 object-cover rounded-2xl mb-4" />
              <h3 className="font-bold text-lg mb-2">Minimalist Kids Table</h3>
              <p className="text-[#6a5b82] font-bold text-xl mb-1">€139,00 <span className="text-gray-400 line-through text-base font-normal ml-2">€149,00</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* --- GRID OF BANNERS --- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          {/* Row 1 */}
          <div className="relative rounded-3xl overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1595935736128-db1f0a261263?auto=format&fit=crop&w=600&q=80" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" alt="Furniture" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-xs uppercase tracking-widest font-bold mb-1">Elegant Pieces For Every Room</p>
              <h3 className="text-2xl font-fredoka font-bold">Stylish Furniture</h3>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1598539961915-040bb3be3f69?auto=format&fit=crop&w=600&q=80" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" alt="Accessories" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition"></div>
            <div className="absolute top-6 left-0 right-0 text-center text-white">
              <p className="text-xs uppercase tracking-widest font-bold mb-1">Soft And Cute Touches</p>
              <h3 className="text-2xl font-fredoka font-bold">Cozy Accessories</h3>
              <p className="text-sm mt-1">Plush toys and decor to add warmth.</p>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden group md:row-span-2">
            <img src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=600&h=800&q=80" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" alt="Fashion" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition"></div>
            <div className="absolute top-6 left-0 right-0 text-center text-white">
              <p className="text-xs uppercase tracking-widest font-bold mb-1">Comfort And Style</p>
              <h3 className="text-3xl font-fredoka font-bold">Baby Fashion</h3>
              <p className="text-sm mt-1">Soft, comfy outfits for little ones.</p>
            </div>
          </div>
          
          {/* Row 2 */}
          <div className="relative rounded-3xl overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=600&q=80" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" alt="Wardrobe" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-xs uppercase tracking-widest font-bold mb-1">Soft And Gentle Clothing</p>
              <h3 className="text-2xl font-fredoka font-bold">Baby's First Wardrobe</h3>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&q=80" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" alt="Playtime" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-xs uppercase tracking-widest font-bold mb-1">Fun Pieces To Spark Creativity</p>
              <h3 className="text-2xl font-fredoka font-bold">Playtime Essentials</h3>
              <p className="text-sm mt-1">Perfect items for learning and play.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section className="max-w-7xl mx-auto px-8 mb-24">
        <h2 className="text-4xl font-fredoka font-bold text-[#4a423e] mb-12">Testimonials</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm text-center relative flex flex-col items-center">
              <div className="flex justify-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} />)}
              </div>
              <p className="italic text-gray-600 mb-8 flex-grow">"{test.text}"</p>
              <div className="flex flex-col items-center">
                 <h4 className="font-bold text-[#4a423e] mb-2">{test.name}</h4>
                 <img src={test.img} alt={test.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm absolute -bottom-6" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- FEATURED PRODUCT / COUNTDOWN --- */}
      <div className="mt-20"><WavyDividerBottom bgColor="#fcf9f2" /></div>
      <section className="bg-white py-16 mb-24">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row gap-16 items-center">
          {/* Image & Thumbnails */}
          <div className="w-full md:w-1/2 flex gap-4">
             <div className="flex flex-col gap-4">
                <img src="https://images.unsplash.com/photo-1595935736128-db1f0a261263?auto=format&fit=crop&w=150&q=80" className="w-20 h-20 rounded-xl object-cover cursor-pointer border-2 border-[#6a5b82]" alt="thumb" />
                <img src="https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=150&q=80" className="w-20 h-20 rounded-xl object-cover cursor-pointer opacity-60 hover:opacity-100 transition" alt="thumb" />
             </div>
             <div className="flex-grow bg-[#f7f5f0] rounded-3xl overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1595935736128-db1f0a261263?auto=format&fit=crop&w=800&q=80" className="w-full h-[500px] object-cover" alt="Cozy Crocheted Kids Stool" />
                <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md"><Plus /></button>
             </div>
          </div>

          {/* Product Details & Countdown */}
          <div className="w-full md:w-1/2">
            {/* Countdown */}
            <div className="flex gap-4 mb-8">
              {[
                { label: 'DAYS', val: timeLeft.days },
                { label: 'HOURS', val: timeLeft.hours },
                { label: 'MINUTES', val: timeLeft.minutes },
                { label: 'SECONDS', val: timeLeft.seconds }
              ].map((time, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="bg-[#6a5b82] text-white text-3xl font-bold rounded-xl w-16 h-16 flex items-center justify-center mb-1">
                    {time.val.toString().padStart(2, '0')}
                  </div>
                  <span className="text-[10px] font-bold text-gray-500">{time.label}</span>
                </div>
              ))}
            </div>

            <h2 className="text-4xl font-fredoka font-bold text-[#4a423e] mb-4">Cozy Crocheted Kids Stool</h2>
            <div className="flex items-end gap-3 mb-6">
               <span className="text-2xl font-bold text-[#4a423e]">€89,00 EUR</span>
               <span className="text-lg text-gray-400 line-through mb-0.5">€99,00 EUR</span>
            </div>
            <p className="text-gray-600 mb-8 leading-relaxed">
              This charming crocheted stool combines comfort and style, featuring a soft, cozy seat with natural wooden legs. Perfectly sized for little ones, it offers a fun and functional addition to any playroom or nursery. The neutral color and simple design make it versatile enough to complement any room decor. A great piece for seating or as an accent to your kids' furniture collection.
            </p>

            {/* Goes Well With */}
            <div className="mb-8">
              <h4 className="font-bold mb-4">Goes well with</h4>
              <div className="flex gap-4">
                <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl">
                   <img src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=100&q=80" className="w-12 h-12 rounded-lg object-cover" alt="Chair" />
                   <div>
                     <p className="text-sm font-bold text-[#4a423e]">Adorable Elephant Kids Chair</p>
                     <p className="text-xs text-gray-500">€149,00 EUR</p>
                   </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 items-center">
               <div className="flex items-center border border-gray-300 rounded-full px-4 py-2">
                 <button className="text-gray-500 hover:text-black">-</button>
                 <span className="mx-4 font-bold">1</span>
                 <button className="text-gray-500 hover:text-black">+</button>
               </div>
               <button className="flex-grow bg-white border border-[#4a423e] text-[#4a423e] hover:bg-gray-50 px-6 py-3 rounded-full font-bold transition">
                 Add to cart
               </button>
               <button className="flex-grow bg-[#4a423e] hover:bg-[#332d2a] text-white px-6 py-3 rounded-full font-bold transition">
                 Buy it now
               </button>
            </div>
            <button className="mt-6 text-sm font-bold border-b border-[#4a423e] pb-0.5 hover:text-[#6a5b82] hover:border-[#6a5b82] transition">
              View full details {'>'}
            </button>
          </div>
        </div>
      </section>

      {/* --- UNVEILING OUR BEST / FEATURED BLOG --- */}
      <section className="max-w-7xl mx-auto px-8 mb-24">
        <h2 className="text-4xl font-fredoka font-bold text-center text-[#4a423e] mb-12">Unveiling Our Best</h2>
        
        {/* Simple image row mimicking the video's section above blog */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          <img src="https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=400&q=80" className="w-full h-48 object-cover rounded-2xl" alt="Decor" />
          <img src="https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=400&q=80" className="w-full h-48 object-cover rounded-2xl" alt="Sweater" />
          <img src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=400&q=80" className="w-full h-48 object-cover rounded-2xl" alt="Toys" />
          <img src="https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=400&q=80" className="w-full h-48 object-cover rounded-2xl" alt="Knit" />
        </div>

        <div className="flex justify-between items-end mb-8">
          <h2 className="text-4xl font-fredoka font-bold text-[#4a423e]">Featured Blog</h2>
          <a href="#" className="text-sm font-bold border-b border-[#4a423e] pb-0.5 hover:text-[#6a5b82] transition">View all</a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { date: "MARCH 8, 2025", author: "ANA SEGOTA", title: "Must-Have Accessories to Complete Your Child's Room", img: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=600&q=80" },
            { date: "MARCH 8, 2025", author: "ANA SEGOTA", title: "Eco-Friendly Toys and Furniture for a Sustainable Kids' Room", img: "https://images.unsplash.com/photo-1558244402-286dd748c593?auto=format&fit=crop&w=600&q=80" },
            { date: "MARCH 8, 2025", author: "ANA SEGOTA", title: "Creative Ways to Organize Toys in Your Child's Room", img: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&q=80" }
          ].map((blog, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="relative h-64 rounded-3xl overflow-hidden mb-4">
                 <img src={blog.img} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" alt={blog.title} />
                 {/* The overlay block at the bottom of image */}
                 <div className="absolute bottom-0 left-0 right-0 bg-[#a68c7c]/90 text-white p-4 backdrop-blur-sm">
                   <div className="flex gap-4 text-[10px] font-bold uppercase tracking-wider mb-2">
                     <span className="flex items-center gap-1"><Clock /> {blog.date}</span>
                     <span>{blog.author}</span>
                   </div>
                   <h3 className="font-bold text-lg leading-tight">{blog.title}</h3>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- EXCLUSIVE DEALS AWAIT (SAVE BIG) --- */}
      <section className="max-w-7xl mx-auto px-8 mb-24">
        <h2 className="text-4xl font-fredoka font-bold text-[#4a423e] mb-12">Exclusive Deals Await</h2>
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left Promo Card */}
          <div className="w-full md:w-1/4 bg-[#e2d5c3] rounded-3xl p-8 flex flex-col justify-center relative overflow-hidden">
             <div className="relative z-10">
               <p className="text-xs uppercase font-bold tracking-widest mb-2">SALE</p>
               <h3 className="text-4xl font-fredoka font-bold mb-4">Save Big</h3>
               <p className="text-sm mb-6">Amazing deals on your favorite items wait for you!</p>
               <button className="bg-[#6a5b82] text-white px-6 py-2.5 rounded-full font-bold text-sm w-fit hover:bg-[#584b6c] transition">Explore Now</button>
             </div>
          </div>
          
          {/* Product Cards */}
          <div className="w-full md:w-3/4 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { title: "Elegant Baby Girl Knit Set with Bow", price: "€89,00 EUR", oldPrice: "€112,00 EUR", img: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=400&q=80", tag: "-10%" },
              { title: "Pink Knit Baby Cardigan", price: "€59,00 EUR", oldPrice: "€69,00 EUR", img: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=400&q=80", tag: "-14%" },
              { title: "Cozy Baby Accessories for Sweet Moments", price: "€79,00 EUR", oldPrice: "€95,00 EUR", img: "https://images.unsplash.com/photo-1598539961915-040bb3be3f69?auto=format&fit=crop&w=400&q=80" },
            ].map((prod, idx) => (
              <div key={idx} className="group text-center">
                 <div className="relative bg-white rounded-3xl overflow-hidden mb-4 h-64">
                    {prod.tag && <span className="absolute top-4 right-4 bg-[#6a5b82] text-white text-[10px] font-bold px-2 py-1 rounded z-10">{prod.tag}</span>}
                    <img src={prod.img} alt={prod.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    {/* Hover actions mimic */}
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-white rounded-full flex overflow-hidden shadow-md">
                        <button className="px-4 py-2 hover:bg-gray-100"><Eye /></button>
                        <div className="w-px bg-gray-200"></div>
                        <button className="px-4 py-2 hover:bg-gray-100"><Plus /></button>
                      </div>
                    </div>
                 </div>
                 <h4 className="font-semibold text-sm mb-1">{prod.title}</h4>
                 <div className="flex justify-center items-center gap-2">
                   <span className="font-bold text-[#4a423e]">{prod.price}</span>
                   {prod.oldPrice && <span className="text-gray-400 line-through text-xs">{prod.oldPrice}</span>}
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-[#f0ece6] pt-16 pb-8 text-[#4a423e]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            {/* Newsletter */}
            <div className="md:col-span-2">
              <h3 className="text-2xl font-fredoka font-bold mb-4">Sign up to receive 20% off your first order.</h3>
              <p className="text-sm text-gray-600 mb-6 max-w-md">
                Don't miss out — sign up now and make sure your little one has everything they need to look and feel their best!
              </p>
              <div className="flex max-w-md border-b border-[#4a423e] pb-2">
                <input type="email" placeholder="Email" className="bg-transparent flex-grow outline-none placeholder-gray-500" />
                <button className="font-bold hover:text-[#6a5b82] transition">{'>'}</button>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-bold text-lg mb-4">Our Shop</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#ff6b6b]"></span> See Our Stores</li>
                <li><a href="mailto:info@refuel.com" className="hover:text-[#6a5b82] transition">info@refuel.com</a></li>
                <li className="pt-2"><a href="#" className="hover:text-[#6a5b82] transition">Privacy policy</a></li>
                <li><a href="#" className="hover:text-[#6a5b82] transition">Refund policy</a></li>
                <li><a href="#" className="hover:text-[#6a5b82] transition">Terms & Condition</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Quick links</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-[#6a5b82] transition">About</a></li>
                <li><a href="#" className="hover:text-[#6a5b82] transition">FAQ</a></li>
                <li><a href="#" className="hover:text-[#6a5b82] transition">Events</a></li>
                <li><a href="#" className="hover:text-[#6a5b82] transition">Journal</a></li>
                <li><a href="#" className="hover:text-[#6a5b82] transition">Search</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center border-t border-[#e0d8cc] pt-8">
            <p className="text-xs text-gray-500 mb-4 md:mb-0">
              © 2026, Demo - Powered by Shopify
            </p>
            <div className="flex items-center gap-4 opacity-70">
              {/* Payment Mock Icons */}
              <div className="w-8 h-5 bg-blue-800 rounded text-white flex items-center justify-center text-[8px] font-bold">VISA</div>
              <div className="w-8 h-5 bg-orange-500 rounded text-white flex items-center justify-center text-[8px] font-bold">MC</div>
              <div className="w-8 h-5 bg-blue-500 rounded text-white flex items-center justify-center text-[8px] font-bold">AMEX</div>
              <div className="w-8 h-5 bg-black rounded text-white flex items-center justify-center text-[8px] font-bold">Pay</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}