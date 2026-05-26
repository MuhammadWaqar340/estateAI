import { Link, Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import Logo from '../components/common/Logo'
import ThemeToggle from '../components/common/ThemeToggle'

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-slate-900">
        <div className="absolute inset-0 grid-pattern opacity-50" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-500/30 rounded-full blur-[100px]" />
        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          <Logo showText variant="light" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-4">
              Your AI sales team,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-cyan-400">
                always on
              </span>
            </h2>
            <p className="text-slate-400 text-lg max-w-md leading-relaxed">
              Automate inquiries, match properties, and close more deals — trusted by agencies worldwide.
            </p>
          </motion.div>
          <p className="text-sm text-slate-500">© 2026 Estate AI</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between p-4 lg:p-6">
          <div className="lg:hidden">
            <Logo size="sm" />
          </div>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-4 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md"
          >
            <Outlet />
          </motion.div>
        </div>

        <p className="text-center text-xs text-slate-500 pb-6 lg:hidden">
          <Link to="/" className="hover:text-brand-600 dark:hover:text-brand-400">
            ← Back to home
          </Link>
        </p>
      </div>
    </div>
  )
}
