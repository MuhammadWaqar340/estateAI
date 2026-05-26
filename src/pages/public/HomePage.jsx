import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Building2 } from 'lucide-react'
import AISearchBar from '../../components/public/AISearchBar'
import FeaturedProperties from '../../components/public/FeaturedProperties'
import WhyEstateAI from '../../components/public/WhyEstateAI'
import TestimonialsSection from '../../components/public/TestimonialsSection'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { publicProperties } from '../../data/publicProperties'

export default function HomePage() {
  return (
    <>
      <section className="relative pt-16 pb-24 lg:pt-24 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-500/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-600 dark:text-brand-400 text-sm font-medium mb-8">
              <Sparkles size={16} />
              AI-powered property discovery
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6">
              Find Your Dream Property{' '}
              <span className="gradient-text">with AI</span>
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10">
              Smart AI-powered real estate recommendations for modern buyers.
            </p>

            <AISearchBar large />

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
              <Link to="/properties">
                <Button size="lg" icon={Building2}>Browse all properties</Button>
              </Link>
              <Link to="/chat">
                <Button size="lg" variant="outline" icon={Sparkles}>Talk to AI assistant</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <FeaturedProperties properties={publicProperties} />

      <WhyEstateAI />

      <TestimonialsSection />

      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 lg:px-8">
          <Card glass className="p-12 text-center gradient-border">
            <h2 className="text-3xl font-bold mb-4">Ready to find your next home?</h2>
            <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-lg mx-auto">
              Let our AI assistant search thousands of listings and recommend the perfect match for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/chat">
                <Button size="lg" icon={Sparkles}>Start AI search</Button>
              </Link>
              <Link to="/properties">
                <Button size="lg" variant="outline" icon={ArrowRight} iconPosition="right">
                  Explore listings
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </>
  )
}
