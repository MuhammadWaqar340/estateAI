import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import {
  Users, TrendingUp, MessageSquare, DollarSign, Clock,
} from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import StatCard from '../components/ui/StatCard'
import Card from '../components/ui/Card'
import {
  dashboardStats,
  leadsGrowthData,
  revenueGrowthData,
  aiEngagementData,
  leadSourceData,
} from '../data/analytics'

const statIcons = {
  Users, TrendingUp, MessageSquare, DollarSign, Clock,
}

const PIE_COLORS = ['#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#64748b']

const chartTooltipStyle = {
  backgroundColor: 'rgb(15 23 42 / 0.95)',
  border: '1px solid rgb(51 65 85)',
  borderRadius: '12px',
  fontSize: '12px',
}

export default function AnalyticsPage() {
  return (
    <div>
      <PageHeader
        title="Analytics"
        description="Track leads, revenue, AI engagement, and lead sources."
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Leads growth</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={leadsGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(148 163 184 / 0.2)" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Legend />
              <Bar dataKey="leads" fill="#7c3aed" radius={[4, 4, 0, 0]} name="Total leads" />
              <Bar dataKey="converted" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Converted" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Revenue growth ($M)</h2>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={revenueGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(148 163 184 / 0.2)" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#7c3aed"
                strokeWidth={2}
                dot={{ fill: '#7c3aed', r: 4 }}
                name="Revenue ($M)"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">AI engagement</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={aiEngagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(148 163 184 / 0.2)" />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Legend />
              <Bar dataKey="conversations" fill="#7c3aed" radius={[4, 4, 0, 0]} name="Conversations" />
              <Bar dataKey="resolved" fill="#10b981" radius={[4, 4, 0, 0]} name="Resolved" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Lead sources</h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={leadSourceData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
                nameKey="name"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {leadSourceData.map((entry, index) => (
                  <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={chartTooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {leadSourceData.map((source, index) => (
              <div key={source.name} className="flex items-center gap-2 text-sm">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }}
                />
                <span className="text-slate-600 dark:text-slate-400">{source.name}</span>
                <span className="font-medium text-slate-900 dark:text-white">{source.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
