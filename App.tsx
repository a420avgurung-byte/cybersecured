
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { HeroScene, QuantumComputerScene } from './components/QuantumScene';
import { SurfaceCodeDiagram, TransformerDecoderDiagram, PerformanceMetricDiagram } from './components/Diagrams';
import { Tutorial } from './components/Tutorial';
import { Chatbot } from './components/Chatbot';
import { UserProfile } from './src/components/UserProfile';
import { AuthProvider, useAuth } from './src/AuthContext';
import { ArrowDown, Menu, X, BookOpen, Shield, Lock, Terminal, GraduationCap, LogIn, User as UserIcon, Loader2 } from 'lucide-react';

const AuthorCard = ({ name, role, delay }: { name: string, role: string, delay: string }) => {
  return (
    <div className="flex flex-col group animate-fade-in-up items-center p-8 bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 w-full max-w-xs hover:border-nobel-gold/50" style={{ animationDelay: delay }}>
      <h3 className="font-serif text-2xl text-stone-900 text-center mb-3">{name}</h3>
      <div className="w-12 h-0.5 bg-nobel-gold mb-4 opacity-60"></div>
      <p className="text-xs text-stone-500 font-bold uppercase tracking-widest text-center leading-relaxed">{role}</p>
    </div>
  );
};

