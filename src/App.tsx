/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Section from './components/Section';
import { DOSSIER_ENTRIES } from './data';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-zinc-100 selection:text-zinc-950">
      <Header />
      
      <main className="relative pt-16">
        {/* Background Atmosphere */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-zinc-900/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-zinc-900/20 blur-[120px] rounded-full" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
        </div>

        {/* Hero Section */}
        <section className="min-h-[80vh] flex flex-col justify-center items-center text-center px-6 border-b border-zinc-800">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-3xl space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-[10px] font-mono tracking-tighter text-zinc-500 uppercase">
              <span className="w-1 h-1 bg-red-500 rounded-full animate-pulse" />
              Secure Data Link Established
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight text-zinc-100 leading-none">
              The Frank <br /> Discovery
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 font-light max-w-2xl mx-auto leading-relaxed">
              Dossier-style logs detailing asset recovery, institutional failure, and the transition under the sovereign clock.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
          >
            <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Scroll to Decrypt</span>
            <div className="w-px h-12 bg-linear-to-b from-zinc-800 to-transparent" />
          </motion.div>
        </section>

        {/* Dossier Sections */}
        {DOSSIER_ENTRIES.map((entry, index) => (
          <Section key={entry.id} entry={entry} index={index} />
        ))}

        {/* Footer Blueprint */}
        <footer className="py-24 px-6 border-t border-zinc-800 bg-zinc-900/20">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-zinc-100">Operational Blueprint</h3>
              <p className="text-zinc-500 max-w-md text-sm leading-relaxed">
                The transition is absolute. All assets are now protected under the sovereign framework. 
                Natural law governs the distribution and preservation of heritage lands.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-12 font-mono text-[10px] tracking-widest uppercase text-zinc-600">
              <div className="space-y-4">
                <span className="text-zinc-400">Framework</span>
                <ul className="space-y-2">
                  <li>Absolute Accountability</li>
                  <li>Natural Law</li>
                  <li>Community Trust</li>
                </ul>
              </div>
              <div className="space-y-4">
                <span className="text-zinc-400">Security</span>
                <ul className="space-y-2">
                  <li>Bulletproof Title</li>
                  <li>Sequestered Ledger</li>
                  <li>Sovereign Protection</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-zinc-700">
            <span>© 2026 SOVEREIGN LEGACY PROTOCOL</span>
            <div className="flex gap-6 uppercase">
              <span>Privacy Encrypted</span>
              <span>Node: Alpha-9</span>
              <span>Status: Active</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

