import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import FormField from '../components/ui/FormField'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setSent(true)
    setLoading(false)
  }

  if (sent) {
    return (
      <div className="text-center">
        <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="text-emerald-500" size={28} />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Check your email</h1>
        <p className="text-slate-500 text-sm mb-6">
          If an account exists for <strong className="text-slate-700 dark:text-slate-300">{email}</strong>,
          you will receive a reset link shortly.
        </p>
        <p className="text-xs text-slate-400 mb-6">
          (Mock UI — backend will send real emails when connected.)
        </p>
        <Link to="/login">
          <Button variant="outline" icon={ArrowLeft}>Back to sign in</Button>
        </Link>
      </div>
    )
  }

  return (
    <div>
      <Link
        to="/login"
        className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-brand-600 dark:hover:text-brand-400 mb-6"
      >
        <ArrowLeft size={16} /> Back to sign in
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Reset password</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
          Enter your email and we&apos;ll send you a reset link
        </p>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <FormField
            id="email"
            label="Email"
            type="email"
            icon={Mail}
            placeholder="you@agency.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? 'Sending...' : 'Send reset link'}
          </Button>
        </form>
      </Card>
    </div>
  )
}
