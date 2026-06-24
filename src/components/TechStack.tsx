import { motion } from "framer-motion"
import { SiReact, SiTypescript, SiTailwindcss, SiVite, SiFramer } from "react-icons/si"

const techs = [
  { icon: SiReact, name: "React", desc: "UI Library" },
  { icon: SiTypescript, name: "TypeScript", desc: "Type Safety" },
  { icon: SiTailwindcss, name: "Tailwind CSS", desc: "Styling" },
  { icon: SiFramer, name: "Framer Motion", desc: "Animations" },
  { icon: SiVite, name: "Vite", desc: "Build Tool" },
]

export default function TechStack() {
  return (
    <section id="tech" className="relative py-24 lg:py-32 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Technology Stack
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            Built with modern tools for performance, scalability, and developer experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {techs.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative flex flex-col items-center rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-brand-200 dark:hover:border-brand-800"
            >
              <div className="mb-4 text-5xl text-slate-700 dark:text-slate-300 transition-all duration-300 group-hover:text-brand-600 dark:group-hover:text-brand-400 group-hover:scale-110">
                <tech.icon />
              </div>
              <p className="font-semibold text-slate-900 dark:text-white mb-0.5">{tech.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{tech.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
