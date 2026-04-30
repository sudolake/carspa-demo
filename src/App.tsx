/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  Sparkle, 
  Droplets, 
  MapPin, 
  Phone, 
  History, 
  ArrowRight,
  Play,
  Instagram,
  Facebook,
  Maximize2,
  Clock,
  CheckCircle2,
  ChevronRight
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

const SERVICES = [
  {
    id: "ppf",
    title: "PPF Ochranné Fólie",
    description: "Neviditeľný pancier pre váš lak. Špičková ochrana proti kamienkom, škrabancom a chémii.",
    icon: ShieldCheck,
    price: "od 800€",
    features: ["Samoliečiaca schopnosť", "Záruka 10 rokov", "UV stabilita"]
  },
  {
    id: "ceramic",
    title: "Keramika & Leštenie",
    description: "Multistupňová korekcia laku nasledovaná špičkovou nano-ochranou pre nekonečný lesk.",
    icon: Sparkle,
    price: "od 450€",
    features: ["Masívna hydrofóbna vrstva", "Zvýraznenie hĺbky laku", "Odolnosť voči soli"]
  },
  {
    id: "washing",
    title: "Detailné Umývanie",
    description: "Najšetrnejšie ručné umývanie v kraji. Čistenie interiéru a dekontaminácia povrchov.",
    icon: Droplets,
    price: "od 60€",
    features: ["Šetrná chémia", "Čistenie štetcami", "Starostlivosť o detaily"]
  }
];

const VERTICAL_VIDEOS = [
  { id: "hyruJ-lm3iw", title: "PPF Mastery" },
];

