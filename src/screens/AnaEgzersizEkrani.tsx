// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Ana Egzersiz Ekranı
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface AnaEgzersizEkraniProps {}

export function AnaEgzersizEkrani(_props: AnaEgzersizEkraniProps) {
  return (
    <>
      {/*  TopNavBar  */}
      <nav className="fixed top-0 w-full flex justify-between items-center px-8 h-20 w-full z-50 bg-[#0b1326]/80 backdrop-blur-xl shadow-[0_10px_40px_-15px_rgba(192,193,255,0.08)]">
      <div className="text-2xl font-bold tracking-widest text-indigo-200 font-headline">Nefes</div>
      <div className="hidden md:flex items-center gap-8">
      <a className="text-indigo-200 font-bold font-manrope tracking-tight hover:text-indigo-200 transition-colors duration-300" href="#">Exercises</a>
      <a className="text-indigo-400/60 font-manrope tracking-tight hover:text-indigo-200 transition-colors duration-300" href="#">History</a>
      <a className="text-indigo-400/60 font-manrope tracking-tight hover:text-indigo-200 transition-colors duration-300" href="#">Profile</a>
      </div>
      <div className="flex items-center gap-4">
      <button className="p-2 text-indigo-300 hover:text-indigo-200 transition-colors duration-300">
      <span className="material-symbols-outlined" data-icon="settings">settings</span>
      </button>
      </div>
      </nav>
      {/*  SideNavBar (Desktop Only)  */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-[#0b1326] flex flex-col py-8 z-40 border-r border-white/5">
      <div className="px-8 mb-12">
      <div className="text-indigo-200 font-bold text-2xl font-headline">Nefes</div>
      <div className="text-indigo-400/40 text-xs font-light tracking-widest uppercase mt-1">Digital Ether</div>
      </div>
      <nav className="flex flex-col gap-2 px-4">
      <a className="flex items-center gap-4 px-4 py-3 text-indigo-200 bg-indigo-500/10 rounded-r-full font-manrope font-light transition-colors duration-300" href="#">
      <span className="material-symbols-outlined" data-icon="air">air</span>
      <span>Exercises</span>
      </a>
      <a className="flex items-center gap-4 px-4 py-3 text-indigo-400/40 hover:bg-white/5 rounded-r-full font-manrope font-light transition-colors duration-300" href="#">
      <span className="material-symbols-outlined" data-icon="history">history</span>
      <span>History</span>
      </a>
      <a className="flex items-center gap-4 px-4 py-3 text-indigo-400/40 hover:bg-white/5 rounded-r-full font-manrope font-light transition-colors duration-300" href="#">
      <span className="material-symbols-outlined" data-icon="person">person</span>
      <span>Profile</span>
      </a>
      </nav>
      </aside>
      <main className="lg:ml-64 pt-24 pb-12 px-6 min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/*  Background Ambient Glows  */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-secondary/10 rounded-full blur-[100px] -z-10"></div>
      {/*  Central Breathing Section  */}
      <div className="w-full max-w-2xl flex flex-col items-center">
      {/*  Session Stats Header  */}
      <div className="flex items-center gap-8 mb-12 opacity-80">
      <div className="text-center">
      <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant mb-1">Döngü</p>
      <p className="text-xl font-headline font-bold text-primary">04/10</p>
      </div>
      <div className="h-8 w-[1px] bg-outline-variant/30"></div>
      <div className="text-center">
      <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant mb-1">Kalan Süre</p>
      <p className="text-xl font-headline font-bold text-primary">03:42</p>
      </div>
      </div>
      {/*  The Breath Ring / Circle  */}
      <div className="relative flex items-center justify-center mb-16">
      {/*  Outer Pulse Ring  */}
      <div className="absolute w-[320px] h-[320px] rounded-full border border-primary/20 breathing-glow"></div>
      {/*  Interactive Circle  */}
      <div className="w-[260px] h-[260px] rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center relative z-10 transition-transform duration-[4000ms] ease-in-out">
      <div className="flex flex-col items-center">
      <span className="text-on-primary font-headline font-extrabold text-3xl tracking-widest">NEFES AL</span>
      <div className="mt-2 h-1 w-8 bg-on-primary/30 rounded-full"></div>
      </div>
      {/*  Internal Glass Layer  */}
      <div className="absolute inset-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm"></div>
      </div>
      {/*  Particle Decoration (Visual Breath)  */}
      <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-tertiary/20 blur-xl"></div>
      <div className="absolute -bottom-6 -left-8 w-16 h-16 rounded-full bg-secondary/20 blur-xl"></div>
      </div>
      {/*  Controls & Selectors Container  */}
      <div className="w-full space-y-10">
      {/*  Technique Selector  */}
      <div className="flex flex-col items-center">
      <h3 className="text-[11px] uppercase tracking-[0.3em] text-on-surface-variant mb-6 font-bold">Egzersiz Tekniği</h3>
      <div className="flex flex-wrap justify-center gap-3">
      <button className="px-6 py-3 rounded-full glass-panel border border-primary/40 text-primary font-medium text-sm transition-all duration-300 shadow-[0_0_15px_rgba(192,193,255,0.2)]">
                                  4-4-4 Kutu Nefesi
                              </button>
      <button className="px-6 py-3 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-colors duration-300 text-sm font-medium">
                                  4-7-8 Rahatlatıcı Nefes
                              </button>
      </div>
      </div>
      {/*  Duration Selector  */}
      <div className="flex flex-col items-center">
      <h3 className="text-[11px] uppercase tracking-[0.3em] text-on-surface-variant mb-6 font-bold">Süre</h3>
      <div className="flex gap-4">
      <button className="w-12 h-12 rounded-full flex items-center justify-center bg-surface-container-low text-on-surface-variant hover:text-primary transition-all text-sm font-headline">3</button>
      <button className="w-12 h-12 rounded-full flex items-center justify-center border border-primary/30 bg-primary/10 text-primary font-bold transition-all text-sm font-headline">5</button>
      <button className="w-12 h-12 rounded-full flex items-center justify-center bg-surface-container-low text-on-surface-variant hover:text-primary transition-all text-sm font-headline">10</button>
      </div>
      </div>
      {/*  Main Interaction Buttons  */}
      <div className="flex items-center justify-center gap-6 pt-4">
      <button className="group flex flex-col items-center gap-2">
      <div className="w-14 h-14 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant hover:text-primary transition-all duration-300">
      <span className="material-symbols-outlined text-3xl" data-icon="replay">replay</span>
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-60">Sıfırla</span>
      </button>
      <button className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-primary-container text-on-primary flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300 group">
      <span className="material-symbols-outlined text-5xl" data-icon="play_arrow" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>play_arrow</span>
      </button>
      <button className="group flex flex-col items-center gap-2">
      <div className="w-14 h-14 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant hover:text-primary transition-all duration-300">
      <span className="material-symbols-outlined text-3xl" data-icon="pause">pause</span>
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-60">Duraklat</span>
      </button>
      </div>
      </div>
      </div>
      {/*  Asymmetric Info Card (Contextual)  */}
      <div className="mt-20 w-full max-w-xl glass-panel p-8 rounded-3xl border border-white/5 self-start lg:ml-12 relative overflow-hidden">
      <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="relative z-10">
      <span className="text-tertiary text-[10px] font-extrabold tracking-[0.2em] uppercase">Teknik İpucu</span>
      <h4 className="text-xl font-headline font-bold text-indigo-100 mt-2">Kutu Nefesi (Box Breathing)</h4>
      <p className="text-on-surface-variant text-sm mt-3 leading-relaxed max-w-sm">
                          Donanma SEAL'leri tarafından odaklanmak için kullanılır. Otonom sinir sistemini dengeleyerek stresi anında düşürür.
                      </p>
      <div className="flex gap-4 mt-6">
      <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-container rounded-lg border border-white/5">
      <span className="material-symbols-outlined text-sm text-primary" data-icon="timer">timer</span>
      <span className="text-xs text-on-surface-variant">4s Döngü</span>
      </div>
      <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-container rounded-lg border border-white/5">
      <span className="material-symbols-outlined text-sm text-primary" data-icon="psychology">psychology</span>
      <span className="text-xs text-on-surface-variant">Derin Odak</span>
      </div>
      </div>
      </div>
      <img alt="Zen patterns" className="absolute -bottom-4 -right-4 w-32 h-32 opacity-20 rotate-12" data-alt="abstract peaceful smoke and ethereal light patterns on dark background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrspV2V1kG0WVmkS0bnD_kD36EemcwOngDIlZPwHWE_bWzZe9o_lRWe_nXVj54EWGlxrvtuKMT4Xc1v9YeyDZWTrIFsrcK2Y-OISECj0PTnmIQGXw84PF5U4j-YrCHvA2M7_jySuqprbLFH-n-uHAstOmFgEWxEFxZPpQHSJLKoVubC-y0pFagjyhWc7JqZElCeOfKh5ZO9YVzTJBOSaJAxRwa30d76nyJ0EBo2pvjcuEUtRkVtgm0XyGAIFrJ32x1LT8X2wg1OBU"/>
      </div>
      </main>
      {/*  BottomNavBar (Mobile Only)  */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-[#0b1326]/90 backdrop-blur-xl flex justify-around py-4 z-50">
      <button className="flex flex-col items-center gap-1 text-indigo-200">
      <span className="material-symbols-outlined" data-icon="air" data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}}>air</span>
      <span className="text-[10px] font-bold">Exercises</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-indigo-400/60">
      <span className="material-symbols-outlined" data-icon="history">history</span>
      <span className="text-[10px]">History</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-indigo-400/60">
      <span className="material-symbols-outlined" data-icon="person">person</span>
      <span className="text-[10px]">Profile</span>
      </button>
      </nav>
    </>
  );
}
