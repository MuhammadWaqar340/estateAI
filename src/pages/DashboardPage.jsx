import { Link } from 'react-router-dom'
import {
  LayoutDashboard, MessageSquare, Building2, Users, BarChart3,
  TrendingUp, DollarSign, Clock, Bot, ArrowRight,
} from 'lucide-react'
import { motion } from 'framer-motion'
import PageHeader from '../components/common/PageHeader'
import StatCard from '../components/ui/StatCard'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { dashboardStats, recentActivity } from '../data/analytics'
import { NAV_ITEMS } from '../utils/constants'

const statIcons = {
  Users, TrendingUp, MessageSquare, DollarSign, Clock,
}

const activityIcons = {
  ai: Bot,
  lead: Users,
  deal: DollarSign,
  viewing: Building2,
}

const activityColors = {
  ai: 'bg-brand-500/10 text-brand-600 dark:text-brand-400',
  lead: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
  deal: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  viewing: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
}

const quickLinks = NAV_ITEMS.filter((item) => item.path !== '/dashboard')

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's what's happening with your agency today."
        action={
          <Link to="/dashboard/chat">
            <Button icon={MessageSquare}>Open AI Chat</Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        {dashboardStats.map((stat, index) => (
          <StatCard
            key={stat.id}
            label={stat.label}
            value={stat.value}
            change={stat.change}
            icon={statIcons[stat.icon]}
            index={index}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Activity</h2>
            <Link to="/dashboard/leads" className="text-sm text-brand-600 dark:text-brand-400 hover:underline">
              View all leads
            </Link>
          </div>
          <div className="space-y-4">
            {recentActivity.map((item, index) => {
              const Icon = activityIcons[item.type] || LayoutDashboard
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50"
                >
                  <div className={`p-2 rounded-lg ${activityColors[item.type]}`}>
                    <Icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{item.text}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.time}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Quick Links</h2>
          <div className="space-y-2">
            {quickLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group"
              >
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{link.label}</span>
                <ArrowRight size={16} className="text-slate-400 group-hover:text-brand-500 transition-colors" />
              </Link>
            ))}
          </div>
          <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-brand-500/10 to-cyan-500/10 border border-brand-500/20">
            <p className="text-sm font-medium text-slate-900 dark:text-white mb-1">AI Assistant Ready</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              4 active conversations · 1.2 min avg response
            </p>
            <Link to="/dashboard/chat">
              <Button size="sm" variant="primary" className="w-full">Start chatting</Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
