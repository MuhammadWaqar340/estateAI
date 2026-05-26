import { Link } from 'react-router-dom'
import { Bot, Mail, MapPin } from 'lucide-react'
import Logo from '../common/Logo'

export default function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Logo size="sm" />
            <p className="text-sm text-slate-500 mt-4 max-w-sm leading-relaxed">
              AI-powered property discovery for modern buyers. Find, compare, and connect — worldwide.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link to="/properties" className="hover:text-brand-600 dark:hover:text-brand-400">Browse properties</Link></li>
              <li><Link to="/chat" className="hover:text-brand-600 dark:hover:text-brand-400">AI assistant</Link></li>
              <li><Link to="/signup" className="hover:text-brand-600 dark:hover:text-brand-400">List your agency</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li className="flex items-center gap-2"><Mail size={14} /> hello@estateai.com</li>
              <li className="flex items-center gap-2"><MapPin size={14} /> Global · Remote-first</li>
              <li className="flex items-center gap-2"><Bot size={14} /> 24/7 AI support</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between gap-4 text-sm text-slate-500">
          <p>© 2026 Estate AI. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-brand-600">Privacy</a>
            <a href="#terms" className="hover:text-brand-600">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
