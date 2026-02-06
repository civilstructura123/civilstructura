
import './style.css'
import civilBg from '../civil2.JPG.jpeg'
import yukthiLogo from '../IMG_5305.JPG.jpeg'

document.querySelector('#app').innerHTML = `
  <div class="min-h-screen flex flex-col font-sans text-gray-100 bg-yukthi-dark selection:bg-yukthi-lime selection:text-yukthi-dark">
    
    <!-- Navigation -->
    <nav class="bg-yukthi-dark/90 backdrop-blur-md shadow-lg shadow-black/10 fixed w-full z-50 border-b border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <a href="#" class="flex items-center gap-2 group">
              <div class="w-8 h-8 bg-yukthi-lime text-yukthi-dark flex items-center justify-center rounded group-hover:bg-white transition-colors duration-300">
                <i class="fa-solid fa-hard-hat text-sm"></i>
              </div>
              <span class="font-heading font-bold text-xl tracking-tight text-white group-hover:text-yukthi-lime transition-colors">YUKTHI</span>
            </a>
          </div>
          <div class="hidden md:flex items-center space-x-8">
            <a href="#home" class="text-gray-300 hover:text-yukthi-lime font-medium transition-colors">Home</a>
            <a href="#about" class="text-gray-300 hover:text-yukthi-lime font-medium transition-colors">About</a>
            <a href="#events" class="text-gray-300 hover:text-yukthi-lime font-medium transition-colors">Events</a>
            <a href="#workshops" class="text-gray-300 hover:text-yukthi-lime font-medium transition-colors">Workshops</a>
            <a href="#contact" class="px-4 py-2 bg-yukthi-lime text-yukthi-dark rounded font-medium hover:bg-white transition-colors shadow-lg shadow-yukthi-lime/20">Register</a>
          </div>
          <div class="md:hidden flex items-center">
            <button id="mobile-menu-btn" class="text-gray-300 hover:text-yukthi-lime focus:outline-none">
              <i class="fa-solid fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </div>
      <!-- Mobile Menu -->
      <div id="mobile-menu" class="hidden md:hidden bg-yukthi-dark border-t border-white/10">
        <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <a href="#home" class="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-yukthi-lime hover:bg-white/5">Home</a>
          <a href="#about" class="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-yukthi-lime hover:bg-white/5">About</a>
          <a href="#events" class="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-yukthi-lime hover:bg-white/5">Events</a>
          <a href="#workshops" class="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-yukthi-lime hover:bg-white/5">Workshops</a>
          <a href="#contact" class="block px-3 py-2 rounded-md text-base font-bold text-yukthi-lime">Register</a>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section id="home" class="relative pt-24 lg:pt-32 pb-20 lg:pb-36 overflow-hidden bg-yukthi-dark">
      <!-- Background Image -->
      <div class="absolute inset-0 z-0">
        <img src="${civilBg}" class="w-full h-full object-cover opacity-50 mix-blend-overlay filter blur-[2px]" alt="Yukthi Civil Techfest Theme">
        <div class="absolute inset-0 bg-gradient-to-b from-yukthi-dark/80 via-yukthi-dark/60 to-yukthi-dark"></div>
      </div>
      
      <div class="absolute inset-0 bg-blueprint-pattern opacity-5 pointer-events-none z-0 mix-blend-soft-light"></div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center max-w-3xl mx-auto">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yukthi-teal/30 text-yukthi-lime text-sm font-semibold mb-6 border border-yukthi-lime/30">
            <i class="fa-solid fa-calendar-days text-xs"></i> 
            <span>March 20-22, 2026</span>
          </div>
          <h1 class="text-5xl md:text-7xl font-heading font-extrabold text-white tracking-tight mb-6 leading-tight">
            YUKTHIX '26 <br/>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-yukthi-lime to-emerald-400">Civil Techfest</span>
          </h1>
          <p class="text-xl text-gray-300 mb-10 leading-relaxed">
            Building the Future, One Innovation at a Time. Join the national-level gathering of civil engineering minds.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#events" class="px-8 py-4 bg-yukthi-lime text-yukthi-dark rounded-lg font-bold text-lg hover:bg-white transition-all shadow-xl shadow-yukthi-lime/20 flex items-center justify-center gap-2">
              Explore Events <i class="fa-solid fa-arrow-right"></i>
            </a>
            <a href="#about" class="px-8 py-4 bg-transparent text-white border border-white/20 rounded-lg font-bold text-lg hover:border-yukthi-lime hover:text-yukthi-lime transition-all shadow-sm flex items-center justify-center">
              Learn More
            </a>
          </div>
        </div>
        
        <!-- Abstract Decoration -->
        <div class="mt-20 relative">
          <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-yukthi-teal/20 blur-[120px] rounded-full -z-10"></div>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 opacity-40">
             <div class="h-1 bg-white/20 rounded-full w-full"></div>
             <div class="h-1 bg-yukthi-lime rounded-full w-3/4"></div>
             <div class="h-1 bg-yukthi-teal rounded-full w-1/2"></div>
             <div class="h-1 bg-white/20 rounded-full w-full"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section id="about" class="py-24 bg-yukthi-dark relative">
      <div class="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-2 gap-16 items-center">
          <div class="relative">
            <div class="absolute -top-4 -left-4 w-32 h-32 bg-yukthi-lime/10 rounded-full blur-2xl"></div>
            <div class="absolute -bottom-4 -right-4 w-40 h-40 bg-yukthi-teal/20 rounded-full blur-2xl"></div>
            <div class="relative bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 shadow-2xl">
              <i class="fa-solid fa-city text-7xl text-white mb-8 opacity-90"></i>
              <div class="space-y-4">
                <div class="h-2 bg-white/10 rounded w-3/4"></div>
                <div class="h-2 bg-white/10 rounded w-full"></div>
                <div class="h-2 bg-white/10 rounded w-5/6"></div>
                <div class="h-2 bg-yukthi-lime/50 rounded w-1/2"></div>
              </div>
            </div>
          </div>
          <div>
            <h2 class="text-3xl md:text-4xl font-heading font-bold text-white mb-6">About Yukthi</h2>
            <div class="w-20 h-1 bg-yukthi-lime mb-8"></div>
            <p class="text-lg text-gray-300 leading-relaxed mb-8">
              Yukthi is a national-level technical festival that brings together the brightest minds in Civil Engineering. We aim to foster innovation, sustainability, and structural excellence through high-stakes competitions and hands-on workshops.
            </p>
            <div class="grid grid-cols-2 gap-8">
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 rounded-xl bg-yukthi-teal/20 flex items-center justify-center text-yukthi-lime flex-shrink-0 border border-yukthi-teal/30">
                  <i class="fa-solid fa-trophy text-xl"></i>
                </div>
                <div>
                  <h4 class="font-bold text-white text-lg">Competitions</h4>
                  <p class="text-sm text-gray-400 mt-1">National level challenges</p>
                </div>
              </div>
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 rounded-xl bg-yukthi-lime/20 flex items-center justify-center text-yukthi-lime flex-shrink-0 border border-yukthi-lime/30">
                  <i class="fa-solid fa-handshake text-xl"></i>
                </div>
                <div>
                  <h4 class="font-bold text-white text-lg">Networking</h4>
                  <p class="text-sm text-gray-400 mt-1">Connect with experts</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Events Section -->
    <section id="events" class="py-24 bg-black/20 relative overflow-hidden">
      <!-- Background elements -->
      <div class="absolute top-0 right-0 w-96 h-96 bg-yukthi-teal/5 rounded-bl-full -z-10 blur-3xl"></div>
      
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="text-center mb-20">
          <h2 class="text-3xl md:text-4xl font-heading font-bold text-white mb-4">Featured Events</h2>
          <div class="w-24 h-1 bg-yukthi-lime mx-auto mb-6"></div>
          <p class="text-gray-400 max-w-2xl mx-auto text-lg">Challenge your engineering prowess in our flagship competitions designed to test skill, innovation, and precision.</p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Event 1: Spanova -->
          <div class="group bg-white/5 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-yukthi-teal/10 transition-all duration-300 border border-white/5 hover:border-yukthi-lime/50 overflow-hidden backdrop-blur-sm">
            <div class="h-48 bg-black/20 flex items-center justify-center group-hover:bg-yukthi-teal/20 transition-colors relative">
              <div class="absolute inset-0 bg-blueprint-pattern opacity-5"></div>
              <i class="fa-solid fa-bridge text-6xl text-gray-400 group-hover:text-yukthi-lime group-hover:scale-110 transition-all duration-300"></i>
            </div>
            <div class="p-8">
              <h3 class="text-xl font-bold text-white mb-2 group-hover:text-yukthi-lime transition-colors">Spanova</h3>
              <p class="text-xs font-bold uppercase tracking-wider text-yukthi-teal mb-4">Bridge Making</p>
              <p class="text-gray-400 mb-6 text-sm leading-relaxed">A hands-on competition to design and construct the most efficient model bridge. Test your structural engineering skills against load and stress.</p>
              <a href="#" class="inline-flex items-center text-yukthi-lime font-semibold text-sm hover:gap-2 transition-all">Register Now <i class="fa-solid fa-arrow-right ml-1"></i></a>
            </div>
          </div>

          <!-- Event 2: Paper Pinnacle -->
          <div class="group bg-white/5 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-yukthi-teal/10 transition-all duration-300 border border-white/5 hover:border-yukthi-lime/50 overflow-hidden backdrop-blur-sm">
            <div class="h-48 bg-black/20 flex items-center justify-center group-hover:bg-yukthi-teal/20 transition-colors relative">
              <div class="absolute inset-0 bg-blueprint-pattern opacity-5"></div>
              <i class="fa-solid fa-scroll text-6xl text-gray-400 group-hover:text-yukthi-lime group-hover:scale-110 transition-all duration-300"></i>
            </div>
            <div class="p-8">
              <h3 class="text-xl font-bold text-white mb-2 group-hover:text-yukthi-lime transition-colors">Paper Pinnacle</h3>
              <p class="text-xs font-bold uppercase tracking-wider text-yukthi-teal mb-4">Paper Presentation</p>
              <p class="text-gray-400 mb-6 text-sm leading-relaxed">A platform for aspiring engineers to present technical papers on emerging trends in construction and infrastructure.</p>
              <a href="#" class="inline-flex items-center text-yukthi-lime font-semibold text-sm hover:gap-2 transition-all">Register Now <i class="fa-solid fa-arrow-right ml-1"></i></a>
            </div>
          </div>

          <!-- Event 3: Surveying Hunt -->
          <div class="group bg-white/5 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-yukthi-teal/10 transition-all duration-300 border border-white/5 hover:border-yukthi-lime/50 overflow-hidden backdrop-blur-sm">
            <div class="h-48 bg-black/20 flex items-center justify-center group-hover:bg-yukthi-teal/20 transition-colors relative">
              <div class="absolute inset-0 bg-blueprint-pattern opacity-5"></div>
              <i class="fa-solid fa-map-location-dot text-6xl text-gray-400 group-hover:text-yukthi-lime group-hover:scale-110 transition-all duration-300"></i>
            </div>
            <div class="p-8">
              <h3 class="text-xl font-bold text-white mb-2 group-hover:text-yukthi-lime transition-colors">Surveying Hunt</h3>
              <p class="text-xs font-bold uppercase tracking-wider text-yukthi-teal mb-4">Surveying Challenge</p>
              <p class="text-gray-400 mb-6 text-sm leading-relaxed">A practical challenge testing precision and speed in land surveying tasks. Master the art of measurement.</p>
              <a href="#" class="inline-flex items-center text-yukthi-lime font-semibold text-sm hover:gap-2 transition-all">Register Now <i class="fa-solid fa-arrow-right ml-1"></i></a>
            </div>
          </div>

          <!-- Event 4: CADD Clash -->
          <div class="group bg-white/5 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-yukthi-teal/10 transition-all duration-300 border border-white/5 hover:border-yukthi-lime/50 overflow-hidden backdrop-blur-sm">
            <div class="h-48 bg-black/20 flex items-center justify-center group-hover:bg-yukthi-teal/20 transition-colors relative">
              <div class="absolute inset-0 bg-blueprint-pattern opacity-5"></div>
              <i class="fa-solid fa-pen-ruler text-6xl text-gray-400 group-hover:text-yukthi-lime group-hover:scale-110 transition-all duration-300"></i>
            </div>
            <div class="p-8">
              <h3 class="text-xl font-bold text-white mb-2 group-hover:text-yukthi-lime transition-colors">CADD Clash</h3>
              <p class="text-xs font-bold uppercase tracking-wider text-yukthi-teal mb-4">Drafting Competition</p>
              <p class="text-gray-400 mb-6 text-sm leading-relaxed">Drafting competition using AutoCAD to create precise 2D/3D engineering drawings. Visualize the impossible.</p>
              <a href="#" class="inline-flex items-center text-yukthi-lime font-semibold text-sm hover:gap-2 transition-all">Register Now <i class="fa-solid fa-arrow-right ml-1"></i></a>
            </div>
          </div>

          <!-- Event 5: Civil Hackathon -->
          <div class="group bg-white/5 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-yukthi-teal/10 transition-all duration-300 border border-white/5 hover:border-yukthi-lime/50 overflow-hidden md:col-span-2 lg:col-span-2 backdrop-blur-sm">
            <div class="flex flex-col md:flex-row h-full">
              <div class="h-48 md:h-auto md:w-2/5 bg-black/20 flex items-center justify-center group-hover:bg-yukthi-teal/20 transition-colors relative">
                <div class="absolute inset-0 bg-blueprint-pattern opacity-5"></div>
                <i class="fa-solid fa-lightbulb text-6xl text-gray-400 group-hover:text-yukthi-lime group-hover:scale-110 transition-all duration-300"></i>
              </div>
              <div class="p-8 md:w-3/5 flex flex-col justify-center">
                <h3 class="text-xl font-bold text-white mb-2 group-hover:text-yukthi-lime transition-colors">Civil Hackathon</h3>
                <p class="text-xs font-bold uppercase tracking-wider text-yukthi-teal mb-4">24-Hour Innovation</p>
                <p class="text-gray-400 mb-6 text-sm leading-relaxed">A 24-hour challenge to solve real-world problems in sustainable infrastructure. Innovate, design, and pitch your solution.</p>
                <a href="#" class="inline-flex items-center text-yukthi-lime font-semibold text-sm hover:gap-2 transition-all">Register Now <i class="fa-solid fa-arrow-right ml-1"></i></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Workshops Section -->
    <section id="workshops" class="py-24 bg-yukthi-dark relative">
      <div class="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row justify-between items-end mb-16">
          <div class="mb-6 md:mb-0">
            <h2 class="text-3xl md:text-4xl font-heading font-bold text-white mb-4">Workshops</h2>
            <div class="w-24 h-1 bg-yukthi-lime"></div>
          </div>
          <p class="text-gray-400 max-w-md text-right md:text-right">Enhance your skills with hands-on training sessions from industry experts.</p>
        </div>

        <div class="grid md:grid-cols-2 gap-8">
          <div class="bg-white/5 border border-white/10 p-10 rounded-2xl hover:border-yukthi-lime/50 transition-colors group backdrop-blur-sm">
            <div class="flex items-start justify-between mb-8">
              <div class="w-14 h-14 bg-yukthi-teal/20 rounded-xl flex items-center justify-center text-yukthi-lime border border-yukthi-teal/30">
                 <i class="fa-solid fa-binoculars text-2xl"></i>
              </div>
              <span class="px-4 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-gray-400">Full Day</span>
            </div>
            <h3 class="text-2xl font-bold text-white mb-4 group-hover:text-yukthi-lime transition-colors">Total Station Training</h3>
            <p class="text-gray-400 mb-8 leading-relaxed">Master advanced surveying techniques using Total Station instruments. Learn precise measurement and data analysis.</p>
            <button class="w-full py-4 bg-transparent border border-white/20 rounded-lg font-semibold text-white hover:bg-yukthi-lime hover:text-yukthi-dark hover:border-yukthi-lime transition-all">View Details</button>
          </div>

          <div class="bg-white/5 border border-white/10 p-10 rounded-2xl hover:border-yukthi-lime/50 transition-colors group backdrop-blur-sm">
            <div class="flex items-start justify-between mb-8">
              <div class="w-14 h-14 bg-yukthi-lime/10 rounded-xl flex items-center justify-center text-yukthi-lime border border-yukthi-lime/20">
                 <i class="fa-solid fa-leaf text-2xl"></i>
              </div>
              <span class="px-4 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-gray-400">Half Day</span>
            </div>
            <h3 class="text-2xl font-bold text-white mb-4 group-hover:text-yukthi-lime transition-colors">Sustainable Materials</h3>
            <p class="text-gray-400 mb-8 leading-relaxed">Explore the future of construction with eco-friendly materials and green building technologies.</p>
            <button class="w-full py-4 bg-transparent border border-white/20 rounded-lg font-semibold text-white hover:bg-yukthi-lime hover:text-yukthi-dark hover:border-yukthi-lime transition-all">View Details</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer id="contact" class="bg-black/40 text-white pt-20 pb-10 border-t border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-4 gap-12 mb-16">
          <div class="md:col-span-2">
            <div class="flex items-center gap-2 mb-6">
              <div class="w-8 h-8 bg-yukthi-lime text-yukthi-dark flex items-center justify-center rounded">
                <i class="fa-solid fa-hard-hat text-sm"></i>
              </div>
              <span class="font-heading font-bold text-xl tracking-tight">YUKTHI 2026</span>
            </div>
            <p class="text-gray-500 mb-8 max-w-sm">
              Empowering the next generation of civil engineers with skills, innovation, and practical knowledge.
            </p>
            <div class="flex gap-4">
              <a href="#" class="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:bg-yukthi-lime hover:text-yukthi-dark transition-all"><i class="fa-brands fa-twitter"></i></a>
              <a href="#" class="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:bg-yukthi-lime hover:text-yukthi-dark transition-all"><i class="fa-brands fa-linkedin-in"></i></a>
              <a href="#" class="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-gray-400 hover:bg-yukthi-lime hover:text-yukthi-dark transition-all"><i class="fa-brands fa-instagram"></i></a>
            </div>
          </div>
          
          <div>
            <h4 class="font-bold text-lg mb-6 text-white">Quick Links</h4>
            <ul class="space-y-3">
              <li><a href="#home" class="text-gray-500 hover:text-yukthi-lime transition-colors">Home</a></li>
              <li><a href="#about" class="text-gray-500 hover:text-yukthi-lime transition-colors">About Us</a></li>
              <li><a href="#events" class="text-gray-500 hover:text-yukthi-lime transition-colors">Events</a></li>
              <li><a href="#workshops" class="text-gray-500 hover:text-yukthi-lime transition-colors">Workshops</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-bold text-lg mb-6 text-white">Contact</h4>
            <ul class="space-y-3">
              <li class="flex items-start gap-3 text-gray-500">
                <i class="fa-solid fa-envelope mt-1 text-yukthi-lime"></i>
                <span>info@yukthi2026.com</span>
              </li>
              <li class="flex items-start gap-3 text-gray-500">
                <i class="fa-solid fa-phone mt-1 text-yukthi-lime"></i>
                <span>+91 98765 43210</span>
              </li>
              <li class="flex items-start gap-3 text-gray-500">
                <i class="fa-solid fa-location-dot mt-1 text-yukthi-lime"></i>
                <span>Civil Dept, Tech Institute, Engineering City</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div class="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p class="text-gray-600 text-sm">© 2026 Yukthi Civil Techfest. All rights reserved.</p>
          <div class="flex gap-6 text-sm text-gray-600">
            <a href="#" class="hover:text-yukthi-lime">Privacy Policy</a>
            <a href="#" class="hover:text-yukthi-lime">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
`

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        // Close mobile menu if open
        if (!mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
        }

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
