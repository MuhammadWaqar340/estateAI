import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Bot, Building2, Users, MessageCircle, BarChart3, Zap,
  ArrowRight, Check, ChevronDown, Sparkles,
} from 'lucide-react'
import Logo from '../components/common/Logo'
import ThemeToggle from '../components/common/ThemeToggle'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { features, testimonials, pricingPlans, faqs } from '../data/landing'
import { dashboardStats } from '../data/analytics'
import { properties } from '../data/properties'

const featureIcons = { Bot, Building2, Users, MessageCircle, BarChart3, Zap }

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
}

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
          <Logo size="sm" />
          <nav className="hidden md:flex items-center gap-8 text-sm text-slate-600 dark:text-slate-400">
            <a href="#features" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">FAQ</a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <Link to="/login" className="hidden sm:block">
              <Button size="sm" variant="ghost">Log in</Button>
            </Link>
            <Link to="/signup">
              <Button size="sm">Start free trial</Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-500/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-600 dark:text-brand-400 text-sm font-medium mb-8">
              <Sparkles size={16} />
              AI-powered real estate sales — worldwide
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6">
              Your 24/7 AI{' '}
              <span className="gradient-text">Sales Employee</span>
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10">
              Estate AI handles property inquiries, matches listings, scores leads, and closes deals —
              so your team focuses on what matters most.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup">
                <Button size="lg" icon={ArrowRight} iconPosition="right">
                  Start free trial
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline">
                  Log in
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-16 max-w-3xl mx-auto"
          >
            <Card glass className="p-6 gradient-border">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-cyan-500 flex items-center justify-center">
                  <Bot size={16} className="text-white" />
                </div>
                <span className="text-sm font-medium">AI Chat Demo</span>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-end">
                  <div className="bg-brand-600 text-white px-4 py-2 rounded-2xl rounded-br-md max-w-[80%]">
                    I need a 3-bedroom home in Manhattan under $2M
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-slate-100 dark:bg-slate-800 px-4 py-3 rounded-2xl rounded-bl-md max-w-[90%] text-slate-700 dark:text-slate-300">
                    I found 3 matching properties in Manhattan within your budget. Modern Townhouse — $1.85M...
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      <section id="features" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Everything you need to sell smarter</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              From AI conversations to intelligent lead scoring — built for real estate agencies worldwide.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = featureIcons[feature.icon]
              return (
                <motion.div
                  key={feature.title}
                  {...fadeUp}
                  transition={{ delay: index * 0.08 }}
                >
                  <Card hover className="p-6 h-full">
                    <div className="p-3 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 w-fit mb-4">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{feature.description}</p>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-slate-100/50 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Powerful dashboard at a glance</h2>
            <p className="text-slate-600 dark:text-slate-400">Real-time stats, leads, and AI conversations in one place.</p>
          </motion.div>
          <motion.div {...fadeUp}>
            <Card glass className="p-6 lg:p-8 overflow-hidden">
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
                {dashboardStats.map((stat) => (
                  <div key={stat.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                    <p className="text-xs text-slate-500">{stat.label}</p>
                    <p className="text-xl font-bold mt-1">{stat.value}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {properties.slice(0, 3).map((p) => (
                  <div key={p.id} className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                    <img src={p.image} alt={p.title} className="w-full h-32 object-cover" />
                    <div className="p-3">
                      <p className="font-medium text-sm truncate">{p.title}</p>
                      <p className="text-xs text-brand-600 dark:text-brand-400">{p.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Analytics that drive decisions</h2>
            <p className="text-slate-600 dark:text-slate-400">Track leads, revenue, AI engagement, and conversion rates.</p>
          </motion.div>
          <motion.div {...fadeUp}>
            <Card className="p-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Lead growth', value: '+89%', color: 'from-brand-500 to-brand-600' },
                  { label: 'Revenue', value: '$12.4M', color: 'from-cyan-500 to-cyan-600' },
                  { label: 'AI conversations', value: '1,842', color: 'from-violet-500 to-violet-600' },
                  { label: 'Conversion', value: '24.8%', color: 'from-emerald-500 to-emerald-600' },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <div className={`h-24 rounded-xl bg-gradient-to-t ${item.color} opacity-80 mb-3 flex items-end justify-center pb-2`}>
                      <BarChart3 className="text-white/80" size={32} />
                    </div>
                    <p className="text-2xl font-bold">{item.value}</p>
                    <p className="text-sm text-slate-500">{item.label}</p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-slate-100/50 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Trusted by leading agencies</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, index) => (
              <motion.div key={t.author} {...fadeUp} transition={{ delay: index * 0.1 }}>
                <Card className="p-6 h-full">
                  <p className="text-slate-700 dark:text-slate-300 mb-6">&ldquo;{t.quote}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt={t.author} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <p className="font-semibold">{t.author}</p>
                      <p className="text-sm text-slate-500">{t.role}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Simple, transparent pricing</h2>
            <p className="text-slate-600 dark:text-slate-400">Start free, scale as your agency grows.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingPlans.map((plan, index) => (
              <motion.div key={plan.name} {...fadeUp} transition={{ delay: index * 0.1 }}>
                <Card
                  className={`p-8 h-full ${plan.popular ? 'ring-2 ring-brand-500 relative' : ''}`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-brand-600 text-white text-xs font-medium">
                      Most popular
                    </span>
                  )}
                  <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                  <p className="text-sm text-slate-500 mb-4">{plan.description}</p>
                  <p className="text-3xl font-bold mb-6">
                    {plan.price}
                    <span className="text-base font-normal text-slate-500">{plan.period}</span>
                  </p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <Check size={16} className="text-emerald-500 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/signup">
                    <Button
                      variant={plan.popular ? 'primary' : 'outline'}
                      className="w-full"
                    >
                      Get started
                    </Button>
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-24 lg:py-32 bg-slate-100/50 dark:bg-slate-900/30">
        <div className="max-w-3xl mx-auto px-4 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Frequently asked questions</h2>
          </motion.div>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div key={faq.question} {...fadeUp}>
                <Card className="overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-medium">{faq.question}</span>
                    <ChevronDown
                      size={20}
                      className={`text-slate-400 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 text-center">
          <motion.div {...fadeUp}>
            <Card glass className="p-12 gradient-border">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Ready to hire your AI sales team?
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
                Join hundreds of real estate agencies worldwide using Estate AI to close more deals, faster.
              </p>
              <Link to="/signup">
                <Button size="lg" icon={ArrowRight} iconPosition="right">
                  Start free trial
                </Button>
              </Link>
            </Card>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <Logo size="sm" />
          <p className="text-sm text-slate-500">© 2026 Estate AI. Built for real estate agencies worldwide.</p>
        </div>
      </footer>
    </div>
  )
}
