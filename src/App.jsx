import { useState, useEffect } from 'react';

const CAMERAS = [
  { id: 'rover2', name: 'Starbase Rover 2.0 Cam', info: 'OLP-1 & OLP-2 // 24/7 Pad View', embed: 'https://youtube-nocookie.com', link: 'https://www.youtube.com/watch?v=tS2PHJmvJzo' },
  { id: 'sentinel', name: 'Starbase Sentinel Cam', info: 'Build Site & Mega Bays // 24/7', embed: 'https://youtube-nocookie.com', link: 'https://www.youtube.com/watch?v=IQV0DlS1Ew0' },
  { id: 'sapphire', name: 'Starbase Sapphire Cam', info: 'Boca Chica Beach & Launch Complex', embed: 'https://youtube-nocookie.com', link: 'https://www.youtube.com/watch?v=WLyUCY2lh0M' },
];

const ALERTS = [
  { id: 1, tag: 'FLIGHT 16', color: 'text-red-400 bg-red-500/15', title: 'Starship Flight 16 Window (NET Mid-Dec 2026)', desc: 'Ship 43 & Booster 23 targeting Orbital Launch Pad 2 at Starbase, TX.' },
  { id: 2, tag: 'ROAD CLOSURE', color: 'text-amber-300 bg-amber-500/15', title: 'Highway 4 & Boca Chica Beach Testing Advisory', desc: 'Intermittent closures expected 8 AM – 8 PM CT for Booster 23 cryo & static fire tests.' },
  { id: 3, tag: 'MILESTONE', color: 'text-emerald-400 bg-emerald-500/15', title: 'Flight 15 Historic Ship 42 Tower Catch', desc: 'First orbital Starship upper stage caught by Mechazilla chopsticks on Nov 13, 2026.' },
];

const PHOTOS = [
  { id: 1, title: 'Starship Full Stack at Starbase', cam: 'PAD CAM 01', img: 'https://wikimedia.org' },
  { id: 2, title: 'Starship Prototype Mk1 Nosecone', cam: 'BUILD SITE CAM', img: 'https://wikimedia.org' },
  { id: 3, title: 'Starship SN5 Crane Lift', cam: 'HIGH BAY CAM', img: 'https://wikimedia.org' },
  { id: 4, title: 'Starship Deep Space Concept', cam: 'MISSION RENDER', img: 'https://wikimedia.org' },
];

export default function App() {
  const [cam, setCam] = useState(CAMERAS[0]);
  const [armed, setArmed] = useState(false);
  const [zoom, setZoom] = useState(null);
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const end = new Date('2026-12-16T22:45:00Z').getTime();
    const id = setInterval(() => {
      const diff = Math.max(0, end - Date.now());
      setT({ d: Math.floor(diff / 86400000), h: Math.floor((diff / 3600000) % 24), m: Math.floor((diff / 60000) % 60), s: Math.floor((diff / 1000) % 60) });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen bg-[#07090f] text-slate-100">
      <header className="bg-[#0b0f19] border-b border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🚀</span>
          <div>
            <h1 className="font-bold text-lg tracking-wider uppercase">Starship Mission Control</h1>
            <p className="text-xs text-slate-400">SpaceX Starship V3 • Starbase Cameras, Alerts & Imagery</p>
          </div>
        </div>
        <button onClick={() => setArmed(!armed)} className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${armed ? 'bg-emerald-600 text-white' : 'bg-sky-500 text-slate-950'}`}>
          {armed ? '🔔 Flight 16 Alerts Armed' : '🔔 Arm Flight 16 Alerts'}
        </button>
      </header>

      <main className="max-w-6xl mx-auto p-6 space-y-8">
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-sky-400">Next Launch // Flight 16</span>
            <h2 className="text-2xl font-extrabold mt-1">Booster 23 + Ship 43 (Starship V3)</h2>
            <p className="text-sm text-slate-400 mt-1">Orbital Launch Pad 2 • Starbase, Boca Chica, TX</p>
          </div>
          <div className="grid grid-cols-4 gap-3 text-center">
            {[['DAYS', t.d], ['HRS', t.h], ['MIN', t.m], ['SEC', t.s]].map(([lbl, val]) => (
              <div key={lbl} className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-3">
                <div className="text-2xl font-mono font-bold">{String(val).padStart(2, '0')}</div>
                <div className="text-[10px] text-slate-500 mt-1">{lbl}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-bold text-sm flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />{cam.name}</h3>
                <p className="text-xs text-slate-400 font-mono">{cam.info}</p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {CAMERAS.map((c, i) => (
                  <button key={c.id} onClick={() => setCam(c)} className={`px-3 py-1 rounded text-xs font-bold cursor-pointer ${cam.id === c.id ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300'}`}>
                    CAM 0{i + 1}
                  </button>
                ))}
                <a href={cam.link} target="_blank" rel="noreferrer" className="px-2.5 py-1 rounded text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-sky-400">
                  Open ↗
                </a>
              </div>
            </div>
            <div className="aspect-video bg-black">
              <iframe key={cam.id} src={cam.embed} title={cam.name} className="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
            <h3 className="font-bold text-white">🚨 Starbase & Flight Alerts</h3>
            {ALERTS.map((a) => (
              <div key={a.id} className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${a.color}`}>{a.tag}</span>
                <h4 className="text-sm font-semibold mt-1.5">{a.title}</h4>
                <p className="text-xs text-slate-400 mt-1">{a.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold mb-4">📸 Starship & Starbase Imagery</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PHOTOS.map((p) => (
              <div key={p.id} onClick={() => setZoom(p)} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden cursor-pointer hover:border-sky-500 transition">
                <img src={p.img} alt={p.title} className="w-full h-44 object-cover bg-slate-950" />
                <div className="p-3">
                  <span className="text-[10px] font-mono text-sky-400">{p.cam}</span>
                  <h4 className="text-sm font-semibold mt-0.5">{p.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {zoom && (
        <div onClick={() => setZoom(null)} className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-50">
          <div className="max-w-3xl bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden">
            <img src={zoom.img} alt={zoom.title} className="w-full max-h-[75vh] object-contain bg-black" />
            <div className="p-4 flex justify-between items-center">
              <span className="font-bold">{zoom.title}</span>
              <button onClick={() => setZoom(null)} className="px-3 py-1 bg-slate-800 rounded text-xs">Close ✕</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
