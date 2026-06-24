import { motion } from "framer-motion"
import {
  Search,
  Eye,
  ListChecks,
  PlusCircle,
  GitPullRequest,
  LayoutDashboard,
  Timer,
  Hash,
  Filter,
  BarChart3,
} from "lucide-react"

const features = [
  { icon: Eye, title: "Shipment Tracking", desc: "Real-time tracking with unique IDs." },
  { icon: Search, title: "Tracking Number Search", desc: "Quick lookup by tracking number." },
  { icon: ListChecks, title: "Shipment Details", desc: "Comprehensive shipment information view." },
  { icon: PlusCircle, title: "Shipment Creation", desc: "Efficient new shipment registration." },
  { icon: GitPullRequest, title: "Status Management", desc: "Update and manage status workflows." },
  { icon: LayoutDashboard, title: "Delivery Dashboard", desc: "Monitor delivery operations at a glance." },
  { icon: Timer, title: "Status Timeline", desc: "Visual timeline of shipment progress." },
  { icon: Hash, title: "ID Generator", desc: "Automatic unique tracking ID creation." },
  { icon: Filter, title: "Search & Filtering", desc: "Advanced filters for shipment lists." },
  { icon: BarChart3, title: "Analytics Widgets", desc: "Data-driven logistics insights." },
]

export default function FeaturesGrid() {
  return (
    <section id="features" className="relative py-24 lg:py-32 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Key Features
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            Every tool needed for modern logistics management, from customer-facing
            tracking to powerful admin controls.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="group relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-brand-200 dark:hover:border-brand-800"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-brand-100 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-brand-600/25">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1.5">{feature.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
