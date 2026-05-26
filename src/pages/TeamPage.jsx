import { motion } from 'framer-motion'
import { Users, Target, TrendingUp, Award } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Avatar from '../components/ui/Avatar'
import { teamMembers } from '../data/team'

export default function TeamPage() {
  const totals = {
    leads: teamMembers.reduce((sum, m) => sum + m.leadsAssigned, 0),
    deals: teamMembers.reduce((sum, m) => sum + m.dealsClosed, 0),
    avgConversion: Math.round(
      teamMembers.reduce((sum, m) => sum + m.conversionRate, 0) / teamMembers.length,
    ),
  }

  return (
    <div>
      <PageHeader
        title="Team"
        description="Manage your agents and track individual performance."
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card className="p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
            <Users size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Team members</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{teamMembers.length}</p>
          </div>
        </Card>
        <Card className="p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
            <Target size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Active leads</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{totals.leads}</p>
          </div>
        </Card>
        <Card className="p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <TrendingUp size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Avg conversion</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{totals.avgConversion}%</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {teamMembers.map((member, index) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
          >
            <Card hover className="p-6">
              <div className="flex items-start gap-4 mb-6">
                <Avatar src={member.avatar} name={member.name} size="lg" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-slate-900 dark:text-white">{member.name}</h3>
                    <Badge variant="brand">{member.role}</Badge>
                  </div>
                  <p className="text-sm text-slate-500 mt-0.5">{member.email}</p>
                  <p className="text-xs text-slate-400 mt-1">Joined {member.joinedAt}</p>
                </div>
                <div className="flex items-center gap-1 text-amber-500">
                  <Award size={16} />
                  <span className="text-sm font-bold">{member.performance}%</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <p className="text-lg font-bold text-slate-900 dark:text-white">{member.leadsAssigned}</p>
                  <p className="text-xs text-slate-500">Leads</p>
                </div>
                <div className="text-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <p className="text-lg font-bold text-slate-900 dark:text-white">{member.dealsClosed}</p>
                  <p className="text-xs text-slate-500">Deals</p>
                </div>
                <div className="text-center p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{member.conversionRate}%</p>
                  <p className="text-xs text-slate-500">Conversion</p>
                </div>
              </div>

              <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 to-cyan-500"
                  style={{ width: `${member.performance}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 mt-2">Performance score</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
