import { useState, useMemo } from 'react'
import {
  Mail, Phone, MessageSquare, Calendar, Eye, FileText, Handshake,
} from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Input from '../components/ui/Input'
import Drawer from '../components/ui/Drawer'
import Avatar from '../components/ui/Avatar'
import { leads } from '../data/leads'
import { users } from '../data/users'
import { LEAD_STATUSES } from '../utils/constants'
import { useDebounce } from '../hooks/useDebounce'
import { formatRelativeTime, cn } from '../utils/formatters'

const activityIcons = {
  message: MessageSquare,
  call: Phone,
  email: Mail,
  note: FileText,
  viewing: Eye,
  deal: Handshake,
}

function ScoreBadge({ score }) {
  const color =
    score >= 85 ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/15' :
    score >= 65 ? 'text-amber-600 dark:text-amber-400 bg-amber-500/15' :
    'text-slate-600 dark:text-slate-400 bg-slate-500/15'

  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold', color)}>
      {score}
    </span>
  )
}

export default function LeadsPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedLead, setSelectedLead] = useState(null)
  const debouncedSearch = useDebounce(search)

  const filtered = useMemo(() => {
    return leads.filter((lead) => {
      const matchesSearch =
        !debouncedSearch ||
        lead.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        lead.email.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        lead.interest.toLowerCase().includes(debouncedSearch.toLowerCase())
      const matchesStatus = statusFilter === 'all' || lead.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [debouncedSearch, statusFilter])

  const agents = users.filter((u) => u.role !== 'Admin' || u.id === 'u1')

  const handleAssign = (agentId) => {
    const agent = users.find((u) => u.id === agentId)
    if (selectedLead && agent) {
      setSelectedLead({ ...selectedLead, assignedTo: agent.name, assignedToId: agent.id })
    }
  }

  return (
    <div>
      <PageHeader
        title="Leads"
        description={`${filtered.length} leads in your pipeline`}
      />

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <Input
            placeholder="Search leads by name, email, or interest..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className={cn(
              'px-4 py-2 rounded-xl text-sm font-medium transition-colors',
              statusFilter === 'all'
                ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700',
            )}
          >
            All
          </button>
          {LEAD_STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-medium transition-colors',
                statusFilter === status
                  ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700',
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400">Lead</th>
                <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400">Status</th>
                <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400">Score</th>
                <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400">Budget</th>
                <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400">Interest</th>
                <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400">Source</th>
                <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400">Agent</th>
                <th className="text-left p-4 font-medium text-slate-600 dark:text-slate-400">Last contact</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((lead) => (
                <tr
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/30 cursor-pointer"
                >
                  <td className="p-4">
                    <p className="font-medium text-slate-900 dark:text-white">{lead.name}</p>
                    <p className="text-xs text-slate-500">{lead.email}</p>
                  </td>
                  <td className="p-4"><Badge status={lead.status}>{lead.status}</Badge></td>
                  <td className="p-4"><ScoreBadge score={lead.score} /></td>
                  <td className="p-4 text-slate-600 dark:text-slate-300">{lead.budget}</td>
                  <td className="p-4 text-slate-600 dark:text-slate-300 max-w-[180px] truncate">{lead.interest}</td>
                  <td className="p-4 text-slate-600 dark:text-slate-300">{lead.source}</td>
                  <td className="p-4 text-slate-600 dark:text-slate-300">{lead.assignedTo}</td>
                  <td className="p-4 text-slate-500">{formatRelativeTime(lead.lastContact)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Drawer
        open={!!selectedLead}
        onClose={() => setSelectedLead(null)}
        title={selectedLead?.name || 'Lead details'}
      >
        {selectedLead && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Avatar name={selectedLead.name} size="lg" />
              <div>
                <div className="flex items-center gap-2">
                  <Badge status={selectedLead.status}>{selectedLead.status}</Badge>
                  <ScoreBadge score={selectedLead.score} />
                </div>
                <p className="text-sm text-slate-500 mt-1">{selectedLead.email}</p>
                <p className="text-sm text-slate-500">{selectedLead.phone}</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-br from-brand-500/10 to-cyan-500/10 border border-brand-500/20">
              <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wide mb-2">
                AI Summary
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300">{selectedLead.aiSummary}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-slate-500">Budget</p>
                <p className="font-medium text-slate-900 dark:text-white">{selectedLead.budget}</p>
              </div>
              <div>
                <p className="text-slate-500">Interest</p>
                <p className="font-medium text-slate-900 dark:text-white">{selectedLead.interest}</p>
              </div>
              <div>
                <p className="text-slate-500">Source</p>
                <p className="font-medium text-slate-900 dark:text-white">{selectedLead.source}</p>
              </div>
              <div>
                <p className="text-slate-500">Created</p>
                <p className="font-medium text-slate-900 dark:text-white">
                  {formatRelativeTime(selectedLead.createdAt)}
                </p>
              </div>
            </div>

            <div>
              <label htmlFor="assign-agent" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Assign agent
              </label>
              <select
                id="assign-agent"
                value={selectedLead.assignedToId}
                onChange={(e) => handleAssign(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100"
              >
                {users.map((user) => (
                  <option key={user.id} value={user.id}>{user.name} ({user.role})</option>
                ))}
              </select>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Calendar size={16} /> Activity timeline
              </h3>
              <div className="space-y-4">
                {selectedLead.activity.map((item) => {
                  const Icon = activityIcons[item.type] || FileText
                  return (
                    <div key={item.id} className="flex gap-3">
                      <div className="shrink-0 w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                        <Icon size={14} className="text-slate-500" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-900 dark:text-white">{item.text}</p>
                        <p className="text-xs text-slate-500">{formatRelativeTime(item.time)}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  )
}