function YouTubeEmbed({ videoId }: { videoId: string }) {
  return (
    <div className="relative w-full h-full bg-black overflow-hidden pointer-events-none">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&rel=0&modestbranding=1&loop=1&playlist=${videoId}&playsinline=1`}
        className="w-[100%] h-[120%] border-0 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[1.3] md:scale-[1.1]"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      ></iframe>
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const videoScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#02040a] text-white font-sans selection:bg-blue-600">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-black/90 backdrop-blur-xl border-b border-white/5 py-4" : "bg-transparent py-8"}`}>
        <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img 
              src="https://i.ibb.co/CKpfbV5k/image-7.png" 
              alt="CarSpa Logo" 
              className="h-10 w-auto object-contain brightness-110 group-hover:scale-105 transition-transform" 
              referrerPolicy="no-referrer"
            />
          </div>
          
          <nav className="hidden md:flex items-center gap-8 lg:gap-12 text-[11px] font-bold uppercase tracking-[0.25em] text-white/50">
            {["sluzby", "pribeh", "cennik", "kontakt"].map(item => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="hover:text-blue-500 transition-colors uppercase">
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <a href="tel:0948333323" className="hidden sm:flex items-center gap-2 text-sm font-bold tracking-tight text-blue-500 hover:text-blue-400">
              <Phone size={16} /> 0948 333 323
            </a>
            <button 
              onClick={() => scrollTo('kontakt')}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-md transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)]"
            >
              Rezervácia
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section - Split View */}
      <section className="relative h-screen grid lg:grid-cols-2 overflow-hidden">
        <div className="flex flex-col justify-center px-6 lg:px-20 bg-gradient-to-r from-black via-[#02040a] to-transparent z-10 pt-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 text-blue-500 mb-6">
              <div className="w-8 h-px bg-blue-600"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em]">Detailing Studio Rovinka</span>
            </div>
            <h1 className="text-6xl md:text-8xl xl:text-9xl font-black tracking-tighter leading-[0.85] mb-8 uppercase">
              Dokonalá <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-800">Ochrana</span>
            </h1>
            <p className="max-w-md text-base md:text-lg text-white/40 leading-relaxed mb-12 font-medium">
              Z malej garáže až po špičkový ateliér. Vybavíme vaše vozidlo neviditeľným pancierom PPF alebo zrkadlovým leskom keramiky.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => scrollTo('sluzby')}
                className="group px-8 py-4 bg-white text-black font-black uppercase tracking-widest text-[11px] rounded-sm flex items-center gap-3 hover:bg-blue-600 hover:text-white transition-all shadow-xl"
              >
                Pozrieť služby <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => scrollTo('pribeh')}
                className="px-8 py-4 border border-white/20 hover:border-blue-600/50 text-white font-black uppercase tracking-widest text-[11px] rounded-sm transition-all"
              >
                Náš príbeh
              </button>
            </div>
          </motion.div>
        </div>
        
        <div className="relative group overflow-hidden bg-black lg:block hidden">
          <img 
            src="https://i.ibb.co/20B5KVG6/Snap-Insta-to-651001116-17992333427943741-3930585266017270490-n.jpg" 
            alt="CarSpa Showroom"
            className="w-full h-full object-cover opacity-60 scale-110 group-hover:scale-100 transition-transform duration-[3s] ease-out"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#02040a]"></div>
          
          {/* Subtle Video Icon Overlay */}
          <div className="absolute bottom-10 right-10 flex items-center gap-4 text-white/20">
            <span className="text-[10px] font-bold uppercase tracking-widest">Video Showcase</span>
            <div className="w-12 h-px bg-white/20"></div>
          </div>
        </div>
      </section>

      {/* Services Tabs - Technical Redesign */}
      <section id="sluzby" className="py-32 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4 italic text-white/5">Naše Služby</h2>
            <div className="inline-block relative">
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">Starostlivosť o detaily</h2>
              <div className="absolute -bottom-4 left-0 right-0 h-1 bg-blue-600"></div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 flex flex-col gap-4">
               {SERVICES.map((s, idx) => (
                 <button 
                  key={s.id}
                  onClick={() => setActiveService(idx)}
                  className={`text-left p-6 rounded-2xl transition-all border ${activeService === idx ? "bg-blue-600 border-blue-600 shadow-xl" : "bg-white/5 border-white/5 hover:bg-white/10"}`}
                 >
                   <div className="flex items-center gap-4">
                     <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${activeService === idx ? "bg-white text-blue-600" : "bg-blue-600/20 text-blue-500"}`}>
                        <s.icon size={24} />
                     </div>
                     <div>
                       <h4 className="text-sm font-bold uppercase tracking-widest">{s.title}</h4>
                       <p className={`text-[10px] mt-1 uppercase font-bold tracking-widest ${activeService === idx ? "text-white/70" : "text-white/30"}`}>{s.price}</p>
                     </div>
                   </div>
                 </button>
               ))}
            </div>

            <div className="lg:col-span-8 bg-[#0a0c10] border border-white/5 rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
               <AnimatePresence mode="wait">
                 <motion.div
                   key={activeService}
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -20 }}
                   className="relative z-10"
                 >
                   <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8">{SERVICES[activeService].title}</h3>
                   <p className="text-lg text-white/50 leading-relaxed mb-10 max-w-xl">
                     {SERVICES[activeService].description}
                   </p>
                   
                   <div className="grid md:grid-cols-2 gap-6 mb-12">
                     {SERVICES[activeService].features.map(f => (
                       <div key={f} className="flex items-center gap-3">
                         <div className="w-6 h-6 rounded-full bg-blue-600/20 flex items-center justify-center">
                           <CheckCircle2 size={14} className="text-blue-500" />
                         </div>
                         <span className="text-sm font-medium uppercase tracking-wider text-white/80">{f}</span>
                       </div>
                     ))}
                   </div>

                   <button 
                    onClick={() => scrollTo('kontakt')}
                    className="px-10 py-5 bg-white text-black font-black uppercase tracking-[0.2em] text-[10px] rounded-full hover:bg-blue-600 hover:text-white transition-all"
                   >
                     Mám záujem o túto službu
                   </button>
                 </motion.div>
               </AnimatePresence>
               <div className="absolute top-0 right-0 p-20 opacity-[0.03]">
                 {activeService === 0 && <ShieldCheck size={300} />}
                 {activeService === 1 && <Sparkle size={300} />}
                 {activeService === 2 && <Droplets size={300} />}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vertical Video Showcase - REFACTORED */}
      <section className="py-32 bg-[#0a0c10] relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 text-blue-500 mb-6">
                <div className="w-12 h-px bg-blue-600"></div>
                <span className="text-[10px] font-black uppercase tracking-[0.4em]">Detail v pohybe</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 italic leading-[0.9]">
                Naša práca <br />v pohybe
              </h2>
              <p className="max-w-md text-white/40 leading-relaxed mb-10 font-medium">
                Sledujte precízny proces aplikácie ochrannej fólie. Každý pohyb je výsledkom rokov skúseností a snahy o absolútnu dokonalosť.
              </p>
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4 group cursor-pointer" onClick={() => scrollTo('sluzby')}>
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-600 transition-all">
                    <ArrowRight size={18} />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest transition-colors group-hover:text-blue-500">Zistiť viac o PPF</span>
                </div>
                <div className="pt-8 border-t border-white/5 flex gap-8">
                   <a href="#" className="text-sm font-black uppercase tracking-widest text-white/30 hover:text-blue-500 transition-colors">Instagram</a>
                   <a href="#" className="text-sm font-black uppercase tracking-widest text-white/30 hover:text-blue-500 transition-colors">Facebook</a>
                </div>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative w-full max-w-[400px] aspect-[9/16] bg-neutral-900 rounded-[3rem] overflow-hidden shadow-[0_0_50px_rgba(37,99,235,0.2)] border border-white/10"
              >
                <YouTubeEmbed videoId={VERTICAL_VIDEOS[0].id} />
                <div className="absolute inset-0 border-[16px] border-[#0a0c10] rounded-[3rem] pointer-events-none"></div>
                <div className="absolute top-8 left-8 pointer-events-none">
                   <div className="px-4 py-1.5 bg-blue-600 rounded-full text-[9px] font-black uppercase tracking-widest text-white shadow-lg">CARSPA REEL</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* Background Decorative Text */}
        <div className="absolute top-1/2 right-4 -translate-y-1/2 text-[15rem] font-black text-white/[0.02] leading-none select-none pointer-events-none whitespace-nowrap lg:block hidden">
          QUALITY
        </div>
      </section>

      {/* Story Section - "Od garáže po ateliér" */}
      <section id="pribeh" className="py-32 bg-white text-black overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
               <div className="grid grid-cols-2 gap-4">
                 <div className="aspect-[3/4] bg-neutral-200 rounded-3xl overflow-hidden shadow-2xl translate-y-12">
                    <img src="https://i.ibb.co/bRC1Hf69/571-CBE16-AAC4-46-F5-B686-99-E159660-E4-C.png" className="w-full h-full object-cover" alt="CarSpa Studio Image 1" referrerPolicy="no-referrer" />
                 </div>
                 <div className="aspect-[3/4] bg-neutral-100 rounded-3xl overflow-hidden shadow-2xl">
                    <img src="https://i.ibb.co/GfbjNk2C/A88826-F6-01-E0-4-CBE-A219-801-B1-D618-BCB.png" className="w-full h-full object-cover" alt="CarSpa Studio Image 2" referrerPolicy="no-referrer" />
                 </div>
               </div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-blue-600 rounded-full flex flex-col items-center justify-center text-white p-6 shadow-2xl group cursor-default">
                  <span className="text-[10px] font-black uppercase tracking-widest mb-1 text-center">Založené v roku</span>
                  <span className="text-4xl font-black">2015</span>
                  <div className="h-px w-8 bg-white/40 mt-2"></div>
               </div>
            </div>

            <div>
              <div className="flex items-center gap-3 text-blue-600 mb-6 italic">
                <Clock size={20} />
                <span className="text-xs font-black uppercase tracking-widest">Náš Príbeh</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-[0.9]">
                Od Garáže po <br /><span className="text-blue-600">Moderný Ateliér</span>
              </h2>
              <div className="space-y-8">
                 <div className="flex gap-8 group">
                   <div className="flex flex-col items-center">
                     <div className="w-3 h-3 rounded-full bg-blue-600 mb-2"></div>
                     <div className="w-px h-full bg-neutral-200 group-hover:bg-blue-600/30 transition-colors"></div>
                   </div>
                   <div className="pb-10">
                      <h4 className="text-lg font-black uppercase tracking-tight mb-2 italic underline decoration-blue-600 decoration-4 underline-offset-4">2015 - Začiatok v 15m²</h4>
                      <p className="text-neutral-500 leading-relaxed text-base font-medium max-w-lg">
                        Všetko to začalo v malej betónovej garáži na ulici. Len ja, pár čistiacich prostriedkov a nekonečná vášeň pre dokonalý lesk. Boli to časy, kedy som sa učil na vlastných chybách a budoval základy toho, čo je dnes CarSpa.
                      </p>
                   </div>
                 </div>

                 <div className="flex gap-8 group">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full border-2 border-blue-600 bg-white mb-2"></div>
                      <div className="w-px h-full bg-neutral-200 group-hover:bg-blue-600/30 transition-colors"></div>
                    </div>
                    <div className="pb-10">
                       <h4 className="text-lg font-black uppercase tracking-tight mb-2">Prvý Ateliér v Bratislave</h4>
                       <p className="text-neutral-500 leading-relaxed text-base font-medium max-w-lg">
                         Vášeň začala prinášať výsledky. Klienti nás hľadali kvôli prístupu, ktorý nikde inde nedostali. CarSpa našla svoj prvý domov v Bratislave, kde sme posunuli úroveň detailingu na profesionálnu úroveň.
                       </p>
                    </div>
                 </div>

                 <div className="flex gap-8 group">
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 rounded-full bg-blue-600 animate-pulse"></div>
                    </div>
                    <div>
                       <h4 className="text-lg font-black uppercase tracking-tight mb-2 text-blue-600">Súčasnosť - Rovinka</h4>
                       <p className="text-neutral-700 leading-relaxed text-base font-black max-w-lg">
                         Dnes pôsobíme v nových, moderných priestoroch v Rovinke. Máme technológie a prostredie, ktoré nám umožňujú venovať každému autu 100% pozornosť, akú si zaslúži.
                       </p>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Grid layout */}
      <section id="kontakt" className="py-32 px-6 bg-[#05070a]">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-[1fr_400px] gap-20">
          <div>
            <div className="flex items-center gap-4 text-blue-600 mb-8 italic">
              <span className="text-[10px] font-black uppercase tracking-[0.5em]">Rezervácie & Info</span>
              <div className="h-px flex-1 bg-white/10"></div>
            </div>
            <h2 className="text-7xl md:text-9xl font-black uppercase tracking-tighter leading-[0.8] mb-16">
              Vaše auto <br />
              si to <span className="text-blue-600">Zaslúži.</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-12">
               <div>
                 <div className="text-[10px] uppercase font-bold text-white/30 tracking-[0.3em] mb-4">Lokalita</div>
                 <h4 className="text-2xl font-bold uppercase mb-2">900 42 Rovinka</h4>
                 <p className="text-white/40 text-sm italic">Slovenská Republika</p>
                 <button className="mt-6 flex items-center gap-2 text-blue-500 text-[10px] font-black uppercase tracking-widest hover:translate-x-2 transition-transform">
                   Otvoriť v mapách <ChevronRight size={14} />
                 </button>
               </div>
               <div>
                  <div className="text-[10px] uppercase font-bold text-white/30 tracking-[0.3em] mb-4">Kontaktujte nás</div>
                  <a href="tel:0948333323" className="text-3xl md:text-4xl font-black hover:text-blue-500 transition-colors">0948 333 323</a>
                  <div className="mt-6 flex gap-6">
                    <a href="#" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors">Instagram</a>
                    <a href="#" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors">Facebook</a>
                  </div>
               </div>
            </div>
          </div>

          <div className="bg-white text-black rounded-[3rem] p-10 md:p-12 shadow-2xl relative overflow-hidden flex flex-col justify-between">
            <div className="relative z-10">
              <h3 className="text-3xl font-black uppercase tracking-tighter mb-6 leading-none">Začnime <br />premenu</h3>
              <p className="text-sm text-neutral-500 mb-10 font-medium">Napíšte nám základné info a mi sa vám ozveme s návrhom termínu.</p>
              
              <form className="space-y-4">
                <input type="text" placeholder="Vaše Meno" className="w-full border-b border-neutral-200 py-3 text-sm focus:border-blue-600 outline-none transition-all placeholder:text-neutral-300" />
                <input type="text" placeholder="Model Vozidla" className="w-full border-b border-neutral-200 py-3 text-sm focus:border-blue-600 outline-none transition-all placeholder:text-neutral-300" />
                <select className="w-full border-b border-neutral-200 py-3 text-sm focus:border-blue-600 outline-none transition-all text-neutral-400 bg-transparent">
                  <option>Vyberte Službu</option>
                  <option>PPF Fólie</option>
                  <option>Keramika & Leštenie</option>
                  <option>Detailné Umývanie</option>
                </select>
                <div className="pt-10">
                  <button className="w-full py-5 bg-black text-white font-black uppercase tracking-widest text-[10px] rounded-full hover:bg-blue-600 transition-all flex items-center justify-center gap-4 group" type="button">
                    Odoslať dopyt <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </form>
            </div>
            
            <div className="absolute top-0 right-0 p-12 text-neutral-100 -z-0 pointer-events-none">
              <Sparkle size={150} />
            </div>
          </div>
        </div>
      </section>

      {/* Industrial Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-4">
             <img 
               src="https://i.ibb.co/CKpfbV5k/image-7.png" 
               alt="CarSpa Logo" 
               className="h-8 w-auto object-contain opacity-50 hover:opacity-100 transition-opacity" 
               referrerPolicy="no-referrer"
             />
             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/50">Detailing Studio Rovinka</p>
          </div>
          <div className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] italic">
             Quality is not an act, it is a habit. Since 2015.
          </div>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
             <span>© {new Date().getFullYear()}</span>
             <a href="#" className="hover:text-blue-500 transition-colors uppercase font-black">GDPR</a>
             <a href="#" className="hover:text-blue-500 transition-colors uppercase font-black">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
