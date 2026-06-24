import { motion } from "framer-motion"
import { ArrowRight, MapPin, Package, Clock, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const floatingIcons = [
  { Icon: Package, delay: 0, x: "15%", y: "20%" },
  { Icon: MapPin, delay: 0.3, x: "85%", y: "30%" },
  { Icon: Clock, delay: 0.6, x: "10%", y: "70%" },
  { Icon: ShieldCheck, delay: 0.9, x: "80%", y: "75%" },
]

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-brand-50/30 to-slate-50 dark:from-slate-950 dark:via-brand-950/20 dark:to-slate-950">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMzYjgyZjYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMSIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />

      {floatingIcons.map(({ Icon, delay, x, y }) => (
        <motion.div
          key={delay}
          className="absolute hidden lg:block text-brand-600/10 dark:text-brand-400/10"
          style={{ left: x, top: y }}
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 5, delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon size={64} strokeWidth={1} />
        </motion.div>
      ))}

      <div className="relative mx-auto max-w-7xl px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <Badge variant="outline" className="px-4 py-1.5 text-sm border-brand-600/20 text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/20">
            Case Study &mdash; Frontend Development
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.1]"
        >
          Shipping
          <br />
          <span className="bg-gradient-to-r from-brand-600 to-brand-800 dark:from-brand-400 dark:to-brand-300 bg-clip-text text-transparent">
            Tracker
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto max-w-2xl text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed"
        >
          A modern shipment tracking platform delivering real-time visibility,
          streamlined logistics management, and an enterprise-grade admin dashboard.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button size="lg" className="gap-2 text-base">
            Explore Case Study
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="text-base">
            Live Preview
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {[
            { label: "Category", value: "Logistics" },
            { label: "Type", value: "Frontend" },
            { label: "Timeline", value: "2-3 Weeks" },
            { label: "Client", value: "Shipping Co." },
          ].map((item) => (
            <div key={item.label} className="rounded-xl bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-200/60 dark:border-slate-800/60 p-4">
              <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">{item.label}</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.value}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-slate-400 dark:text-slate-500"
        >
          <span className="text-xs font-medium uppercase tracking-widest">Scroll</span>
          <div className="w-5 h-8 rounded-full border-2 border-slate-300 dark:border-slate-700 flex justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-brand-600 animate-pulse" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
