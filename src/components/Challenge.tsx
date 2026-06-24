import { motion } from "framer-motion"
import { AlertTriangle, EyeOff, ClockAlert, Users, Route, Ban } from "lucide-react"

const challenges = [
  { icon: EyeOff, title: "Lost Visibility", desc: "Customers had no insight into shipment progress or location." },
  { icon: ClockAlert, title: "Frequent Delays", desc: "Delivery delays were common with no proactive communication." },
  { icon: Users, title: "Customer Complaints", desc: "Lack of transparency led to rising customer dissatisfaction." },
  { icon: Route, title: "Disorganized Workflows", desc: "Shipment information was scattered and hard to manage." },
  { icon: Ban, title: "No Centralization", desc: "No single platform existed for end-to-end shipment visibility." },
]

export default function Challenge() {
  return (
    <section id="challenge" className="relative py-24 lg:py-32 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-medium mb-6">
              <AlertTriangle className="h-4 w-4" />
              The Challenge
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              Lost Visibility &amp; Operational
              <span className="text-red-500"> Inefficiency</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              Customers had no visibility into shipment progress, delivery delays were
              common, and shipment information was difficult to manage efficiently. The
              company needed a centralized solution that could improve transparency and
              simplify shipment management across the entire delivery lifecycle.
            </p>
            <div className="flex flex-wrap gap-3">
              {["Transparency Gap", "Operational Silos", "Customer Trust"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-sm font-medium text-slate-600 dark:text-slate-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {challenges.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="group flex items-start gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 transition-all duration-300 hover:shadow-md hover:border-red-200 dark:hover:border-red-900"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-0.5">{item.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
