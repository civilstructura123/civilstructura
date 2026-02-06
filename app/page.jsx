'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import civilBg from '../civil4.JPG.jpeg';
import bridgeImg from '../civil5.jpeg.jpeg';
import escapeImg from '../civil6.JPG.jpeg';
import { motion } from 'framer-motion';

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      }).toLowerCase());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-100 bg-yukthi-dark selection:bg-yukthi-lime selection:text-yukthi-dark">
      {/* Navigation */}
      <nav className="bg-yukthi-dark/90 backdrop-blur-md shadow-lg shadow-black/10 fixed w-full z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <a href="#" className="flex items-center gap-2 group">
                <div className="w-8 h-8 bg-yukthi-lime text-yukthi-dark flex items-center justify-center rounded group-hover:bg-white transition-colors duration-300">
                  <i className="fa-solid fa-hard-hat text-sm"></i>
                </div>
                <span className="font-heading font-bold text-xl tracking-tight text-white group-hover:text-yukthi-lime transition-colors">YUKTHI</span>
              </a>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-300 hover:text-yukthi-lime font-medium transition-colors">Home</a>
              <a href="#about" className="text-gray-300 hover:text-yukthi-lime font-medium transition-colors">About</a>
              <a href="#events" className="text-gray-300 hover:text-yukthi-lime font-medium transition-colors">Events</a>
              <a href="#workshops" className="text-gray-300 hover:text-yukthi-lime font-medium transition-colors">Workshops</a>
              <a href="#prizes" className="text-gray-300 hover:text-yukthi-lime font-medium transition-colors">Prizes</a>
              <a href="#contact" className="px-4 py-2 bg-yukthi-lime text-yukthi-dark rounded font-medium hover:bg-white transition-colors shadow-lg shadow-yukthi-lime/20">Register</a>
            </div>
            <div className="md:hidden flex items-center">
              <button 
                onClick={toggleMobileMenu}
                className="text-gray-300 hover:text-yukthi-lime focus:outline-none"
              >
                <i className="fa-solid fa-bars text-xl"></i>
              </button>
            </div>
          </div>
        </div>
        {/* Mobile Menu */}
        <div className={`md:hidden bg-yukthi-dark border-t border-white/10 ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-yukthi-lime hover:bg-white/5">Home</a>
            <a href="#about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-yukthi-lime hover:bg-white/5">About</a>
            <a href="#events" className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-yukthi-lime hover:bg-white/5">Events</a>
            <a href="#workshops" className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-yukthi-lime hover:bg-white/5">Workshops</a>
            <a href="#prizes" className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-yukthi-lime hover:bg-white/5">Prizes</a>
            <a href="#contact" className="block px-3 py-2 rounded-md text-base font-bold text-yukthi-lime">Register</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-24 lg:pt-32 pb-20 lg:pb-36 overflow-hidden bg-yukthi-dark">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src={civilBg} 
            alt="Yukthi Civil Techfest Theme" 
            fill
            className="object-cover opacity-50 mix-blend-overlay filter blur-[2px]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-yukthi-dark/80 via-yukthi-dark/60 to-yukthi-dark"></div>
        </div>
        
        <div className="absolute inset-0 bg-blueprint-pattern opacity-5 pointer-events-none z-0 mix-blend-soft-light"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center max-w-3xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yukthi-teal/30 text-yukthi-lime text-sm font-semibold mb-6 border border-yukthi-lime/30">
              <i className="fa-solid fa-calendar-days text-xs"></i> 
              <span>February 16-17, 2026</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-white tracking-tight mb-6 leading-tight">
              YUKTHI X'26 <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yukthi-lime to-emerald-400">STRUCTURA</span>
            </h1>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              Building the Future, One Innovation at a Time. Join the national-level gathering of civil engineering minds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a 
                href="#events" 
                className="px-8 py-4 bg-yukthi-lime text-yukthi-dark rounded-lg font-bold text-lg hover:bg-white transition-all shadow-xl shadow-yukthi-lime/20 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Events <i className="fa-solid fa-arrow-right"></i>
              </motion.a>
              <motion.a 
                href="#about" 
                className="px-8 py-4 bg-transparent text-white border border-white/20 rounded-lg font-bold text-lg hover:border-yukthi-lime hover:text-yukthi-lime transition-all shadow-sm flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.a>
            </div>
          </motion.div>
          
          {/* Abstract Decoration */}
          <motion.div 
            className="mt-20 relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-yukthi-teal/20 blur-[120px] rounded-full -z-10"></div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 opacity-40">
               <div className="h-1 bg-white/20 rounded-full w-full"></div>
               <div className="h-1 bg-yukthi-lime rounded-full w-3/4"></div>
               <div className="h-1 bg-yukthi-teal rounded-full w-1/2"></div>
               <div className="h-1 bg-white/20 rounded-full w-full"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-yukthi-dark relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">About Yukthi</h2>
              <div className="w-20 h-1 bg-yukthi-lime mb-8"></div>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                Yukthi is a national-level technical festival that brings together the brightest minds in Civil Engineering. We aim to foster innovation, sustainability, and structural excellence through high-stakes competitions and hands-on workshops.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-yukthi-teal/20 flex items-center justify-center text-yukthi-lime flex-shrink-0 border border-yukthi-teal/30">
                    <i className="fa-solid fa-trophy text-xl"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">Competitions</h4>
                    <p className="text-sm text-gray-400 mt-1">National level challenges</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-yukthi-lime/20 flex items-center justify-center text-yukthi-lime flex-shrink-0 border border-yukthi-lime/30">
                    <i className="fa-solid fa-handshake text-xl"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">Networking</h4>
                    <p className="text-sm text-gray-400 mt-1">Connect with experts</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-24 bg-black/20 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-yukthi-teal/5 rounded-bl-full -z-10 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center mb-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">Flagship Event</h2>
            <div className="w-24 h-1 bg-yukthi-lime mx-auto mb-6"></div>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">The event promotes hands on learning by testing real time load bearing performance</p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {/* Event 1: Spanova */}
            <motion.div 
              className="group bg-white/5 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-yukthi-teal/10 transition-all duration-300 border border-white/5 hover:border-yukthi-lime/50 overflow-hidden backdrop-blur-sm"
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              <div className="h-48 relative overflow-hidden">
                <Image 
                  src={bridgeImg} 
                  alt="Bridgeit - Bridge Making Competition" 
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yukthi-lime transition-colors">BRIDGEIT</h3>
                <p className="text-xs font-bold uppercase tracking-wider text-yukthi-teal mb-4">Bridge Making</p>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">BRIDGEIT is a technical bridge-building competition that challenges participants to design and construct a structurally efficient bridge using limited materials. Teams will be evaluated based on the maximum load their bridge can safely carry.</p>
                <a href="#" className="inline-flex items-center text-yukthi-lime font-semibold text-sm hover:gap-2 transition-all">Register Now <i className="fa-solid fa-arrow-right ml-1"></i></a>
              </div>
            </motion.div>

            {/* Event 2: Escape Room */}
            <motion.div 
              className="group bg-white/5 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-yukthi-teal/10 transition-all duration-300 border border-white/5 hover:border-yukthi-lime/50 overflow-hidden backdrop-blur-sm"
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              <div className="h-48 relative overflow-hidden">
                <Image 
                  src={escapeImg} 
                  alt="Escape Room - Game Zone" 
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yukthi-lime transition-colors">ESCAPE ROOM</h3>
                <p className="text-xs font-bold uppercase tracking-wider text-yukthi-teal mb-4">Game Zone </p>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">Exciting,interactive game where participants are locked into an themed room & must work together to solve
                  puzzles,crack clues,& complete fun challengers within a limited time. 
                </p>
                <a href="#" className="inline-flex items-center text-yukthi-lime font-semibold text-sm hover:gap-2 transition-all">Register Now <i className="fa-solid fa-arrow-right ml-1"></i></a>
              </div>
            </motion.div>






          </motion.div>
        </div>
      </section>

      {/* Workshops Section */}
      <section id="workshops" className="py-24 bg-yukthi-dark relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="flex flex-col md:flex-row justify-between items-end mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="mb-6 md:mb-0">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">Workshops</h2>
              <div className="w-24 h-1 bg-yukthi-lime"></div>
            </div>
            <p className="text-gray-400 max-w-md text-right md:text-right">Enhance your skills with hands-on training sessions from industry experts.</p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div 
              className="bg-white/5 border border-white/10 p-10 rounded-2xl hover:border-yukthi-lime/50 transition-colors group backdrop-blur-sm"
              variants={fadeInUp}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-start justify-between mb-8">
                <div className="w-14 h-14 bg-yukthi-teal/20 rounded-xl flex items-center justify-center text-yukthi-lime border border-yukthi-teal/30">
                   <i className="fa-solid fa-binoculars text-2xl"></i>
                </div>
                <span className="px-4 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-gray-400">Full Day</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-yukthi-lime transition-colors">Surveying Eqipments & Display</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">Master advanced surveying techniques using Total Station instruments. Learn precise measurement and data analysis.</p>
              <button className="w-full py-4 bg-transparent border border-white/20 rounded-lg font-semibold text-white hover:bg-yukthi-lime hover:text-yukthi-dark hover:border-yukthi-lime transition-all">View Details</button>
            </motion.div>


          </motion.div>
        </div>
      </section>

      {/* Prizes Section */}
      <section id="prizes" className="py-24 bg-black/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-yukthi-lime/5 rounded-bl-full -z-10 blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center mb-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">Prizes & Awards</h2>
            <div className="w-24 h-1 bg-yukthi-lime mx-auto mb-6"></div>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">Compete for exciting rewards and recognition. All winners receive certificates, and exclusive mentorship opportunities.</p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {/* 1st Place */}
            <motion.div 
              className="group bg-gradient-to-br from-white/5 to-white/0 rounded-2xl border border-yukthi-lime/30 p-8 text-center hover:border-yukthi-lime transition-all duration-300 relative overflow-hidden backdrop-blur-sm"
              variants={fadeInUp}
              whileHover={{ y: -10 }}
            >
              <div className="absolute top-4 right-4 bg-yukthi-lime text-yukthi-dark text-xs font-bold px-3 py-1 rounded-full">Winner</div>
              <div className="w-24 h-24 mx-auto bg-yukthi-lime/10 rounded-full flex items-center justify-center mb-6 border border-yukthi-lime/20 group-hover:bg-yukthi-lime/20 transition-colors">
                <i className="fa-solid fa-trophy text-4xl text-yukthi-lime"></i>
              </div>
              <h3 className="text-xl font-bold text-yukthi-lime mb-2">1ST PLACE</h3>
              <div className="text-4xl font-bold text-white mb-4">₹7,000</div>
              <p className="text-gray-300 text-sm mb-6">Certificate & Mentorship</p>
              
              <div className="space-y-3 max-w-xs mx-auto">
                <div className="flex items-center justify-center gap-3 text-gray-400 text-sm">
                  <i className="fa-regular fa-star text-yukthi-lime"></i>
                  <span>Cash Prize</span>
                </div>
                <div className="flex items-center justify-center gap-3 text-gray-400 text-sm">
                  <i className="fa-regular fa-star text-yukthi-lime"></i>
                  <span>Certificate</span>
                </div>
                <div className="flex items-center justify-center gap-3 text-gray-400 text-sm">
                  <i className="fa-regular fa-star text-yukthi-lime"></i>
                  <span>Mentorship</span>
                </div>
              </div>
            </motion.div>

            {/* 2nd Place */}
            <motion.div 
              className="group bg-gradient-to-br from-white/5 to-white/0 rounded-2xl border border-white/10 p-8 text-center hover:border-yukthi-teal transition-all duration-300 relative overflow-hidden backdrop-blur-sm"
              variants={fadeInUp}
              whileHover={{ y: -10 }}
            >
              <div className="absolute top-4 right-4 bg-gray-700 text-gray-300 text-xs font-bold px-3 py-1 rounded-full">Runner-up</div>
              <div className="w-24 h-24 mx-auto bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10 group-hover:bg-yukthi-teal/20 transition-colors">
                 <i className="fa-solid fa-medal text-4xl text-gray-300 group-hover:text-yukthi-teal transition-colors"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">2ND PLACE</h3>
              <div className="text-4xl font-bold text-white mb-4">₹3,000</div>
              <p className="text-gray-300 text-sm mb-6">Certificate & Mentorship</p>
              
              <div className="space-y-3 max-w-xs mx-auto">
                <div className="flex items-center justify-center gap-3 text-gray-400 text-sm">
                  <i className="fa-regular fa-star text-yukthi-teal"></i>
                  <span>Cash Prize</span>
                </div>
                <div className="flex items-center justify-center gap-3 text-gray-400 text-sm">
                  <i className="fa-regular fa-star text-yukthi-teal"></i>
                  <span>Certificate</span>
                </div>
                <div className="flex items-center justify-center gap-3 text-gray-400 text-sm">
                  <i className="fa-regular fa-star text-yukthi-teal"></i>
                  <span>Mentorship</span>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black/40 text-white pt-20 pb-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-white uppercase tracking-wider">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="#about" className="text-gray-400 hover:text-yukthi-lime transition-colors">About</a></li>
                <li><a href="#events" className="text-gray-400 hover:text-yukthi-lime transition-colors">Tracks</a></li>
                <li><a href="#prizes" className="text-gray-400 hover:text-yukthi-lime transition-colors">Prizes</a></li>
                <li><a href="#" className="text-gray-400 hover:text-yukthi-lime transition-colors">Sponsors</a></li>
                <li><a href="#" className="text-gray-400 hover:text-yukthi-lime transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-white uppercase tracking-wider">Contact Info</h4>
              <div className="space-y-6">
                <div>
                  <p className="text-gray-500 text-xs font-bold mb-1 uppercase">Email</p>
                  <a href="mailto:civilstructura@gmail.com" className="text-gray-300 hover:text-yukthi-lime transition-colors">civilstructura@gmail.com</a>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-bold mb-1 uppercase">Venue</p>
                  <p className="text-gray-300 leading-relaxed">
                   College of Engineering and Technology, Payyanur
Integrated With School of Architecture<br/>
                    Department of Civil Engineering
                  </p>
                </div>
              </div>
            </div>

            {/* Coordinators */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-white uppercase tracking-wider">Coordinators</h4>
              <div className="space-y-6 mb-8">
                <div>
                  <p className="text-gray-500 text-xs font-bold mb-1">Staff Coordinator</p>
                  <p className="text-white font-medium">SONA K</p>
                  <p className="text-gray-400 text-sm">+91 9048467571</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-bold mb-1">Student Coordinator</p>
                  <p className="text-white font-medium">SALMATAH E K</p>
                  <p className="text-gray-400 text-sm">+91 6282850981</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                 <div className="px-6 py-2 rounded-full bg-yukthi-lime/10 border border-yukthi-lime/20 text-yukthi-lime text-sm font-semibold flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-yukthi-lime animate-pulse"></div>
                    Registrations Open
                 </div>
              </div>

              <div>
                <p className="text-gray-500 text-xs font-bold mb-1 uppercase">Local Time (IST)</p>
                <p className="text-3xl font-bold text-white font-mono">{time}</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
             <p className="text-gray-600 text-sm">© 2026 Yukthi Civil Techfest. All rights reserved.</p>
             <div className="flex gap-4">
                <a href="#" className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:bg-yukthi-lime hover:text-yukthi-dark transition-all"><i className="fa-brands fa-instagram"></i></a>
                <a href="#" className="w-8 h-8 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:bg-yukthi-lime hover:text-yukthi-dark transition-all"><i className="fa-brands fa-linkedin-in"></i></a>
              </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
