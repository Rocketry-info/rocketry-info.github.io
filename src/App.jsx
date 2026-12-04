import { useState, useEffect } from 'react';

const CAMERAS = [
  { id: 'nasa', name: 'NASA Live Spaceflight & Pad Broadcast', info: 'NASA+ / Official Spaceflight Feed (Embed-Enabled)', embed: 'https://youtube.com', link: 'https://youtube.com', preview: 'https://nasa.gov' },
  { id: 'rover2', name: 'Starbase Rover 2.0 Cam (OLP-1 & OLP-2)', info: 'LabPadre 24/7 Pad View • Starbase, Boca Chica, TX', embed: null, link: 'https://www.youtube.com/watch?v=tS2PHJmvJzo', preview: 'https://nasa.gov' },
  { id: 'sentinel', name: 'Starbase Sentinel Cam (Mega Bays)', info: 'LabPadre 24/7 Production & Stacking View', embed: null, link: 'https://www.youtube.com/watch?v=IQV0DlS1Ew0', preview: 'https://nasa.gov' },
];

const ALERTS = [
  { id: 1, tag: 'FLIGHT 16', color: 'text-red-400 bg-red-500/15', title: 'Starship Flight 16 Window (NET Mid-Dec 2026)', desc: 'Ship 43 & Booster 23 targeting Orbital Launch Pad 2 at Starbase, TX.' },
  { id: 2, tag: 'ROAD CLOSURE', color: 'text-amber-300 bg-amber-500/15', title: 'Highway 4 & Boca Chica Beach Testing Advisory', desc: 'Intermittent closures expected 8 AM – 8 PM CT for Booster 23 cryo & static fire tests.' },
  { id: 3, tag: 'MILESTONE', color: 'text-emerald-400 bg-emerald-500/15', title: 'Flight 15 Historic Ship 42 Tower Catch', desc: 'First orbital Starship upper stage caught by Mechazilla chopsticks on Nov 13, 2026.' },
];

const PHOTOS = [
  { id: 1, title: 'Starship Launch Plume Seen from ISS', cam: 'ISS ORBITAL CAM // NASA', img: 'https://nasa.gov' },
  { id: 2, title: 'Starship Launch Plume & Booster Splashdown', cam: 'ISS TRACKING // NASA', img: 'https://nasa.gov' },
  { id: 3, title: 'SpaceX Launch Tower Integration at LC-39A', cam: 'KSC PAD CAM // NASA', img: 'https://nasa.gov' },
  { id: 4, title: 'Starship Super Heavy Liftoff Telemetry', cam: 'PAD REMOTE // SPACEX/NASA', img: 'https://nasa.gov' },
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
            <p className="text-xs text-slate-400">SpaceX Starship V3 • Starbase Cameras, Alerts & NASA Imagery</p>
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
              </div>
            </div>
            <div className="aspect-video bg-black relative">
              {cam.embed ? (
                <iframe key={cam.id} src={cam.embed} title={cam.name} className="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              ) : (
                <div className="w-full h-full relative flex flex-col items-center justify-center text-center p-6">
                  <img src={cam.preview} alt={cam.name} className="absolute inset-0 w-full h-full object-cover opacity-40" />
                  <div className="relative z-10 max-w-md bg-slate-950/85 border border-slate-700 p-5 rounded-2xl">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-red-400">24/7 Live Starbase Feed</span>
                    <h4 className="text-lg font-bold text-white mt-1">{cam.name}</h4>
                    <p className="text-xs text-slate-300 mt-1 mb-4">This camera restricts third-party iframe embeds—click below to open the live 24/7 stream directly.</p>
                    <a href={cam.link} target="_blank" rel="noreferrer" className="inline-block bg-red-600 hover:bg-red-500 text-white font-bold text-xs px-5 py-2.5 rounded-lg">
                      Watch Live Stream ↗
                    </a>
                  </div>
                </div>
              )}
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
          <h3 className="text-lg font-bold mb-4">📸 NASA & SpaceX Starship Imagery</h3>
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
