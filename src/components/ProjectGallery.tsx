import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ExternalLink } from "lucide-react"

const screens = [
  { title: "Landing Page", desc: "Modern hero section with tracking search", color: "from-brand-600 to-brand-800" },
  { title: "Tracking Page", desc: "Real-time shipment lookup interface", color: "from-blue-600 to-indigo-700" },
  { title: "Shipment Details", desc: "Comprehensive shipment information view", color: "from-purple-600 to-purple-800" },
  { title: "Timeline View", desc: "Visual shipment progress timeline", color: "from-amber-500 to-orange-600" },
  { title: "Admin Dashboard", desc: "Centralized operations command center", color: "from-emerald-600 to-emerald-800" },
  { title: "Shipment Creation", desc: "New shipment registration form", color: "from-sky-600 to-sky-800" },
]

export default function ProjectGallery() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <section className="relative py-24 lg:py-32 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Project Gallery
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            A visual walkthrough of the key screens and interfaces.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {screens.map((screen, i) => (
            <motion.button
              key={screen.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              onClick={() => setSelected(i)}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-left transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className={`aspect-video bg-gradient-to-br ${screen.color} flex items-center justify-center`}>
                <div className="text-white/80 text-6xl font-black tracking-tighter opacity-30 select-none">
                  {screen.title.split(" ")[0]}
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{screen.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{screen.desc}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white dark:bg-slate-900 shadow-2xl"
            >
              <div className={`aspect-video bg-gradient-to-br ${screens[selected].color} flex items-center justify-center`}>
                <span className="text-white/20 text-8xl font-black tracking-tighter select-none">
                  {screens[selected].title.split(" ")[0]}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{screens[selected].title}</h3>
                <p className="text-slate-500 dark:text-slate-400">{screens[selected].desc}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/20 text-white backdrop-blur-sm hover:bg-black/40 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
