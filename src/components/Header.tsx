import { motion } from 'motion/react';
import { ShieldAlert } from 'lucide-react';

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed top-0 left-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ShieldAlert className="text-zinc-100" size={20} />
          <span className="font-serif text-lg tracking-wider text-zinc-100 uppercase">Sovereign Legacy</span>
        </div>
        <div className="hidden md:flex items-center gap-6 font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
          <span>Asset Recovery Protocol</span>
          <span className="w-1 h-1 bg-zinc-800 rounded-full" />
          <span>Sovereign Clock Activated</span>
        </div>
      </div>
    </motion.header>
  );
}
