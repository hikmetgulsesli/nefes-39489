// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Ayarlar
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface AyarlarProps {}

export function Ayarlar(_props: AyarlarProps) {
  return (
    <>
      {/*  Background Decorative Glows  */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/5 blur-[120px] rounded-full pointer-events-none"></div>
      {/*  Main Content Canvas (Behind Modal)  */}
      <div className="absolute inset-0 z-0 flex flex-col items-center justify-center opacity-20 select-none">
      <h1 className="font-headline text-8xl font-extrabold tracking-tighter text-primary/20">Nefes</h1>
      <p className="font-body text-xl text-on-surface-variant">Huzura Odaklanın</p>
      </div>
      {/*  Modal Overlay Backdrop  */}
      <div className="fixed inset-0 bg-surface-dim/80 backdrop-blur-sm z-40"></div>
      {/*  Settings Modal Container  */}
      <main className="relative z-50 w-full max-w-2xl transform transition-all duration-300">
      <div className="glass-panel ethereal-glow rounded-[2rem] overflow-hidden border border-outline-variant/10">
      {/*  Modal Header  */}
      <header className="px-8 pt-10 pb-6 flex justify-between items-start">
      <div>
      <h2 className="font-headline text-3xl font-bold tracking-tight text-primary">Ayarlar</h2>
      <p className="text-on-surface-variant font-light mt-1">Nefes-39489 Deneyimini Kişiselleştirin</p>
      </div>
      <button className="p-2 rounded-full hover:bg-white/5 transition-colors group">
      <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">close</span>
      </button>
      </header>
      {/*  Modal Content  */}
      <div className="px-8 pb-10 space-y-12">
      {/*  Audio Section  */}
      <section className="space-y-6">
      <div className="flex items-center gap-3">
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>volume_up</span>
      <h3 className="font-headline text-lg font-semibold text-on-surface">Ses Deneyimi</h3>
      </div>
      <div className="bg-surface-container-high/40 p-6 rounded-2xl flex items-center justify-between transition-all hover:bg-surface-container-high/60">
      <div className="space-y-1">
      <span className="block font-medium text-on-surface">Ses Efektleri</span>
      <span className="text-sm text-on-surface-variant">Nefes alma/verme sinyalleri için sesli uyarılar.</span>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
      <input className="sr-only peer" type="checkbox"/>
      <div className="w-14 h-7 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[4px] after:bg-on-surface-variant peer-checked:after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-gradient-to-br peer-checked:from-primary peer-checked:to-primary-container"></div>
      </label>
      </div>
      </section>
      {/*  Exercise Preferences Section  */}
      <section className="space-y-6">
      <div className="flex items-center gap-3">
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>shutter_speed</span>
      <h3 className="font-headline text-lg font-semibold text-on-surface">Egzersiz Tercihleri</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/*  Technique Selection  */}
      <div className="space-y-3">
      <label className="text-sm font-medium text-on-surface-variant px-1">Varsayılan Teknik</label>
      <div className="flex flex-col gap-2">
      <label className="group cursor-pointer">
      <input className="hidden peer" name="technique" type="radio" defaultChecked/>
      <div className="p-4 rounded-xl bg-surface-container-low border border-transparent peer-checked:border-primary/30 peer-checked:bg-primary/5 transition-all group-hover:bg-surface-container-high">
      <div className="flex items-center justify-between">
      <div>
      <span className="block font-semibold text-on-surface">4-4-4</span>
      <span className="text-xs text-on-surface-variant">Kutu Nefesi</span>
      </div>
      <div className="w-4 h-4 rounded-full border-2 border-outline-variant peer-checked:group-[]:border-primary peer-checked:group-[]:bg-primary flex items-center justify-center">
      <div className="w-1.5 h-1.5 rounded-full bg-surface hidden peer-checked:group-[]:block"></div>
      </div>
      </div>
      </div>
      </label>
      <label className="group cursor-pointer">
      <input className="hidden peer" name="technique" type="radio"/>
      <div className="p-4 rounded-xl bg-surface-container-low border border-transparent peer-checked:border-primary/30 peer-checked:bg-primary/5 transition-all group-hover:bg-surface-container-high">
      <div className="flex items-center justify-between">
      <div>
      <span className="block font-semibold text-on-surface">4-7-8</span>
      <span className="text-xs text-on-surface-variant">Rahatlatıcı Uyku</span>
      </div>
      <div className="w-4 h-4 rounded-full border-2 border-outline-variant peer-checked:group-[]:border-primary peer-checked:group-[]:bg-primary flex items-center justify-center">
      <div className="w-1.5 h-1.5 rounded-full bg-surface hidden peer-checked:group-[]:block"></div>
      </div>
      </div>
      </div>
      </label>
      </div>
      </div>
      {/*  Duration Selection  */}
      <div className="space-y-3">
      <label className="text-sm font-medium text-on-surface-variant px-1">Varsayılan Süre</label>
      <div className="bg-surface-container-high rounded-2xl p-2 flex flex-col gap-1">
      <button className="w-full text-left px-4 py-3 rounded-xl bg-primary/10 text-primary font-medium flex justify-between items-center transition-all">
                                          3 Dakika
                                          <span className="material-symbols-outlined text-sm">check</span>
      </button>
      <button className="w-full text-left px-4 py-3 rounded-xl text-on-surface-variant hover:bg-white/5 hover:text-on-surface transition-all">
                                          5 Dakika
                                      </button>
      <button className="w-full text-left px-4 py-3 rounded-xl text-on-surface-variant hover:bg-white/5 hover:text-on-surface transition-all">
                                          10 Dakika
                                      </button>
      </div>
      </div>
      </div>
      </section>
      {/*  Visual Assets  */}
      <div className="grid grid-cols-3 gap-4 h-24">
      <div className="rounded-2xl overflow-hidden opacity-40 hover:opacity-100 transition-opacity">
      <img className="w-full h-full object-cover" data-alt="Deep blue night sky with soft constellations and ethereal nebula wisps in calm dark atmosphere" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAz2g2QRFsTUhBswem-QOF0mKEB7IeBBubjnJILpekZ3asf0GB6zNpBqVx8WsH8i5xg4RMSxnVV2RjyhSYqSu_nIGt-5RR6WUxeaob56ayrIIJ-4-8HMkYxctpZyXZOwXZ-qTey5e8LC6RkmVqplKuJr8YDE-4jEiqhf9keChu-PMGOvvb-ehoz91_htTQLL20rnRR1UtPy8HoA7ccWug3bzL3TAvmoPukh69i1nzEcoIwfh5JSwInnmwXOtgzLdUP_71plQvASu9A"/>
      </div>
      <div className="rounded-2xl overflow-hidden opacity-40 hover:opacity-100 transition-opacity">
      <img className="w-full h-full object-cover" data-alt="Abstract smooth flowing silk texture in deep indigo and lavender tones with soft cinematic lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAr_a-ttnc39LH9RxD9OwMxzS5xWg0pAUWM5nJ9FOn6rou6VZhCdaojHMV8L4WLM1zsHLJc_5y6qlnA1zNWAn4Z52xJ7RvEy7hL75BkK_Td8u_yPv6Uo34RiSqBE2_4U72hwDANFpuc60cQTCnUKxwTSaf5vQ1ReZIofBOZ3NO6l0X2QZV7OLdNhD_i3LmrBFheWyZ7VfgjdXuOIEDKa871iMyDTUfmYXunuUbw6lSce36jupq6zeV-7Q1w50VdsJb8VuB_QwU8Yfw"/>
      </div>
      <div className="rounded-2xl overflow-hidden opacity-40 hover:opacity-100 transition-opacity">
      <img className="w-full h-full object-cover" data-alt="Blurred silhouette of person meditating in front of calm misty lake at dawn with cool blue tones" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlWEH4w1p_D3K60hSKPFAfbDkF10PpOuizDHZj7CKLs4E4QKOO6moROsS5VXF13PZOiWW9EqZt-Ek-hi87Se7eU99zAh9-KAjuWuT6U49-uRqH0NLdt2ownz6P5a6XXSk7DTki8T2ZspROeMk-oU7oNprpSxaXRH1y2Fw_Pf9PftA6sRbUHafue4sxzR213NwPI4mNBfJ88jGn2PVn0W1IG8HJ3FWA0-SliVWD8Y-wyYBmh5ZjilQAc2JJl3JUwDcuRtfDj35YCHw"/>
      </div>
      </div>
      {/*  Footer Actions  */}
      <footer className="pt-6 flex items-center justify-end gap-4">
      <button className="px-8 py-3 rounded-full font-medium text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-all duration-300">
                              Vazgeç
                          </button>
      <button className="px-10 py-3 rounded-full font-headline font-bold text-on-primary bg-gradient-to-br from-primary to-primary-container shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all duration-300">
                              Kaydet
                          </button>
      </footer>
      </div>
      </div>
      {/*  Semantic Branding Anchor  */}
      <div className="mt-8 text-center">
      <p className="font-headline font-bold tracking-[0.2em] text-indigo-200/40 text-sm uppercase">Nefes Digital Ether</p>
      </div>
      </main>
    </>
  );
}
