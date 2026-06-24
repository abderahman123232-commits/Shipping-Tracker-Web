import { motion } from "framer-motion"
import {
  TrendingUp,
  TrendingDown,
  Eye,
  CheckCircle2,
  Zap,
  Building2,
} from "lucide-react"

const results = [
  { icon: TrendingUp, stat: "60%", label: "Delivery Efficiency Improvement", color: "text-emerald-600 bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400" },
  { icon: TrendingDown, stat: "40%", label: "Reduction in Customer Complaints", color: "text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400" },
  { icon: Eye, stat: "100%", label: "Shipment Visibility", color: "text-purple-600 bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400" },
  { icon: CheckCircle2, stat: "85%", label: "On-Time Delivery Rate", color: "text-brand-600 bg-brand-100 dark:bg-brand-900/20 dark:text-brand-400" },
  { icon: Zap, stat: "3x", label: "Faster Shipment Management", color: "text-amber-600 bg-amber-100 dark:bg-amber-900/20 dark:text-amber-400" },
  { icon: Building2, stat: "1", label: "Unified Operations Platform", color: "text-rose-600 bg-rose-100 dark:bg-rose-900/20 dark:text-rose-400" },
]

export default function ResultsImpact() {
  return (
    <section id="results" className="relative py-24 lg:py-32 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Results &amp; Impact
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            Measurable outcomes that transformed the client&apos;s logistics operations.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {results.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 lg:p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color} transition-all duration-300`}>
                  <item.icon className="h-6 w-6" />
                </div>
              </div>
              <p className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white mb-1">
                {item.stat}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
