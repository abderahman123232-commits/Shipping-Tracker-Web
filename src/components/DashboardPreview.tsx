import { motion } from "framer-motion"
import {
  Package,
  Clock,
  AlertCircle,
  CheckCircle2,
  MoreHorizontal,
  ArrowUpRight,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

const recentShipments = [
  { id: "ST-2024-8492", status: "In Transit", destination: "New York, NY", eta: "Today" },
  { id: "ST-2024-8491", status: "Delivered", destination: "Los Angeles, CA", eta: "Delivered" },
  { id: "ST-2024-8490", status: "Out for Delivery", destination: "Chicago, IL", eta: "Today" },
  { id: "ST-2024-8489", status: "Warehouse", destination: "Houston, TX", eta: "Tomorrow" },
  { id: "ST-2024-8488", status: "Pending", destination: "Phoenix, AZ", eta: "Pending" },
]

const statusColor = (status: string) => {
  switch (status) {
    case "In Transit": return "warning"
    case "Delivered": return "success"
    case "Out for Delivery": return "default"
    case "Warehouse": return "secondary"
    case "Pending": return "outline"
    default: return "default"
  }
}

export default function DashboardPreview() {
  return (
    <section className="relative py-24 lg:py-32 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Admin Dashboard
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            A powerful command center for logistics operators to manage shipments, monitor
            workflows, and track performance.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden"
        >
          <div className="border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-500" />
                <span className="h-3 w-3 rounded-full bg-amber-500" />
                <span className="h-3 w-3 rounded-full bg-emerald-500" />
              </div>
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Dashboard Overview</span>
            </div>
            <Badge variant="outline" className="text-xs">
              <Clock className="h-3 w-3 mr-1" /> Live
            </Badge>
          </div>

          <div className="p-6 lg:p-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { icon: Package, label: "Total Shipments", value: "2,847", change: "+12%", color: "text-brand-600 bg-brand-100 dark:bg-brand-900/20" },
                { icon: CheckCircle2, label: "Delivered", value: "2,341", change: "+8%", color: "text-emerald-600 bg-emerald-100 dark:bg-emerald-900/20" },
                { icon: Clock, label: "In Transit", value: "384", change: "-3%", color: "text-amber-600 bg-amber-100 dark:bg-amber-900/20" },
                { icon: AlertCircle, label: "Exceptions", value: "122", change: "-18%", color: "text-red-600 bg-red-100 dark:bg-red-900/20" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 transition-all hover:shadow-md">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${stat.color}`}>
                      <stat.icon className="h-4 w-4" />
                    </div>
                    <span className="flex items-center gap-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      {stat.change} <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white mb-0.5">{stat.value}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-900 dark:text-white">Recent Shipments</h3>
              <button className="text-sm font-medium text-brand-600 dark:text-brand-400 hover:underline">
                View All
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <th className="text-left py-3 px-2 font-medium text-slate-500 dark:text-slate-400">Tracking ID</th>
                    <th className="text-left py-3 px-2 font-medium text-slate-500 dark:text-slate-400">Status</th>
                    <th className="text-left py-3 px-2 font-medium text-slate-500 dark:text-slate-400">Destination</th>
                    <th className="text-left py-3 px-2 font-medium text-slate-500 dark:text-slate-400">ETA</th>
                    <th className="text-right py-3 px-2 font-medium text-slate-500 dark:text-slate-400" />
                  </tr>
                </thead>
                <tbody>
                  {recentShipments.map((s) => (
                    <tr key={s.id} className="border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="py-3.5 px-2 font-mono text-xs font-medium text-slate-900 dark:text-white">{s.id}</td>
                      <td className="py-3.5 px-2">
                        <Badge variant={statusColor(s.status) as any}>{s.status}</Badge>
                      </td>
                      <td className="py-3.5 px-2 text-slate-600 dark:text-slate-400">{s.destination}</td>
                      <td className="py-3.5 px-2 text-slate-600 dark:text-slate-400">{s.eta}</td>
                      <td className="py-3.5 px-2 text-right">
                        <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


