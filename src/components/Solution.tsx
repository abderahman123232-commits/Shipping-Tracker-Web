import { motion } from "framer-motion"
import { Lightbulb, Search, LayoutDashboard, GitBranch, Eye, Settings } from "lucide-react"

const solutionPoints = [
  { icon: Search, title: "Real-Time Tracking", desc: "Unique tracking IDs for complete shipment visibility." },
  { icon: LayoutDashboard, title: "Admin Dashboard", desc: "Centralized panel for shipment management." },
  { icon: GitBranch, title: "Status Workflows", desc: "End-to-end delivery stage management." },
  { icon: Eye, title: "Transparency First", desc: "Customers see every step of the delivery journey." },
  { icon: Settings, title: "Efficient Tools", desc: "Streamlined shipment creation and filtering." },
]

export default function Solution() {
  return (
    <section className="relative py-24 lg:py-32 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="space-y-4">
              {solutionPoints.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="group flex items-start gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-gradient-to-r from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 p-5 transition-all duration-300 hover:shadow-md hover:border-brand-200 dark:hover:border-brand-800"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-0.5">{item.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-100 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 text-sm font-medium mb-6">
              <Lightbulb className="h-4 w-4" />
              The Solution
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              A Modern Platform for
              <span className="text-brand-600"> Logistics Excellence</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              We designed and developed a modern shipment tracking platform interface
              featuring tracking IDs, shipment timelines, status visualization, and
              administrative management dashboards.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              The platform provides customers with real-time shipment visibility while
              giving administrators powerful shipment management tools.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
