import { motion } from "framer-motion"
import { Briefcase, Users, Calendar, BarChart3 } from "lucide-react"

const stats = [
  { icon: Briefcase, label: "Industry", value: "Logistics & Transportation" },
  { icon: Users, label: "Client", value: "Shipping Company" },
  { icon: Calendar, label: "Timeline", value: "2-3 Weeks" },
  { icon: BarChart3, label: "Efficiency Gain", value: "+60%" },
]

export default function ProjectOverview() {
  return (
    <section id="overview" className="relative py-24 lg:py-32 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Project Overview
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            A shipping company required a modern platform that allows customers to track
            shipments in real time using unique tracking numbers, with administrative
            interfaces for shipment creation and delivery workflow monitoring.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 transition-colors group-hover:bg-brand-600 dark:group-hover:bg-brand-600 group-hover:text-white">
                <item.icon className="h-6 w-6" />
              </div>
              <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">
                {item.label}
              </p>
              <p className="text-lg font-semibold text-slate-900 dark:text-white">
                {item.value}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-r from-brand-600 to-brand-800 p-8 lg:p-10 text-white text-center"
        >
          <p className="text-xl lg:text-2xl font-medium leading-relaxed italic">
            &ldquo;Track Every Shipment. Deliver Every Promise.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  )
}
