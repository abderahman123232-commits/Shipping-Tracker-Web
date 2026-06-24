import { Package, Heart } from "lucide-react"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
              <Package className="h-4 w-4" />
            </div>
            <span className="text-sm font-bold text-slate-900 dark:text-white">
              Shipping<span className="text-brand-600">Tracker</span>
            </span>
          </div>

          <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
            &copy; {year} Built with <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500" /> by{" "}
            <span className="font-semibold text-slate-700 dark:text-slate-300">ALRDEV</span>
          </p>

          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
              Privacy
            </a>
            <a href="#" className="text-xs text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
              Terms
            </a>
            <a href="#" className="text-xs text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
              Contact
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 text-center">
          <p className="text-xs text-slate-400 dark:text-slate-500 italic">
            &ldquo;Track Every Shipment. Deliver Every Promise.&rdquo;
          </p>
        </div>
      </div>
    </footer>
  )
}