const AppContent: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, profile, loading, login } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Account for fixed header offset
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-stone-800 selection:bg-nobel-gold selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F9F8F4]/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-nobel-gold rounded-full flex items-center justify-center text-white font-serif font-bold text-xl shadow-sm pb-1">α</div>
            <span className={`font-serif font-bold text-lg tracking-wide transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
              ALPHAQUBIT <span className="font-normal text-stone-500">2024</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-600">
            <a href="#introduction" onClick={scrollToSection('introduction')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Introduction</a>
            <a href="#academy" onClick={scrollToSection('academy')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase font-bold text-stone-900">Academy</a>
            <a href="#tech" onClick={scrollToSection('tech')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">The Tech</a>
            <a href="#future" onClick={scrollToSection('future')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Future</a>
            
            <div className="flex items-center gap-4 border-l border-stone-200 pl-8">
              {loading ? (
                <Loader2 size={18} className="animate-spin text-stone-400" />
              ) : user ? (
                <div className="relative">
                  <button 
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="w-10 h-10 bg-nobel-gold/10 text-nobel-gold rounded-full flex items-center justify-center hover:bg-nobel-gold/20 transition-colors border border-nobel-gold/20"
                  >
                    <UserIcon size={18} />
                  </button>
                  {profileOpen && (
                    <div className="absolute top-12 right-0 w-80 z-[60] animate-fade-in">
                      <UserProfile />
                    </div>
                  )}
                </div>
              ) : (
                <button 
                  onClick={login}
                  className="flex items-center gap-2 px-5 py-2 bg-stone-900 text-white rounded-full hover:bg-stone-800 transition-colors shadow-sm cursor-pointer"
                >
                  <LogIn size={16} />
                  Login
                </button>
              )}
            </div>
          </div>

          <button className="md:hidden text-stone-900 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F8F4] flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in">
            <a href="#introduction" onClick={scrollToSection('introduction')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Introduction</a>
            <a href="#science" onClick={scrollToSection('science')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">The Science</a>
            <a href="#impact" onClick={scrollToSection('impact')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Impact</a>
            <a href="#authors" onClick={scrollToSection('authors')} className="hover:text-nobel-gold transition-colors cursor-pointer uppercase">Authors</a>
            <a 
              href="https://doi.org/10.1038/s41586-024-08148-8" 
              target="_blank" 
              rel="noopener noreferrer" 
              onClick={() => setMenuOpen(false)} 
              className="px-6 py-3 bg-stone-900 text-white rounded-full shadow-lg cursor-pointer"
            >
              View Paper
            </a>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <HeroScene />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(249,248,244,0.92)_0%,rgba(249,248,244,0.6)_50%,rgba(249,248,244,0.3)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="inline-block mb-4 px-3 py-1 border border-nobel-gold text-nobel-gold text-xs tracking-[0.2em] uppercase font-bold rounded-full backdrop-blur-sm bg-white/30">
            Interactive Learning • 2024
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-9xl font-medium leading-tight md:leading-[0.9] mb-8 text-stone-900 drop-shadow-sm">
            CyberSecured <br/><span className="italic font-normal text-stone-600 text-3xl md:text-5xl block mt-4">Mastering the Digital Frontier</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-stone-700 font-light leading-relaxed mb-12">
            A reimagined cybersecurity course. Learn to defend, protect, and secure your digital life through interactive narratives and hands-on challenges.
          </p>
          
          <div className="flex justify-center">
             <a href="#introduction" onClick={scrollToSection('introduction')} className="group flex flex-col items-center gap-2 text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors cursor-pointer">
                <span>DISCOVER</span>
                <span className="p-2 border border-stone-300 rounded-full group-hover:border-stone-900 transition-colors bg-white/50">
                    <ArrowDown size={16} />
                </span>
             </a>
          </div>
        </div>
      </header>

      <main>
        {/* Introduction */}
        <section id="introduction" className="py-24 bg-white">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-4">
              <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">Introduction</div>
              <h2 className="font-serif text-4xl mb-6 leading-tight text-stone-900">The Invisible Threat</h2>
              <div className="w-16 h-1 bg-nobel-gold mb-6"></div>
            </div>
            <div className="md:col-span-8 text-lg text-stone-600 leading-relaxed space-y-6">
              <p>
                <span className="text-5xl float-left mr-3 mt-[-8px] font-serif text-nobel-gold">I</span>n an increasingly connected world, our digital footprint is larger than ever. From personal finances to critical infrastructure, everything relies on the integrity of the systems we build. But with connection comes vulnerability.
              </p>
              <p>
                Cybersecurity isn't just for IT professionals anymore—it's a fundamental life skill. <strong className="text-stone-900 font-medium">CyberSecured</strong> breaks down the complexities of digital defense into simple, actionable lessons. We move beyond theory, putting you in the driver's seat of realistic security scenarios.
              </p>
            </div>
          </div>
        </section>

        {/* Tutorial Section */}
        <section id="academy" className="py-24 bg-[#F5F4F0] border-y border-stone-200">
          <div className="container mx-auto px-6 mb-12 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white text-nobel-gold text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-nobel-gold/20 shadow-sm">
              <GraduationCap size={14}/> INTERACTIVE ACADEMY
            </div>
            <h2 className="font-serif text-4xl md:text-6xl mb-6 text-stone-900">Learn by Doing</h2>
            <p className="max-w-2xl mx-auto text-lg text-stone-600 leading-relaxed">
              Step into our virtual lab. Each lesson combines essential knowledge with interactive quizzes and hands-on exercises to solidify your understanding.
            </p>
          </div>
          <Tutorial />
        </section>

        {/* The Tech: Quantum Security */}
        <section id="tech" className="py-24 bg-white border-t border-stone-100">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-100 text-stone-600 text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-200">
                            <Shield size={14}/> QUANTUM DEFENSE
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">Post-Quantum Security</h2>
                        <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                           As quantum computers evolve, traditional encryption methods like RSA and ECC become vulnerable. We are entering the era of <strong>Post-Quantum Cryptography</strong>.
                        </p>
                        <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                            One approach is using quantum systems themselves to detect eavesdropping. In our simulation, you can see how parity checks (X and Z type) detect unauthorized "errors" or intrusions in the quantum state.
                        </p>
                    </div>
                    <div>
                        <SurfaceCodeDiagram />
                    </div>
                </div>
            </div>
        </section>

        {/* The Science: Transformer Decoder */}
        <section className="py-24 bg-stone-900 text-stone-100 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                {/* Decorative background pattern - Gold/Stone theme */}
                <div className="w-96 h-96 rounded-full bg-stone-600 blur-[100px] absolute top-[-100px] left-[-100px]"></div>
                <div className="w-96 h-96 rounded-full bg-nobel-gold blur-[100px] absolute bottom-[-100px] right-[-100px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                     <div className="order-2 lg:order-1">
                        <TransformerDecoderDiagram />
                     </div>
                     <div className="order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-800 text-nobel-gold text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-700">
                            THE INNOVATION
                        </div>
                        <h2 className="font-serif text-4xl md:text-5xl mb-6 text-white">Neural Decoding</h2>
                        <p className="text-lg text-stone-400 mb-6 leading-relaxed">
                            Standard decoders assume simple, independent errors. Real hardware is messier. AlphaQubit treats decoding as a sequence prediction problem, using a <strong>Recurrent Transformer</strong> architecture.
                        </p>
                        <p className="text-lg text-stone-400 leading-relaxed">
                            It ingests the history of stabilizer measurements and uses "soft" analog information—probabilities rather than just binary 0s and 1s—to make highly informed predictions about logical errors.
                        </p>
                     </div>
                </div>
            </div>
        </section>

        {/* The Science: Results */}
        <section className="py-24 bg-[#F9F8F4]">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center mb-12">
                    <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900">Outperforming the Standard</h2>
                    <p className="text-lg text-stone-600 leading-relaxed">
                        AlphaQubit was tested on Google's Sycamore processor and accurate simulations. It consistently outperforms "Minimum-Weight Perfect Matching" (MWPM), the industry standard, effectively making the quantum computer appear cleaner than it actually is.
                    </p>
                </div>
                <div className="max-w-3xl mx-auto">
                    <PerformanceMetricDiagram />
                </div>
            </div>
        </section>

        {/* Future of Security */}
        <section id="future" className="py-24 bg-white border-t border-stone-200">
             <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
                <div className="md:col-span-5 relative">
                    <div className="aspect-square bg-[#F5F4F0] rounded-xl overflow-hidden relative border border-stone-200 shadow-inner">
                        <QuantumComputerScene />
                        <div className="absolute bottom-4 left-0 right-0 text-center text-xs text-stone-400 font-serif italic">Visualization of a Secure Quantum Node</div>
                    </div>
                </div>
                <div className="md:col-span-7 flex flex-col justify-center">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">THE FUTURE</div>
                    <h2 className="font-serif text-4xl mb-6 text-stone-900">Towards a Secure Web 3.0</h2>
                    <p className="text-lg text-stone-600 mb-6 leading-relaxed">
                        The next generation of the internet will be built on trustless protocols and quantum-resistant algorithms. Our research into AI-driven error correction is just the beginning.
                    </p>
                    <p className="text-lg text-stone-600 mb-8 leading-relaxed">
                        By combining machine learning with quantum physics, we can create networks that are not just hard to hack, but mathematically impossible to breach without detection.
                    </p>
                    
                    <div className="p-6 bg-[#F9F8F4] border border-stone-200 rounded-lg border-l-4 border-l-nobel-gold">
                        <p className="font-serif italic text-xl text-stone-800 mb-4">
                            "The future of security lies at the intersection of artificial intelligence and quantum mechanics. We are building the tools today to protect the world of tomorrow."
                        </p>
                        <span className="text-sm font-bold text-stone-500 tracking-wider uppercase">— CyberSecured Research Team</span>
                    </div>
                </div>
             </div>
        </section>

        {/* Authors */}
        <section id="authors" className="py-24 bg-[#F5F4F0] border-t border-stone-300">
           <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">RESEARCH TEAM</div>
                    <h2 className="font-serif text-3xl md:text-5xl mb-4 text-stone-900">Key Contributors</h2>
                    <p className="text-stone-500 max-w-2xl mx-auto">A collaboration between Google DeepMind and Google Quantum AI.</p>
                </div>
                
                <div className="flex flex-col md:flex-row gap-8 justify-center items-center flex-wrap">
                    <AuthorCard 
                        name="Johannes Bausch" 
                        role="Google DeepMind" 
                        delay="0s" 
                    />
                    <AuthorCard 
                        name="Andrew W. Senior" 
                        role="Google DeepMind" 
                        delay="0.1s" 
                    />
                    <AuthorCard 
                        name="Francisco J. H. Heras" 
                        role="Google DeepMind" 
                        delay="0.2s" 
                    />
                    <AuthorCard 
                        name="Thomas Edlich" 
                        role="Google DeepMind" 
                        delay="0.3s" 
                    />
                    <AuthorCard 
                        name="Alex Davies" 
                        role="Google DeepMind" 
                        delay="0.4s" 
                    />
                    <AuthorCard 
                        name="Michael Newman" 
                        role="Google Quantum AI" 
                        delay="0.5s" 
                    />
                </div>
                <div className="text-center mt-12">
                    <p className="text-stone-500 italic">And many others contributing to hardware, theory, and engineering.</p>
                </div>
           </div>
        </section>

      </main>

      <footer className="bg-stone-900 text-stone-400 py-16">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                <div className="text-white font-serif font-bold text-2xl mb-2">CyberSecured</div>
                <p className="text-sm">Reimagining cybersecurity education for the modern age.</p>
            </div>
        </div>
        <div className="text-center mt-12 text-xs text-stone-600">
            &copy; 2024 CyberSecured Academy. All rights reserved. Generated by AI.
        </div>
      </footer>
      <Chatbot />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
