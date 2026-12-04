import { useState, useEffect, useRef } from 'react';

const CHANNELS = [
  { id: 'launch-sites', name: 'Launch Sites & Fields', icon: '📍', desc: 'Share flying fields, FAA waivers, sod farms, and club launch dates' },
  { id: 'general-rocketry', name: 'General Rocketry', icon: '🚀', desc: 'Talk low-power, mid-power, high-power, and spaceflight news' },
  { id: 'motors-recovery', name: 'Motors & Recovery', icon: '🔥', desc: 'Estes, AeroTech, Cesaroni, dual-deploy, and parachute sizing' },
  { id: 'build-logs', name: 'Build Logs & Help', icon: '🛠️', desc: 'Fin fillets, epoxy tips, OpenRocket sims, and flight reviews' },
];

const INITIAL_MESSAGES = {
  'launch-sites': [
    { id: 1, user: 'AeroTech_Sam', badge: 'L2 Cert', location: 'Oklahoma / Midwest', text: 'Anyone flying at the sod farm this Saturday? Winds look under 8 mph until noon—great window for high-altitude H and I flights.', time: '8:10 PM' },
    { id: 2, user: 'PadMaster_Jay', badge: 'RSO', location: 'Texas / Panhandle', text: 'Reminder to check local burn bans and grass height before heading out to dry fields this weekend!', time: '8:14 PM' },
  ],
  'general-rocketry': [
    { id: 3, user: 'StarshipFan', badge: 'Club Member', location: 'General', text: 'Welcome to Rocketry Info! Pick a channel on the left to share launch spots, rocket builds, or motor recommendations.', time: '8:05 PM' },
  ],
  'motors-recovery': [
    { id: 4, user: 'ChutePacker', badge: 'L1 Cert', location: 'Recovery', text: 'Switched from standard dog-barf wadding to Nomex blankets on my 2.6" airframe—zero scorched chutes so far.', time: '7:55 PM' },
  ],
  'build-logs': [
    { id: 5, user: 'FinAligner', badge: 'Builder', location: 'Workshop', text: 'Tip for anyone building a 38mm minimum-diameter kit: scuff the G10 fiberglass with 120-grit before tacking fins with Rocketpoxy.', time: '7:40 PM' },
  ],
};

export default function App() {
  const [activeChannel, setActiveChannel] = useState('launch-sites');
  const [username, setUsername] = useState(() => localStorage.getItem('rocketry_user') || '');
  const [locationTag, setLocationTag] = useState(() => localStorage.getItem('rocketry_loc') || '');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('rocketry_messages_v1');
    return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
  });
  const bottomRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('rocketry_messages_v1', JSON.stringify(messages));
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeChannel]);

  useEffect(() => {
    localStorage.setItem('rocketry_user', username);
  }, [username]);

  useEffect(() => {
    localStorage.setItem('rocketry_loc', locationTag);
  }, [locationTag]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const newMsg = {
      id: Date.now(),
      user: username.trim() || 'Guest Rocketeer',
      badge: 'Flyer',
      location: locationTag.trim() || 'Launch Pad',
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => ({
      ...prev,
      [activeChannel]: [...(prev[activeChannel] || []), newMsg],
    }));
    setInput('');
  };

  const currentChannel = CHANNELS.find((c) => c.id === activeChannel);
  const channelMessages = messages[activeChannel] || [];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2.5 px-2 py-3 border-b border-slate-800 mb-4">
            <span className="text-2xl">🚀</span>
            <div>
              <h1 className="font-bold text-lg tracking-tight text-white">Rocketry Info</h1>
              <p className="text-xs text-slate-400">Launch Sites & Rocket Chat</p>
            </div>
          </div>

          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-2 mb-2">Channels</p>
          <nav className="space-y-1">
            {CHANNELS.map((ch) => (
              <button
                key={ch.id}
                onClick={() => setActiveChannel(ch.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm flex items-center gap-2.5 transition ${
                  activeChannel === ch.id
                    ? 'bg-orange-600 text-white font-medium shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span>{ch.icon}</span>
                <span className="truncate">{ch.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Pilot Profile Card */}
        <div className="mt-6 pt-4 border-t border-slate-800 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Your Flyer Profile</p>
          <input
            type="text"
            placeholder="Callsign / Name (e.g. PadBoss)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
          />
          <input
            type="text"
            placeholder="State / Launch Field (e.g. OKC)"
            value={locationTag}
            onChange={(e) => setLocationTag(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
          />
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col max-h-screen">
        <header className="bg-slate-900/70 backdrop-blur border-b border-slate-800 px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">{currentChannel.icon}</span>
            <h2 className="text-lg font-bold text-white">{currentChannel.name}</h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">{currentChannel.desc}</p>
        </header>

        {/* Messages Feed */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {channelMessages.map((msg) => (
            <div key={msg.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="font-semibold text-orange-400 text-sm">{msg.user}</span>
                <span className="text-[11px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700">
                  {msg.badge}
                </span>
                {msg.location && (
                  <span className="text-[11px] bg-blue-950/70 text-blue-300 px-2 py-0.5 rounded-full border border-blue-800/60">
                    📍 {msg.location}
                  </span>
                )}
                <span className="text-xs text-slate-500 ml-auto">{msg.time}</span>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">{msg.text}</p>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Message Input */}
        <form onSubmit={sendMessage} className="p-4 bg-slate-900 border-t border-slate-800 flex gap-3">
          <input
            type="text"
            placeholder={`Message #${currentChannel.name.toLowerCase()} (share launch fields, waivers, or rocket tips)...`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
          />
          <button
            type="submit"
            className="bg-orange-600 hover:bg-orange-500 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition cursor-pointer"
          >
            Launch Post 🚀
          </button>
        </form>
      </main>
    </div>
  );
}
