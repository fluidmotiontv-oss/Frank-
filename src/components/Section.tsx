import { motion } from 'motion/react';
import { DossierEntry } from '../types';
import { Shield, Unlock, FileCheck, Clock } from 'lucide-react';

interface SectionProps {
  entry: DossierEntry;
  index: number;
}

const statusIcons = {
  CLASSIFIED: Shield,
  UNEARTHED: Unlock,
  AUTHENTICATED: FileCheck,
  TRANSITIONED: Clock,
};

export default function Section({ entry, index }: SectionProps) {
  const Icon = statusIcons[entry.status];
  const isEven = index % 2 === 0;

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="min-h-screen py-24 px-6 md:px-12 lg:px-24 flex flex-col justify-center border-b border-zinc-800 last:border-b-0"
    >
      <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
        <div className="w-full lg:w-1/2 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-zinc-500 font-mono text-sm tracking-widest">
              <span>{entry.timestamp}</span>
              <span className="w-8 h-px bg-zinc-800" />
              <span className="flex items-center gap-2 text-zinc-400">
                <Icon size={14} />
                {entry.status}
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-zinc-100 leading-tight">
              {entry.title}
            </h2>
            <p className="text-xl md:text-2xl font-light text-zinc-400 italic">
              {entry.subtitle}
            </p>
          </div>

          <div className="space-y-6 text-zinc-300 text-lg leading-relaxed max-w-2xl">
            {entry.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {entry.evidenceManifest && (
            <div className="pt-8 border-t border-zinc-800 space-y-4">
              <h4 className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Evidence Manifest</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
                {entry.evidenceManifest.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-zinc-400 font-mono">
                    <span className="w-1.5 h-1.5 bg-zinc-700 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <motion.div 
          className="w-full lg:w-1/2"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.4 }}
        >
          <div className="relative aspect-video rounded-lg overflow-hidden border border-zinc-800 shadow-2xl">
            <img
              src={entry.imageUrl}
              alt={entry.title}
              className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-linear-to-t from-zinc-950/80 via-transparent to-transparent pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
