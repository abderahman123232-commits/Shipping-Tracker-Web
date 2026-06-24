import { motion } from "framer-motion"
import { Package, Truck, Warehouse, MapPin, ClipboardCheck, PartyPopper, BadgeCheck } from "lucide-react"

const timelineSteps = [
  {
    icon: Package,
    title: "Shipment Created",
    subtitle: "Order Processed",
    date: "Day 1",
    color: "bg-blue-500",
    active: true,
  },
  {
    icon: BadgeCheck,
    title: "Tracking ID Assigned",
    subtitle: "ID: ST-2024-8492",
    date: "Day 1",
    color: "bg-indigo-500",
    active: true,
  },
  {
    icon: Truck,
    title: "In Transit",
    subtitle: "Picked up by carrier",
    date: "Day 2",
    color: "bg-amber-500",
    active: true,
  },
  {
    icon: Warehouse,
    title: "Warehouse Scan",
    subtitle: "Arrived at sorting facility",
    date: "Day 3",
    color: "bg-purple-500",
    active: true,
  },
  {
    icon: MapPin,
    title: "Out for Delivery",
    subtitle: "Driver assigned",
    date: "Day 4",
    color: "bg-orange-500",
    active: true,
  },
  {
    icon: ClipboardCheck,
    title: "Delivery Confirmed",
    subtitle: "Signed by recipient",
    date: "Day 5",
    color: "bg-emerald-500",
    active: false,
  },
  {
    icon: PartyPopper,
    title: "Delivered",
    subtitle: "Shipment completed",
    date: "Day 5",
    color: "bg-brand-600",
    active: false,
  },
]

export default function ShipmentTimeline() {
  return (
    <section id="timeline" className="relative py-24 lg:py-32 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Shipment Timeline
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            End-to-end visibility of every shipment&apos;s journey from creation to delivery.
          </p>
        </motion.div>

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-600 via-amber-500 to-emerald-500 lg:-translate-x-px" />

          <div className="space-y-8 lg:space-y-12">
            {timelineSteps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`relative flex items-start gap-6 lg:gap-0 ${
                  i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                <div className="hidden lg:flex lg:w-1/2 lg:items-center lg:justify-center">
                  <div
                    className={`rounded-xl border p-4 transition-all duration-300 hover:shadow-md ${
                      step.active
                        ? "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                        : "border-slate-100 dark:border-slate-800/50 bg-slate-50 dark:bg-slate-900/50 opacity-60"
                    } ${i % 2 === 0 ? "text-right" : "text-left"} ${i % 2 === 0 ? "lg:mr-8" : "lg:ml-8"}`}
                  >
                    <p className="text-xs font-medium text-brand-600 dark:text-brand-400 mb-1">{step.date}</p>
                    <p className="font-semibold text-slate-900 dark:text-white">{step.title}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{step.subtitle}</p>
                  </div>
                </div>

                <div className="relative flex shrink-0 items-center justify-center">
                  <div
                    className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg ${
                      step.active ? step.color : "bg-slate-300 dark:bg-slate-700"
                    } transition-all duration-300 hover:scale-110`}
                  >
                    <step.icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="lg:hidden flex-1">
                  <div
                    className={`rounded-xl border p-4 ${
                      step.active
                        ? "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                        : "border-slate-100 dark:border-slate-800/50 bg-slate-50 dark:bg-slate-900/50"
                    }`}
                  >
                    <p className="text-xs font-medium text-brand-600 dark:text-brand-400 mb-1">{step.date}</p>
                    <p className="font-semibold text-slate-900 dark:text-white">{step.title}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{step.subtitle}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
