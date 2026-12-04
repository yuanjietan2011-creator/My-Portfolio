import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PI_NOTES } from '../data/portfolio';

export function PiDeepDive() {
  const [activeTabId, setActiveTabId] = useState<string>(PI_NOTES[0].id);
  const activeTab = PI_NOTES.find((tab) => tab.id === activeTabId) ?? PI_NOTES[0];

  return (
    <section
      id="hardware"
      className="border-t border-zinc-200 bg-white py-20"
      aria-labelledby="hardware-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-5">
            <p className="text-xs font-medium text-blue-600">Hardware &amp; Linux Notes</p>
            <h2
              id="hardware-heading"
              className="text-balance font-display text-3xl font-bold tracking-tight text-zinc-950"
            >
              Running monerod and P2Pool mini on a Raspberry Pi 4
            </h2>
            <p className="text-base leading-relaxed text-zinc-600">
              My Raspberry Pi 4 does not do the crypto mining itself—its ARM CPU stays dedicated to
              acting as a local server. It runs my monerod node and P2Pool mini instance over
              headless Linux so my other PCs on the network can connect to it to mine.
            </p>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-zinc-200 pt-5 text-sm">
              <div>
                <dt className="text-zinc-500">Board</dt>
                <dd className="mt-0.5 font-mono text-zinc-900">Raspberry Pi 4 Model B</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Services</dt>
                <dd className="mt-0.5 font-mono text-zinc-900">monerod + P2Pool mini</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Environment</dt>
                <dd className="mt-0.5 font-mono text-zinc-900">64-bit OS Lite · SSH</dd>
              </div>
              <div>
                <dt className="text-zinc-500">Cooling</dt>
                <dd className="mt-0.5 font-mono text-zinc-900">Heatsink + 5V Fan</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7 lg:pl-4">
            <div
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-zinc-100 p-1"
              role="tablist"
              aria-label="Raspberry Pi 4 learning topics"
            >
              {PI_NOTES.map((tab) => {
                const isActive = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`relative whitespace-nowrap shrink-0 rounded-md px-4 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                      isActive ? 'text-zinc-950' : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="piTabActiveBg"
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 rounded-md bg-white shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 min-h-[250px] border-t border-zinc-200 pt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <h3 className="font-display text-xl font-semibold text-zinc-950">
                    {activeTab.heading}
                  </h3>
                  <ul className="space-y-3 text-sm leading-relaxed text-zinc-600">
                    {activeTab.points.map((point, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <p className="text-xs text-zinc-500">Terminal command I use</p>
                    <pre className="mt-2 overflow-x-auto rounded-lg bg-zinc-100 px-4 py-3 font-mono text-xs text-zinc-800">
                      <code>{activeTab.commandExample}</code>
                    </pre>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
