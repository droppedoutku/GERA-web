import { useMemo, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

type Lang = 'tr' | 'en';
type MachineType = 'milling' | 'boring' | 'punch' | 'press' | 'cmm';

type Machine = {
  id: number;
  type: MachineType;
  name: string;
  xyz: string;
  load: string;
  img: string;
  descTR: string;
  descEN: string;
  pdf?: string;
};

export default function App() {
  const [lang, setLang] = useState<Lang>('tr');
  const t = (tr: string, en: string) => (lang === 'tr' ? tr : en);
  const [machineFilter, setMachineFilter] = useState<string>('all');
  const [active, setActive] = useState<Machine | null>(null);
  const { scrollYProgress } = useScroll();
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const formAction = "#"; // TODO: Add Formspree endpoint

  const filters = [
    { id: 'all', tr: 'Tümü', en: 'All' },
    { id: 'milling', tr: 'Freze', en: 'Milling' },
    { id: 'boring', tr: 'Borverk', en: 'Boring Mill' },
    { id: 'punch', tr: 'Punch', en: 'Punch' },
    { id: 'press', tr: 'Pres', en: 'Press Brake' },
    { id: 'cmm', tr: 'CMM', en: 'CMM' },
  ];

  const machines: Machine[] = [
    { id: 1, type: 'milling', name: 'SCHIESS 3+2 Axis', xyz: '6100×3100×1500 mm', load: '45 t', img: 'https://images.unsplash.com/photo-1581091014534-16c8bd733a5e?q=80&w=1600&auto=format&fit=crop', descTR: 'Büyük gövdelerde yüksek talaş kaldırma ve hassasiyet.', descEN: 'High MRR and precision for large housings.' },
    { id: 2, type: 'milling', name: 'HARTFORD 1 (3+2 Axis)', xyz: '5000×2700×1500 mm', load: '15 t', img: 'https://images.unsplash.com/photo-1581091870622-7c61f95c6a06?q=80&w=1600&auto=format&fit=crop', descTR: '3+2 eksen işleme, kalıp ve aparat üretimi.', descEN: '3+2 axis machining for molds and fixtures.' },
    { id: 3, type: 'milling', name: 'HARTFORD 2 (3+2 Axis)', xyz: '4050×2100×1000 mm', load: '15 t', img: 'https://images.unsplash.com/photo-1581093588401-16ec9c44c89b?q=80&w=1600&auto=format&fit=crop', descTR: 'Orta-büyük parçalarda tekrarlanabilirlik.', descEN: 'Repeatable accuracy on medium-large parts.' },
    { id: 4, type: 'boring', name: 'DOOSAN DBC 160 HBM', xyz: '4000×2500×1600 + W:800 mm', load: '20 t', img: 'https://images.unsplash.com/photo-1542496658-e33a6d0b3c02?q=80&w=1600&auto=format&fit=crop', descTR: 'Borverk: derin delik, hassas yüzey ve referans delikleri.', descEN: 'HBM: deep holes, precision faces and reference bores.' },
    { id: 5, type: 'milling', name: 'MECOF 1 (3+2 Axis)', xyz: '4000×1250×2000 mm', load: '20 t', img: 'https://images.unsplash.com/photo-1581091011207-7a3d32d77b3c?q=80&w=1600&auto=format&fit=crop', descTR: 'Kalıp ve taşıyıcı parçalarda esneklik.', descEN: 'Flexible on molds and carriers.' },
    { id: 6, type: 'milling', name: 'MECOF 2 (3+2 Axis)', xyz: '10000×1700×1000 mm', load: '20 t', img: 'https://images.unsplash.com/photo-1593629718690-4b2ac8c3a5ca?q=80&w=1600&auto=format&fit=crop', descTR: 'Uzun strokta düzlemsellik ve paralellik.', descEN: 'Flatness and parallelism on long strokes.' },
    { id: 7, type: 'milling', name: 'MECOF 3 (3+2 Axis)', xyz: '10000×1700×1000 mm', load: '20 t', img: 'https://images.unsplash.com/photo-1606229365485-93a9f5a353a2?q=80&w=1600&auto=format&fit=crop', descTR: 'Büyük ebat seri işleme kabiliyeti.', descEN: 'Large-format series capability.' },
    { id: 8, type: 'punch', name: 'LVD PX-1530 Punch', xyz: '1524×3048 mm (1–4 mm)', load: 'Auto load/unload', img: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=1600&auto=format&fit=crop', descTR: 'Derin çekme, diş açma, form verme; otomatik besleme.', descEN: 'Deep drawing, tapping, forming; auto loading.' },
    { id: 9, type: 'press', name: 'LVD Press Brake', xyz: '4000 mm V-bed', load: '220–300 t', img: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1600&auto=format&fit=crop', descTR: '0.1 mm doğruluk (Easy Form) ile büküm.', descEN: '0.1 mm accuracy bending (Easy Form).' },
    { id: 10, type: 'cmm', name: 'DEA Alpha 3D CMM', xyz: 'X=5000 Y=2000 Z=1500', load: '—', img: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop', descTR: 'PC-DMIS CAD++ ile raporlanabilir ölçüm.', descEN: 'PC-DMIS CAD++ measurable reports.' },
  ];

  const filtered = useMemo(() => (machineFilter === 'all' ? machines : machines.filter(m => m.type === machineFilter)), [machineFilter]);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* NAV */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-4">
          <div className="flex items-center gap-3 font-semibold">
            <div className="w-8 h-8 rounded-xl bg-sky-600" />
            <span>Gera Makina</span>
          </div>
          <nav className="ml-auto hidden md:flex items-center gap-6 text-sm">
            <a href="#home" className="hover:text-sky-700">{t('Ana Sayfa','Home')}</a>
            <a href="#services" className="hover:text-sky-700">{t('Hizmetler','Services')}</a>
            <a href="#machines" className="hover:text-sky-700">{t('Tezgah Parkuru','Machine Park')}</a>
            <a href="#invest" className="hover:text-sky-700">{t('Yatırımlar','Investments')}</a>
            <a href="#refs" className="hover:text-sky-700">{t('Referanslar & Sertifikalar','References & Certifications')}</a>
            <a href="#contact" className="hover:text-sky-700">{t('İletişim','Contact')}</a>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={()=>setLang('tr')} className={`px-2 py-1 rounded ${lang==='tr'?'bg-slate-900 text-white':'hover:bg-slate-100'}`}>TR</button>
            <button onClick={()=>setLang('en')} className={`px-2 py-1 rounded ${lang==='en'?'bg-slate-900 text-white':'hover:bg-slate-100'}`}>EN</button>
            <a href="#contact" className="hidden sm:inline-flex px-3 py-2 rounded-xl bg-sky-600 text-white text-sm shadow hover:bg-sky-700">{t('Teklif Al','Get a Quote')}</a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <motion.div style={{ y: yParallax }} className="absolute inset-0 -z-10">
          <img src="https://images.unsplash.com/photo-1551836022-4c4c79ecde51?q=80&w=2000&auto=format&fit=crop" alt="hero" className="w-full h-full object-cover"/>
        </motion.div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/40 via-black/20 to-white" />
        <div className="mx-auto max-w-7xl px-4 py-24 md:py-36">
          <motion.h1 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.6}} className="text-white drop-shadow text-4xl md:text-6xl font-extrabold tracking-tight">
            {t('İnovatif Çözümler, Hassas Sonuçlar.','Innovative Solutions, Precise Results.')}
          </motion.h1>
          <motion.p initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} transition={{delay:.1,duration:.6}} className="mt-4 max-w-2xl text-white/90 text-lg">
            {t('Ağır ve hassas parçalar için CNC işleme, kaynaklı imalat, yüzey işlem ve ölçüm çözümlerini tek çatı altında sunuyoruz.','Integrated CNC machining, welding, surface treatment and metrology for heavy and precision parts.')}
          </motion.p>
          <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} transition={{delay:.2,duration:.6}} className="mt-8 flex gap-3">
            <a href="#services" className="px-5 py-3 rounded-2xl bg-white text-slate-900 font-semibold shadow hover:shadow-md">{t('Hizmetler','Services')}</a>
            <a href="#contact" className="px-5 py-3 rounded-2xl bg-sky-600 text-white font-semibold shadow hover:bg-sky-700">{t('Teklif Al','Get a Quote')}</a>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-bold">{t('Hizmetler','Services')}</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { titleTR:'Talaşlı İmalat', titleEN:'CNC Machining', pointsTR:['3+2 eksen büyük ebat','45 tona kadar yük','DEA CMM doğrulama'], pointsEN:['3+2 axis large-format','Up to 45 t load','DEA CMM verification'], icon:'⚙️' },
              { titleTR:'Kaynaklı İmalat', titleEN:'Welding Fabrication', pointsTR:['EXC3 çelik konstrüksiyon','MIG/MAG & lazer','Düzeltme presleri 200–400 t'], pointsEN:['EXC3 structural steel','MIG/MAG & laser','Straightening 200–400 t'], icon:'🧰' },
              { titleTR:'Yüzey İşlem', titleEN:'Surface Treatment', pointsTR:['Kumlama & yaş boya','Toz boya 2500×6000×2220','Konveyörlü hat'], pointsEN:['Sandblast & wet paint','Powder 2500×6000×2220','Conveyor line'], icon:'🎨' },
              { titleTR:'Ölçüm & Kalite', titleEN:'Metrology & QC', pointsTR:['DEA Alpha 3D CMM','FARO Laser Tracker & Quantum S','PC-DMIS CAD++'], pointsEN:['DEA Alpha 3D CMM','FARO Laser Tracker & Quantum S','PC-DMIS CAD++'], icon:'📏' },
            ].map((c,i)=> (
              <motion.div key={i} initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5, delay:i*0.05}} className="rounded-2xl border border-slate-200 p-5 bg-white shadow-sm hover:shadow-md">
                <div className="text-2xl">{c.icon}</div>
                <h3 className="mt-3 font-semibold text-lg">{t(c.titleTR, c.titleEN)}</h3>
                <ul className="mt-3 space-y-1 text-sm text-slate-600 list-disc list-inside">
                  {(lang==='tr'?c.pointsTR:c.pointsEN).map((p,j)=>(<li key={j}>{p}</li>))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MACHINE PARK */}
      <section id="machines" className="py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="text-3xl font-bold">{t('Tezgah Parkuru','Machine Park')}</h2>
            <div className="ml-auto flex gap-2">
              {filters.map(f => (
                <button key={f.id} onClick={()=>setMachineFilter(f.id)} className={`px-3 py-1 rounded-full border text-sm ${machineFilter===f.id?'bg-slate-900 text-white':'bg-white hover:bg-slate-100'}`}>
                  {t(f.tr,f.en)}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(m => (
              <motion.button key={m.id} onClick={()=>setActive(m)} initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="text-left rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md">
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-slate-100">
                  <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="mt-3 font-semibold">{m.name}</h3>
                <p className="text-sm text-slate-600">XYZ: {m.xyz}</p>
                <p className="text-sm text-slate-600">{t('Maks. Yük','Max Load')}: {m.load}</p>
                <p className="mt-2 text-sm text-slate-700">{t(m.descTR,m.descEN)}</p>
              </motion.button>
            ))}
          </div>
        </div>

        {active && (
          <div className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-4" onClick={()=>setActive(null)}>
            <motion.div onClick={(e)=>e.stopPropagation()} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:20}} className="max-w-3xl w-full rounded-2xl bg-white overflow-hidden">
              <div className="aspect-[16/9] bg-slate-100">
                <img src={active.img} alt={active.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-xl">{active.name}</h3>
                    <p className="text-sm text-slate-600">XYZ: {active.xyz} • {t('Maks. Yük','Max Load')}: {active.load}</p>
                  </div>
                  <button onClick={()=>setActive(null)} className="px-3 py-1 rounded-lg bg-slate-900 text-white">{t('Kapat','Close')}</button>
                </div>
                <p className="mt-3 text-slate-700 text-sm">{t(active.descTR, active.descEN)}</p>
                <div className="mt-4 flex gap-3 text-sm">
                  <a href="#contact" className="underline hover:no-underline">{t('Teklif Al','Get a Quote')}</a>
                  {active.pdf && <a href={active.pdf} target="_blank" rel="noreferrer" className="underline hover:no-underline">{t('Teknik Özellikler (PDF)','Specs (PDF)')}</a>}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </section>

      {/* INVESTMENTS */}
      <section id="invest" className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-bold">{t('Yatırımlar','Investments')}</h2>
          <div className="mt-6 grid lg:grid-cols-2 gap-6">
            {[{title:'LVD PX-1530 Punch', bulletsTR:['Hızlı çevrim, düşük hurda','Otomatik yükleme/boşaltma','Derin çekme, diş açma, form verme'], bulletsEN:['Fast cycles, less scrap','Auto load/unload','Deep drawing, tapping, forming']}, {title:'LVD Press Brake', bulletsTR:['4000 mm V-bed, 220–300 t','0.1 mm doğruluk (Easy Form)','Seri üretimde tekrarlanabilirlik'], bulletsEN:['4000 mm V-bed, 220–300 t','0.1 mm accuracy (Easy Form)','Repeatable precision in series']}].map((x,i)=> (
              <motion.div key={i} initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="rounded-2xl border border-slate-200 p-5 bg-white shadow-sm hover:shadow-md">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 grid place-items-center">🏭</div>
                  <h3 className="font-semibold text-lg">{x.title}</h3>
                </div>
                <ul className="mt-3 space-y-1 text-sm text-slate-600 list-disc list-inside">
                  {(lang==='tr'?x.bulletsTR:x.bulletsEN).map((b,j)=>(<li key={j}>{b}</li>))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTS */}
      <section id="refs" className="py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-bold">{t('Referanslar & Sertifikalar','References & Certifications')}</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: 'ISO 9001:2015 (Bureau Veritas)', img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop' },
              { title: 'EN 1090-1/2:2018 EXC3', img: 'https://images.unsplash.com/photo-1581091012184-7c610f8b4d34?q=80&w=1600&auto=format&fit=crop' },
              { title: 'TS EN ISO 3834-2', img: 'https://images.unsplash.com/photo-1562813733-b31f71025d54?q=80&w=1600&auto=format&fit=crop' },
              { title: 'CE ZA.3.2 & ZA.3.4', img: 'https://images.unsplash.com/photo-1581092928185-4f2a7f2c1a68?q=80&w=1600&auto=format&fit=crop' },
            ].map((c,i)=>(
              <motion.div key={i} initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md">
                <div className="aspect-[16/10] bg-slate-100">
                  <img src={c.img} alt={c.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-4 text-slate-700 text-sm">{c.title}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-3xl font-bold">{t('İletişim','Contact')}</h2>
            <p className="mt-2 text-slate-600">{t('Projenizi bizimle paylaşın, 48 saat içinde dönüş yapalım.','Share your project, we will respond within 48 hours.')}</p>
            <form action={formAction} method="POST" className="mt-6 grid grid-cols-2 gap-4">
              <input name="name" required placeholder={t('Ad Soyad','Full Name')} className="col-span-2 md:col-span-1 input" />
              <input name="email" required type="email" placeholder={t('E-posta','Email')} className="col-span-2 md:col-span-1 input" />
              <input name="phone" placeholder={t('Telefon','Phone')} className="col-span-2 md:col-span-1 input" />
              <input name="company" placeholder={t('Şirket','Company')} className="col-span-2 md:col-span-1 input" />
              <textarea name="message" required placeholder={t('Proje Açıklaması','Project Description')} className="col-span-2 input h-32" />
              <input name="file" type="file" className="col-span-2" />
              <div className="col-span-2 flex items-center gap-2 text-sm">
                <input id="kvkk" type="checkbox" required />
                <label htmlFor="kvkk">{t('KVKK metnini okudum ve onaylıyorum.','I have read and accept the privacy policy.')}</label>
              </div>
              <button className="col-span-2 px-4 py-2 rounded-xl bg-sky-600 text-white shadow hover:bg-sky-700">{t('Gönder','Send')}</button>
            </form>
          </div>
          <div className="rounded-2xl bg-slate-100 aspect-[4/3] grid place-items-center text-slate-500">{t('Harita alanı','Map slot')}</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-slate-600 flex flex-wrap items-center gap-3">
          <div>© {new Date().getFullYear()} Gera Makina</div>
          <div className="ml-auto flex gap-4">
            <a href="#" className="hover:text-slate-900">LinkedIn</a>
            <a href="#" className="hover:text-slate-900">KVKK / Privacy</a>
          </div>
        </div>
      </footer>

      <a href="#contact" className="fixed bottom-4 right-4 px-4 py-3 rounded-2xl bg-sky-600 text-white shadow-lg hover:bg-sky-700">{t('Teklif Al','Get a Quote')}</a>

      <style>{`
        .input { @apply w-full rounded-xl border border-slate-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-sky-600; }
      `}</style>
    </div>
  );
}
