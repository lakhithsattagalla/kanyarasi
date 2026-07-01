import { motion } from 'framer-motion';
import { FaHeartbeat, FaRocket, FaShieldAlt, FaBrain, FaHospital, FaClipboardList, FaMobileAlt } from 'react-icons/fa';

const highlights = [
  { title: 'Describe symptoms', description: 'Share concerns in everyday language and receive supportive AI guidance.', icon: <FaBrain /> },
  { title: 'Find nearby hospitals', description: 'Locate emergency, public, and private facilities near your village.', icon: <FaHospital /> },
  { title: 'Download health reports', description: 'Generate a professional report you can save, print, or share.', icon: <FaClipboardList /> },
];

const stats = [
  { label: 'Rural access points', value: '24/7' },
  { label: 'AI agent coverage', value: '8 agents' },
  { label: 'Health guidance', value: 'Instant' },
];

const HomePage = () => {
  return (
    <div className="space-y-16">
      <section className="grid items-center gap-8 rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft backdrop-blur-xl lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
            <FaHeartbeat /> Agentic AI for rural healthcare
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            A compassionate AI guardian for every village clinic and family.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            AI Rural Healthcare Guardian helps people describe symptoms, find hospitals, understand government schemes, and receive preventive guidance in one trusted platform.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="/register" className="rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-soft">Get started</a>
            <a href="/chat" className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-700">Try the AI chat</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[32px] bg-gradient-to-br from-brand-500 via-sky-500 to-accent p-8 text-white">
          <div className="rounded-[24px] bg-white/15 p-6 backdrop-blur">
            <div className="mb-5 flex items-center gap-3 text-2xl font-semibold"><FaRocket /> AI Health Copilot</div>
            <div className="space-y-4">
              <div className="rounded-2xl bg-white/15 p-4">Symptom triage with emergency-aware guidance</div>
              <div className="rounded-2xl bg-white/15 p-4">Nearby hospitals and government health schemes</div>
              <div className="rounded-2xl bg-white/15 p-4">Personalized preventive healthcare education</div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {highlights.map((item, index) => (
          <motion.div key={item.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }} className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
            <div className="mb-4 text-2xl text-brand-600">{item.icon}</div>
            <h3 className="mb-2 text-xl font-semibold text-slate-900">{item.title}</h3>
            <p className="text-slate-600">{item.description}</p>
          </motion.div>
        ))}
      </section>

      <section className="rounded-[32px] border border-white/70 bg-slate-900 p-8 text-white shadow-soft">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-semibold">Built for communities that deserve reliable health support.</h2>
            <p className="mt-3 text-slate-300">The platform combines a multi-agent architecture with a calm, accessible experience designed for low-bandwidth and mobile-first usage.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/10 p-4">
                <div className="text-2xl font-semibold">{stat.value}</div>
                <div className="mt-1 text-sm text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
