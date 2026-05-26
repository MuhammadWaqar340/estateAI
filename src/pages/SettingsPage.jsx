import { useState } from 'react'
import { Tabs, Tab, Box } from '@mui/material'
import PageHeader from '../components/common/PageHeader'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { useAuth } from '../hooks/useAuth'

const TAB_PANELS = [
  { id: 'company', label: 'Company' },
  { id: 'ai', label: 'AI customization' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'billing', label: 'Billing' },
]

function TabPanel({ children, value, index }) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  )
}

export default function SettingsPage() {
  const [tab, setTab] = useState(0)
  const { user } = useAuth()

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Configure your agency, AI assistant, and integrations."
      />

      <Card className="p-6">
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            borderBottom: 1,
            borderColor: 'divider',
            '& .MuiTab-root': { textTransform: 'none', fontWeight: 500, minHeight: 48 },
            '& .Mui-selected': { color: '#7c3aed !important' },
            '& .MuiTabs-indicator': { backgroundColor: '#7c3aed' },
          }}
        >
          {TAB_PANELS.map((panel) => (
            <Tab key={panel.id} label={panel.label} />
          ))}
        </Tabs>

        <TabPanel value={tab} index={0}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Company name</label>
              <Input icon={null} defaultValue={user?.company || ''} />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Admin email</label>
              <Input icon={null} defaultValue={user?.email || ''} type="email" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Office address</label>
              <Input icon={null} defaultValue="350 Fifth Avenue, New York, NY 10118" />
            </div>
            <div className="md:col-span-2">
              <Button>Save company settings</Button>
            </div>
          </div>
        </TabPanel>

        <TabPanel value={tab} index={1}>
          <div className="space-y-6 max-w-3xl">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">AI assistant name</label>
              <Input icon={null} defaultValue="Estate AI Assistant" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Default language</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100">
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
                <option>Arabic</option>
                <option>Portuguese</option>
                <option>Chinese (Simplified)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Default currency</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100">
                <option>USD — US Dollar</option>
                <option>EUR — Euro</option>
                <option>GBP — British Pound</option>
                <option>AED — UAE Dirham</option>
                <option>AUD — Australian Dollar</option>
                <option>CAD — Canadian Dollar</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Tone & style</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100">
                <option>Professional & friendly</option>
                <option>Formal</option>
                <option>Casual</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Custom instructions</label>
              <textarea
                rows={4}
                defaultValue="Always mention available financing options. Prioritize premium waterfront and downtown properties for high-value clients."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
              />
            </div>
            <Button>Save AI settings</Button>
          </div>
        </TabPanel>

        <TabPanel value={tab} index={2}>
          <div className="space-y-6 max-w-3xl">
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">WhatsApp Business connected</p>
              <p className="text-xs text-slate-500 mt-1">+1 212 555 0147 · Last synced 2 hours ago</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Business phone</label>
              <Input icon={null} defaultValue="+1 212 555 0147" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Auto-reply delay (seconds)</label>
              <Input icon={null} defaultValue="2" type="number" />
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" id="whatsapp-ai" defaultChecked className="rounded border-slate-300" />
              <label htmlFor="whatsapp-ai" className="text-sm text-slate-700 dark:text-slate-300">
                Enable AI auto-responses on WhatsApp
              </label>
            </div>
            <Button>Update WhatsApp settings</Button>
          </div>
        </TabPanel>

        <TabPanel value={tab} index={3}>
          <div className="space-y-4 max-w-3xl">
            {[
              { id: 'new-lead', label: 'New lead notifications', desc: 'Get notified when a new lead is created' },
              { id: 'hot-lead', label: 'Hot lead alerts', desc: 'Instant alerts for high-score leads' },
              { id: 'ai-complete', label: 'AI conversation completed', desc: 'When AI finishes a customer conversation' },
              { id: 'weekly-report', label: 'Weekly analytics report', desc: 'Email summary every Monday' },
            ].map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-800"
              >
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">{item.label}</p>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded border-slate-300 w-5 h-5" />
              </div>
            ))}
            <Button>Save notification preferences</Button>
          </div>
        </TabPanel>

        <TabPanel value={tab} index={4}>
          <div className="space-y-6 max-w-3xl">
            <div className="p-6 rounded-xl bg-gradient-to-br from-brand-500/10 to-cyan-500/10 border border-brand-500/20">
              <p className="text-sm text-slate-500">Current plan</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">Professional</p>
              <p className="text-brand-600 dark:text-brand-400 font-medium">$349 / month</p>
              <p className="text-sm text-slate-500 mt-2">Renews on June 1, 2026</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Payment method</label>
              <Input icon={null} defaultValue="•••• •••• •••• 4242" />
            </div>
            <div className="flex gap-3">
              <Button>Upgrade plan</Button>
              <Button variant="outline">View invoices</Button>
            </div>
          </div>
        </TabPanel>
      </Card>
    </div>
  )
}
