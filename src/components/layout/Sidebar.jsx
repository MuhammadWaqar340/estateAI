import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, MessageSquare, Building2, Users, BarChart3, UserCog, Settings,
  ChevronLeft, ChevronRight, X,
} from 'lucide-react'
import { motion } from 'framer-motion'
import Logo from '../common/Logo'
import { NAV_ITEMS } from '../../utils/constants'

const iconMap = {
  LayoutDashboard, MessageSquare, Building2, Users, BarChart3, UserCog, Settings,
}

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  const location = useLocation()

  const handleNavClick = () => {
    if (window.innerWidth < 1024) {
      onMobileClose?.()
    }
  }

  return (
    <aside
      className={`fixed left-0 top-0 h-full z-40 flex flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 backdrop-blur-xl transition-transform duration-300 ease-in-out w-64
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
        ${collapsed ? 'lg:w-[72px]' : 'lg:w-64'}
      `}
    >
      <div className={`p-4 flex items-center justify-between ${collapsed ? 'lg:justify-center lg:px-2' : ''}`}>
        {/* Desktop logo */}
        <div className="hidden lg:block">
          {!collapsed ? (
            <Logo size="sm" />
          ) : (
            <div className="p-2 rounded-xl bg-gradient-to-br from-brand-600 to-cyan-500 text-white">
              <Building2 size={20} />
            </div>
          )}
        </div>

        {/* Mobile logo */}
        <div className="lg:hidden">
          <Logo size="sm" />
        </div>

        <button
          type="button"
          onClick={onMobileClose}
          className="lg:hidden p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = iconMap[item.icon]
          const isActive = location.pathname === item.path ||
            (item.path !== '/dashboard' && location.pathname.startsWith(item.path))

          return (
            <NavLink key={item.path} to={item.path} onClick={handleNavClick}>
              <motion.div
                whileHover={{ x: 2 }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                } ${collapsed ? 'lg:justify-center lg:px-2' : ''}`}
                title={collapsed ? item.label : undefined}
              >
                <Icon size={20} className="shrink-0" />
                <span className={collapsed ? 'lg:hidden' : ''}>{item.label}</span>
                {isActive && (
                  <div className={`ml-auto w-1.5 h-1.5 rounded-full bg-brand-500 ${collapsed ? 'lg:hidden' : ''}`} />
                )}
              </motion.div>
            </NavLink>
          )
        })}
      </nav>

      <div className="hidden lg:block p-3 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={onToggle}
          className="w-full flex items-center justify-center p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>
    </aside>
  )
}
