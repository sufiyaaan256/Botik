import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Zap,
  MessageSquare,
  Shirt,
  Package,
  AlertTriangle,
  MessageSquareOff,
  MessagesSquare
} from 'lucide-react';
import SupportModal from '../components/SupportModal';

const LandingPage = () => {
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [isDarkHeader, setIsDarkHeader] = useState(false);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.08,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    // Scroll listener to detect dark section overlay
    const handleScroll = () => {
      const featuresSection = document.getElementById('features');
      if (featuresSection) {
        const rect = featuresSection.getBoundingClientRect();
        // If header intersection height (80px) is inside the dark features block
        if (rect.top <= 80 && rect.bottom >= 80) {
          setIsDarkHeader(true);
        } else {
          setIsDarkHeader(false);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#f0fcfd] relative font-sans select-none">
      {/* Background glow wrappers safely contained to avoid stretching page overflow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#0cb4ce]/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#00e5ff]/5 blur-[120px] rounded-full"></div>
      </div>

      {/* Navigation Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b transition-all duration-300 ${
        isDarkHeader 
          ? 'bg-[#0f172a]/60 border-slate-800 shadow-[0_2px_20px_rgba(0,0,0,0.15)]' 
          : 'bg-[#f0fcfd]/40 border-white/30 shadow-[0_2px_20px_rgba(0,180,216,0.02)]'
      }`}>
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-1.5 -ml-2 active:scale-95 transition-transform">
            <img
              src="/ChatGPT Image May 17, 2026, 12_49_54 PM.png"
              alt="botik icon"
              className="w-12 h-12 md:w-14 md:h-14 object-contain shrink-0 drop-shadow-sm"
            />
            <span className={`text-3xl font-extrabold tracking-wide font-heading pt-[1px] transition-colors duration-300 ${
              isDarkHeader ? 'text-[#00e5ff]' : 'text-[#00b4d8]'
            }`}>Botik</span>
          </a>

          {/* Navigation Links in Center */}
          <nav className={`hidden md:flex items-center gap-8 text-[13px] font-bold transition-colors duration-300 ${
            isDarkHeader ? 'text-slate-300' : 'text-slate-500'
          }`}>
            <a href="#why-botik" className={`transition-colors duration-300 ${isDarkHeader ? 'hover:text-[#00e5ff]' : 'hover:text-[#00b4d8]'}`}>
              Why Botik?
            </a>
            <a href="#how-it-works" className={`transition-colors duration-300 ${isDarkHeader ? 'hover:text-[#00e5ff]' : 'hover:text-[#00b4d8]'}`}>
              How it works
            </a>
            <a href="#features" className={`transition-colors duration-300 ${isDarkHeader ? 'hover:text-[#00e5ff]' : 'hover:text-[#00b4d8]'}`}>
              Features
            </a>
            <button
              onClick={() => setIsSupportOpen(true)}
              className={`transition-colors duration-300 cursor-pointer font-bold text-[13px] outline-none ${isDarkHeader ? 'hover:text-[#00e5ff]' : 'hover:text-[#00b4d8]'}`}
            >
              Support
            </button>
          </nav>

          <Link
            to="/login"
            className={`px-6 py-2.5 rounded-xl text-sm font-semibold shadow-sm active:scale-95 transition-all duration-300 ${
              isDarkHeader 
                ? 'text-white bg-white/10 border border-white/20 hover:bg-white hover:text-[#0f172a]' 
                : 'text-slate-700 bg-white/70 backdrop-blur-sm border border-white/40 hover:border-slate-200 hover:bg-white'
            }`}
          >
            Login
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-28 md:pt-36 pb-16 md:pb-24 grid lg:grid-cols-12 gap-12 items-center text-left relative z-10 overflow-hidden">
        {/* Editorial Structure & Textures */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none -z-10">
          {/* Subtle brand dot matrix texture */}
          <div className="absolute inset-0 bg-[radial-gradient(#b0eaf0_1.1px,transparent_1.1px)] [background-size:28px_28px] opacity-45"></div>

          {/* Premium vertical editorial hairline guide rules */}
          <div className="absolute top-0 bottom-0 left-[5%] w-[1px] bg-[#00b4d8]/5 hidden lg:block pointer-events-none"></div>
          <div className="absolute top-0 bottom-0 left-[62%] w-[1px] bg-[#00b4d8]/5 hidden lg:block pointer-events-none"></div>

          {/* Glowing ambient background blobs */}
          <div className="absolute top-[10%] left-[5%] w-72 h-72 bg-[#00b4d8]/6 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-[10%] right-[5%] w-80 h-80 bg-[#00e5ff]/6 rounded-full blur-[120px] pointer-events-none"></div>
        </div>

        <div className="lg:col-span-7 flex flex-col items-start text-left relative z-10 reveal">
          {/* Floating availability pill badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d0f3f7] border border-[#a7e8f0] text-[#008ba3] text-xs font-semibold mb-6 shadow-sm reveal reveal-delay-1">
            <svg className="w-4 h-4 fill-current animate-bounce" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.966L2 22l5.222-1.37a9.953 9.953 0 0 0 4.79 1.222h.004c5.505 0 9.989-4.478 9.99-9.984 0-2.669-1.037-5.176-2.922-7.062A9.92 9.92 0 0 0 12.012 2zm5.727 14.126c-.25.707-1.467 1.3-2.018 1.386-.48.074-.98.113-2.906-.684-2.463-1.02-4.04-3.528-4.163-3.693-.123-.165-1.002-1.334-1.002-2.544 0-1.21.631-1.807.856-2.054.225-.246.494-.308.658-.308.165 0 .33.003.473.01.15.007.35-.056.548.423.2.492.684 1.667.744 1.787.06.12.1.26.02.42-.08.16-.12.26-.24.4-.12.14-.25.31-.36.42-.12.12-.24.25-.1.5.14.24.62.99 1.327 1.62.91.81 1.674 1.06 1.91 1.18.237.12.373.1.513-.06.14-.16.6-.702.76-.94.16-.24.32-.2.54-.12.227.08 1.442.68 1.69.8.247.12.412.18.473.284.06.104.06.604-.19 1.312z" />
            </svg>
            <span>Active WhatsApp Assistant for Boutiques in Kerala</span>
          </div>

          <h1 className="text-3xl md:text-[54px] font-extrabold text-[#0f2942] tracking-tight leading-[1.1] mb-6 max-w-4xl font-heading reveal reveal-delay-2">
            Stop losing sales to <br className="hidden md:inline" />
            <span className="text-[#00b4d8] font-black relative">unanswered DMs</span>
          </h1>

          <p className="text-base md:text-[17px] text-[#5c7287] font-medium leading-relaxed mb-10 max-w-xl reveal reveal-delay-3">
            Botik instantly replies to your customers on WhatsApp — telling them what's in stock, reserving sizes, and collecting order details while you manage your shop or relax.
          </p>

          <div className="flex flex-wrap gap-4 mb-8 reveal reveal-delay-4">
            <Link
              to="/login"
              className="inline-flex px-8 py-4 rounded-xl bg-[#00b4d8] text-white font-bold text-[15px] hover:bg-[#0096b0] active:scale-[0.98] transition-all shadow-lg shadow-[#00b4d8]/10 gap-2 items-center animate-pulse-subtle"
            >
              <span>Get started free</span>
              <ArrowRight size={16} />
            </Link>
            <button
              onClick={() => {
                document.getElementById('how-it-works').scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-4 rounded-xl bg-white/80 backdrop-blur-md border border-white/60 text-slate-700 font-bold text-[15px] hover:bg-white hover:border-slate-300 transition-all active:scale-[0.98] shadow-sm flex items-center gap-1.5"
            >
              <span>See how it works</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-bold text-slate-400/80 reveal reveal-delay-4">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>Set up in 5 minutes</span>
            </div>
          </div>
        </div>

        {/* Right Column: Stunning Interactive Premium Sleek iPhone Mockup */}
        <div className="hidden lg:flex lg:col-span-5 relative justify-center select-none reveal reveal-delay-3">
          {/* Decorative background glow behind phone */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#00b4d8]/15 to-[#00e5ff]/5 blur-[60px] rounded-full scale-75 -z-10 animate-pulse-slow"></div>

          {/* Premium Ultra-Sleek iPhone Bezel Frame Container */}
          <div className="w-full max-w-[290px] bg-slate-950 border-[5px] border-slate-900 rounded-[44px] shadow-[0_24px_70px_rgba(0,180,216,0.12)] p-1.5 relative hover:scale-[1.02] transition-transform duration-500 ring-1 ring-white/10">

            {/* Dynamic Island */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-22 h-4 bg-black rounded-full z-30 flex items-center justify-between px-2.5 shadow-inner">
              <div className="w-1.5 h-1.5 bg-slate-950 rounded-full ring-[0.5px] ring-slate-800"></div>
              <div className="w-0.5 h-0.5 bg-[#001] rounded-full"></div>
            </div>

            {/* Inner iOS screen with perfect aspect ratio */}
            <div className="w-full bg-[#ecf9fb] rounded-[38px] overflow-hidden border border-slate-900/10 relative flex flex-col h-[500px] shadow-inner">

              {/* iOS Status Bar */}
              <div className="absolute top-0 inset-x-0 h-8 px-6 flex items-center justify-between text-slate-800 z-30 pointer-events-none">
                <span className="text-[9px] font-extrabold tracking-tight pt-1">9:41</span>

                {/* Status Icons */}
                <div className="flex items-center gap-1 pt-1">
                  {/* Signal bars */}
                  <div className="flex items-end gap-[1px] h-1.5">
                    <span className="w-[1.5px] h-[2px] bg-slate-800 rounded-3xs"></span>
                    <span className="w-[1.5px] h-[3.5px] bg-slate-800 rounded-3xs"></span>
                    <span className="w-[1.5px] h-[5px] bg-slate-800 rounded-3xs"></span>
                    <span className="w-[1.5px] h-[6px] bg-slate-800 rounded-3xs"></span>
                  </div>
                  {/* Wi-Fi character */}
                  <span className="text-[9px] font-bold leading-none"></span>
                  {/* Battery pill */}
                  <div className="w-4 h-2 border-[0.75px] border-slate-800 rounded-[3px] p-[0.75px] flex items-center">
                    <div className="w-2.5 h-full bg-slate-800 rounded-[1px]"></div>
                  </div>
                </div>
              </div>

              {/* Aqua iMessage Header */}
              <div className="bg-gradient-to-r from-[#00b4d8] to-[#008ba3] text-white px-4 pt-7.5 pb-2.5 flex items-center gap-2.5 shadow-md shrink-0 z-20">
                <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs border border-white/10 text-white shadow-inner animate-pulse-subtle font-sans">
                  B
                </div>
                <div>
                  <div className="text-[12px] font-extrabold font-heading tracking-wide">+91 90000 00000</div>
                  <div className="text-[8px] text-[#e0f7fa] flex items-center gap-0.5 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Botik Assistant Active</span>
                  </div>
                </div>
              </div>

              {/* Chat area */}
              <div className="flex-1 p-3 pt-3.5 space-y-3 overflow-y-auto text-[10.5px] font-semibold leading-relaxed relative">

                {/* Background watermarked subtle logo */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
                  <img
                    src="/ChatGPT Image May 17, 2026, 12_49_54 PM.png"
                    alt="watermark"
                    className="w-36 h-36 object-contain"
                  />
                </div>

                {/* Customer Message 1 */}
                <div className="flex flex-col items-start max-w-[85%] relative z-10">
                  <div className="bg-white text-slate-800 rounded-2xl rounded-tl-none p-2.5 shadow-[0_4px_12px_rgba(0,0,0,0.03)] border border-slate-100">
                    Hi there! I am Sreedevi. I would like to order a crimson red organza saree in medium size. Is that available?
                  </div>
                  <span className="text-[8.5px] text-slate-400/80 mt-0.5 ml-1 font-medium">10:42 AM</span>
                </div>

                {/* Bot Message 1 */}
                <div className="flex flex-col items-end max-w-[85%] ml-auto animate-fade-in relative z-10">
                  <div className="bg-gradient-to-br from-[#00b4d8] to-[#0096b0] text-white rounded-2xl rounded-tr-none p-2.5 shadow-[0_4px_12px_rgba(0,180,216,0.15)]">
                    Hi Sreedevi! Yes, the saree is available in Medium. Only 2 pieces left!
                    <div className="mt-1.5 pt-1 border-t border-white/20 text-[#e0f7fa] font-extrabold text-[9px]">
                      Price: ₹1,599 • Free shipping inside Kerala
                    </div>
                  </div>
                  <span className="text-[8.5px] text-[#008ba3] font-bold mt-0.5 mr-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Botik Active</span>
                    <span>• 10:42 AM</span>
                  </span>
                </div>

                {/* Customer Message 2 */}
                <div className="flex flex-col items-start max-w-[85%] relative z-10">
                  <div className="bg-white text-slate-800 rounded-2xl rounded-tl-none p-2.5 shadow-[0_4px_12px_rgba(0,0,0,0.03)] border border-slate-100">
                    Nice! The reply was so fast. Book 1 for me please. Address is: Sreedevi, Kochi, 682016.
                  </div>
                  <span className="text-[8.5px] text-slate-400/80 mt-0.5 ml-1 font-medium">10:43 AM</span>
                </div>

                {/* Bot Message 2 */}
                <div className="flex flex-col items-end max-w-[85%] ml-auto relative z-10">
                  <div className="bg-gradient-to-br from-[#00b4d8] to-[#0096b0] text-white rounded-2xl rounded-tr-none p-2.5 shadow-[0_4px_12px_rgba(0,180,216,0.15)]">
                    Done! Order details collected, Sreedevi.
                    <br />
                    M-size crimson red organza saree is locked for you. Our team will contact you shortly to share payment details and confirm the order!
                  </div>
                  <span className="text-[8.5px] text-[#008ba3] font-bold mt-0.5 mr-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Botik Active</span>
                    <span>• 10:43 AM</span>
                  </span>
                </div>

              </div>

              {/* iOS Home Indicator Bar at screen bottom */}
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-24 h-[3px] bg-slate-800/20 rounded-full z-30 pointer-events-none"></div>

            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="why-botik" className="bg-[#f8fafc] py-16 md:py-24 border-y border-slate-100 relative z-10 overflow-hidden">
        {/* Boutique Cool Ice-Blue Dotted Pattern Grid Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#c2ecf0_1.2px,transparent_1.2px)] [background-size:24px_24px] opacity-40"></div>
        
        {/* Soft elegant cool ambient glowing blobs */}
        <div className="absolute -top-24 -left-20 w-96 h-96 bg-[#00b4d8]/4 rounded-full blur-[90px] pointer-events-none"></div>
        <div className="absolute -bottom-24 -right-20 w-96 h-96 bg-[#00e5ff]/4 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10 reveal">
          <span className="text-[11px] font-bold tracking-wider text-[#008ba3] uppercase bg-[#e0f7fa] px-3 py-1 rounded-full border border-[#a7e8f0]/40">THE PROBLEM</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f2942] mt-4 mb-4 font-heading">
            Sound familiar?
          </h2>
          <p className="text-[#5c7287] font-medium max-w-2xl mx-auto mb-10 md:mb-16 text-sm md:text-[15px]">
            Every boutique owner running sales on Instagram faces the same issues day in and day out.
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto text-left">
            {/* Card 1 */}
            <div className="bg-white/50 backdrop-blur-xl border border-white/80 rounded-[28px] p-8 shadow-[0_8px_32px_0_rgba(0,180,216,0.02)] transition-all hover:bg-white hover:border-[#a7e8f0] hover:shadow-[0_20px_50px_rgba(0,180,216,0.08)] hover:-translate-y-1 duration-300 relative group overflow-hidden reveal reveal-delay-1">
              {/* Subtle top indicator bar */}
              <div className="absolute top-0 inset-x-0 h-1 bg-red-400 opacity-60"></div>
              
              {/* Micro-badge */}
              <span className="absolute top-4 right-6 text-[9px] font-bold tracking-wider text-red-500 bg-red-50 px-2 py-0.5 rounded-full border border-red-100/30">
                CUSTOMER PAIN
              </span>

              <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mb-6 shadow-sm border border-red-100/20 group-hover:scale-110 transition-transform duration-300">
                <Clock size={24} />
              </div>
              <h4 className="text-lg font-bold text-slate-800 mb-3">Hours of waiting</h4>
              <p className="text-xs md:text-sm text-[#5c7287] leading-relaxed font-medium">
                Customers DM asking if a dress is available and wait 5–6 hours for a reply. By then, they lose interest.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white/50 backdrop-blur-xl border border-white/80 rounded-[28px] p-8 shadow-[0_8px_32px_0_rgba(0,180,216,0.02)] transition-all hover:bg-white hover:border-[#a7e8f0] hover:shadow-[0_20px_50px_rgba(0,180,216,0.08)] hover:-translate-y-1 duration-300 relative group overflow-hidden reveal reveal-delay-2">
              {/* Subtle top indicator bar */}
              <div className="absolute top-0 inset-x-0 h-1 bg-indigo-400 opacity-60"></div>
              
              {/* Micro-badge */}
              <span className="absolute top-4 right-6 text-[9px] font-bold tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100/30">
                LOST REVENUE
              </span>

              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center mb-6 shadow-sm border border-indigo-100/20 group-hover:scale-110 transition-transform duration-300">
                <MessageSquareOff size={24} />
              </div>
              <h4 className="text-lg font-bold text-slate-800 mb-3">Missed orders</h4>
              <p className="text-xs md:text-sm text-[#5c7287] leading-relaxed font-medium">
                By the time you reply, the customer has moved on or bought from someone else.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white/50 backdrop-blur-xl border border-white/80 rounded-[28px] p-8 shadow-[0_8px_32px_0_rgba(0,180,216,0.02)] transition-all hover:bg-white hover:border-[#a7e8f0] hover:shadow-[0_20px_50px_rgba(0,180,216,0.08)] hover:-translate-y-1 duration-300 relative group overflow-hidden reveal reveal-delay-3">
              {/* Subtle top indicator bar */}
              <div className="absolute top-0 inset-x-0 h-1 bg-[#00b4d8] opacity-60"></div>
              
              {/* Micro-badge */}
              <span className="absolute top-4 right-6 text-[9px] font-bold tracking-wider text-[#008ba3] bg-[#d0f3f7] px-2 py-0.5 rounded-full border border-[#a7e8f0]/30">
                FESTIVE BURNOUT
              </span>

              <div className="w-12 h-12 rounded-2xl bg-[#e6f7fa] text-[#00b4d8] flex items-center justify-center mb-6 shadow-sm border border-cyan-100/20 group-hover:scale-110 transition-transform duration-300">
                <MessagesSquare size={24} />
              </div>
              <h4 className="text-lg font-bold text-slate-800 mb-3">DM overload</h4>
              <p className="text-xs md:text-sm text-[#5c7287] leading-relaxed font-medium">
                Managing hundreds of availability questions manually during festive seasons is exhausting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 md:py-24 relative z-10 bg-gradient-to-b from-[#eefafb] to-[#e1f5f7] border-b border-[#c8eff2] overflow-hidden">
        {/* Boutique Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#a7e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00b4d8]/5 rounded-full blur-[110px] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-6 relative z-10 reveal">
          <div className="text-center mb-10 md:mb-16">
            <span className="text-[11px] font-bold tracking-wider text-[#00b4d8] uppercase bg-[#d0f3f7] px-3 py-1 rounded-full border border-[#a7e8f0]/40">HOW IT WORKS</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f2942] mt-4 mb-4 font-heading">
              Three steps, zero hassle
            </h2>
            <p className="text-[#5c7287] font-medium text-sm md:text-[15px]">
              Set up once. Your bot handles the rest.
            </p>
          </div>

          <div className="relative flex flex-col md:flex-row items-stretch justify-between gap-6 max-w-4xl mx-auto">
            {/* Step 1 */}
            <div className="bg-white/50 backdrop-blur-xl border border-white/80 rounded-[28px] p-8 flex-1 flex flex-col items-center text-center relative z-10 transition-all hover:bg-white hover:border-[#a7e8f0] hover:shadow-[0_20px_50px_rgba(0,180,216,0.08)] hover:-translate-y-1 duration-300 group reveal reveal-delay-1">
              <div className="w-12 h-12 rounded-2xl bg-[#00b4d8] text-white flex items-center justify-center font-extrabold text-lg mb-6 shadow-md shadow-[#00b4d8]/10 border border-white/20 group-hover:scale-110 transition-transform duration-300">
                1
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Add your inventory</h3>
              <p className="text-xs md:text-sm text-[#5c7287] leading-relaxed font-medium max-w-[220px]">
                Upload your items with sizes, price, and stock. Takes under 5 minutes.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white/50 backdrop-blur-xl border border-white/80 rounded-[28px] p-8 flex-1 flex flex-col items-center text-center relative z-10 transition-all hover:bg-white hover:border-[#a7e8f0] hover:shadow-[0_20px_50px_rgba(0,180,216,0.08)] hover:-translate-y-1 duration-300 group reveal reveal-delay-2">
              <div className="w-12 h-12 rounded-2xl bg-[#00b4d8] text-white flex items-center justify-center font-extrabold text-lg mb-6 shadow-md shadow-[#00b4d8]/10 border border-white/20 group-hover:scale-110 transition-transform duration-300">
                2
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Share your link</h3>
              <p className="text-xs md:text-sm text-[#5c7287] leading-relaxed font-medium max-w-[220px]">
                Paste your unique Botik link in your Instagram bio or WhatsApp updates.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white/50 backdrop-blur-xl border border-white/80 rounded-[28px] p-8 flex-1 flex flex-col items-center text-center relative z-10 transition-all hover:bg-white hover:border-[#a7e8f0] hover:shadow-[0_20px_50px_rgba(0,180,216,0.08)] hover:-translate-y-1 duration-300 group reveal reveal-delay-3">
              <div className="w-12 h-12 rounded-2xl bg-[#00b4d8] text-white flex items-center justify-center font-extrabold text-lg mb-6 shadow-md shadow-[#00b4d8]/10 border border-white/20 group-hover:scale-110 transition-transform duration-300">
                3
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Bot replies instantly</h3>
              <p className="text-xs md:text-sm text-[#5c7287] leading-relaxed font-medium max-w-[220px]">
                Customers get instant replies, size availability, and order details collected — automatically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-[#0f172a] py-16 md:py-24 border-y border-slate-800 relative z-10 overflow-hidden">
        {/* Boutique Subtle Dark Pattern Grid Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1.2px,transparent_1.2px)] [background-size:24px_24px] opacity-70"></div>
        
        {/* Soft elegant radial glowing mesh blobs */}
        <div className="absolute -top-24 -right-20 w-96 h-96 bg-[#00b4d8]/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-20 w-96 h-96 bg-[#00e5ff]/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-6 relative z-10 reveal">
          <div className="text-center mb-10 md:mb-16">
            <span className="text-[11px] font-bold tracking-wider text-[#00e5ff] uppercase bg-[#00e5ff]/10 px-3 py-1 rounded-full border border-[#00e5ff]/20">FEATURES</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-4 mb-4 font-heading">
              Everything you need
            </h2>
            <p className="text-slate-400 font-medium text-sm md:text-[15px]">
              Built for boutique owners, not tech gurus.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Feature 1 */}
            <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-[28px] p-6 md:p-8 flex gap-6 items-start transition-all hover:bg-slate-900/80 hover:border-slate-700 hover:shadow-[0_20px_50px_rgba(0,180,216,0.12)] hover:-translate-y-1 duration-300 group reveal reveal-delay-1">
              <div className="w-12 h-12 rounded-2xl bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center shrink-0 border border-[#00b4d8]/20 shadow-sm group-hover:scale-110 transition-transform duration-300">
                <Zap size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-2">Instant replies, 24/7</h4>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-medium">
                  Your bot never sleeps. Customers get a reply in under 2 seconds, maintaining high buyer intent.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-[28px] p-6 md:p-8 flex gap-6 items-start transition-all hover:bg-slate-900/80 hover:border-slate-700 hover:shadow-[0_20px_50px_rgba(0,180,216,0.12)] hover:-translate-y-1 duration-300 group reveal reveal-delay-2">
              <div className="w-12 h-12 rounded-2xl bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center shrink-0 border border-[#00b4d8]/20 shadow-sm group-hover:scale-110 transition-transform duration-300">
                <Shirt size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-2">Per-size stock tracking</h4>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-medium">
                  Track stock per size separately. Bot knows exactly what's available in S, M, L, XL, XXL.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-[28px] p-6 md:p-8 flex gap-6 items-start transition-all hover:bg-slate-900/80 hover:border-slate-700 hover:shadow-[0_20px_50px_rgba(0,180,216,0.12)] hover:-translate-y-1 duration-300 group reveal reveal-delay-3">
              <div className="w-12 h-12 rounded-2xl bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center shrink-0 border border-[#00b4d8]/20 shadow-sm group-hover:scale-110 transition-transform duration-300">
                <Package size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-2">Auto order collection</h4>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-medium">
                  Bot collects customer name, phone, address, and pincode automatically. Wake up to clean orders.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-[28px] p-6 md:p-8 flex gap-6 items-start transition-all hover:bg-slate-900/80 hover:border-slate-700 hover:shadow-[0_20px_50px_rgba(0,180,216,0.12)] hover:-translate-y-1 duration-300 group reveal reveal-delay-4">
              <div className="w-12 h-12 rounded-2xl bg-[#00b4d8]/10 text-[#00b4d8] flex items-center justify-center shrink-0 border border-[#00b4d8]/20 shadow-sm group-hover:scale-110 transition-transform duration-300">
                <AlertTriangle size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-2">Low stock alerts</h4>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-medium">
                  Get notified inside your control panel the moment any high-demand item is about to sell out.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Box & Footer Section Wrapper in Cool Slate */}
      <div className="bg-[#f8fafc] border-t border-slate-100">
        {/* CTA Box Section */}
        <section className="py-16 md:py-24 relative z-10 max-w-4xl mx-auto px-6 overflow-hidden">
          {/* Soft background glows specifically framing the CTA */}
          <div className="absolute top-1/2 left-10 -translate-y-1/2 w-48 h-48 bg-[#00b4d8]/10 rounded-full blur-[80px] pointer-events-none"></div>
          <div className="absolute top-1/2 right-10 -translate-y-1/2 w-48 h-48 bg-[#00e5ff]/10 rounded-full blur-[80px] pointer-events-none"></div>

          <div className="bg-gradient-to-r from-[#00b4d8] to-[#008ba3] rounded-[32px] p-12 text-center text-white shadow-xl shadow-[#00b4d8]/15 relative overflow-hidden border border-white/10 group reveal">
            {/* Subtle design details inside CTA */}
            <div className="absolute top-[-30%] right-[-10%] w-[300px] h-[300px] bg-white/5 rounded-full pointer-events-none group-hover:scale-105 transition-transform duration-700"></div>

            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 relative z-10 font-heading">
              Ready to stop missing orders?
            </h2>
            <p className="text-white/90 text-sm md:text-base font-medium max-w-xl mx-auto mb-10 leading-relaxed relative z-10">
              Join boutique owners across Kerala and India who are using Botik to reply faster and sell more — without being glued to their phone.
            </p>
            <div className="relative z-10">
              <Link
                to="/login"
                className="inline-flex px-8 py-3.5 rounded-xl border border-white/40 bg-white/10 hover:bg-white text-white hover:text-[#00b4d8] font-bold text-sm active:scale-[0.98] transition-all gap-1.5 items-center justify-center shadow-md shadow-black/5"
              >
                <span>Get started</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-white/40 backdrop-blur-md border-t border-slate-200 py-8 relative z-10">
          <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Left: Logo and text */}
            <div className="flex items-center gap-1.5 -ml-1">
              <img
                src="/ChatGPT Image May 17, 2026, 12_49_54 PM.png"
                alt="botik icon"
                className="w-10 h-10 object-contain shrink-0 drop-shadow-sm"
              />
              <span className="text-2xl font-bold text-[#00b4d8] tracking-wide font-heading pt-[0.5px]">Botik</span>
            </div>

            {/* Center: Slogan */}
            <div className="text-sm text-slate-400 font-semibold text-center md:text-left">
              Your shop's always-on assistant
            </div>

            {/* Right: Links */}
            <div className="flex items-center gap-6 text-sm font-bold text-slate-500">
              <button
                onClick={() => setIsSupportOpen(true)}
                className="hover:text-[#00b4d8] transition-colors cursor-pointer outline-none font-bold text-sm"
              >
                Support
              </button>
              <Link to="/login" className="hover:text-[#00b4d8] transition-colors">
                Login
              </Link>
            </div>
          </div>

          {/* Credit row */}
          <div className="max-w-5xl mx-auto px-6 mt-8 pt-4 border-t border-[#f1eae0] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-400">
            <div>
              &copy; {new Date().getFullYear()} Botik. All rights reserved.
            </div>
            <div>
              Designed & Developed by <a href="https://sufiyansalaam.com" target="_blank" rel="noopener noreferrer" className="text-[#00b4d8] hover:underline font-bold">Sufiyan Salaam</a>
            </div>
          </div>
        </footer>
      </div>

      {/* Support Popup Modal */}
      <SupportModal isOpen={isSupportOpen} onClose={() => setIsSupportOpen(false)} />
    </div>
  );
};

export default LandingPage;
