import { useState, useEffect } from 'react'

/* ───────── Icons (inline SVG components) ───────── */
const Icons = {
  Zap: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
  Shield: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
  Chart: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
  Globe: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  Code: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
  Clock: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  Check: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>,
  ChevronDown: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>,
  Menu: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>,
  X: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>,
  ArrowRight: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>,
  Star: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>,
  Quote: () => <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-500/30" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>,
}

/* ───────── Data ───────── */
const navLinks = ['Features', 'Pricing', 'Testimonials', 'FAQ']

const features = [
  { icon: 'Zap', title: 'Lightning Fast', desc: 'Sub-50ms response times globally. Your users never wait.' },
  { icon: 'Shield', title: 'Enterprise Security', desc: 'SOC 2 Type II certified. End-to-end encryption at rest and in transit.' },
  { icon: 'Chart', title: 'Advanced Analytics', desc: 'Real-time dashboards with custom metrics, funnels, and cohort analysis.' },
  { icon: 'Globe', title: 'Global CDN', desc: '200+ edge locations worldwide. Content delivered from the nearest node.' },
  { icon: 'Code', title: 'Developer First', desc: 'RESTful APIs, SDKs in 12 languages, webhooks, and GraphQL support.' },
  { icon: 'Clock', title: '99.99% Uptime', desc: 'Redundant infrastructure across 3 regions with automatic failover.' },
]

const plans = [
  { name: 'Starter', monthly: 29, annual: 24, desc: 'Perfect for side projects and MVPs', features: ['5,000 API calls/mo', '2 team members', 'Community support', 'Basic analytics', '1 GB storage'], cta: 'Start Free Trial' },
  { name: 'Pro', monthly: 79, annual: 66, desc: 'For growing teams shipping fast', features: ['100,000 API calls/mo', '10 team members', 'Priority support', 'Advanced analytics', '50 GB storage', 'Custom domains', 'Webhooks'], cta: 'Start Free Trial', popular: true },
  { name: 'Enterprise', monthly: 249, annual: 207, desc: 'For organizations at scale', features: ['Unlimited API calls', 'Unlimited members', 'Dedicated support', 'Custom analytics', '1 TB storage', 'SSO & SAML', 'SLA guarantee', 'Custom contracts'], cta: 'Contact Sales' },
]

const testimonials = [
  { name: 'Sarah Chen', role: 'CTO at Flowbase', text: "We migrated from our in-house solution and saw a 40% reduction in infrastructure costs. The developer experience is unmatched.", avatar: 'SC' },
  { name: 'Marcus Johnson', role: 'Founder of Stackly', text: "This platform scaled with us from 100 to 100,000 users without a single configuration change. Absolutely incredible.", avatar: 'MJ' },
  { name: 'Elena Rodriguez', role: 'VP Engineering at Nimbus', text: "The API documentation is the best I've ever seen. Our team was productive on day one. Support response time averages 12 minutes.", avatar: 'ER' },
  { name: 'David Park', role: 'Lead Dev at Quantum', text: "We evaluated 8 platforms. This was the only one that checked every box — performance, security, developer experience, and pricing.", avatar: 'DP' },
]

const faqs = [
  { q: 'How does the free trial work?', a: 'You get 14 days of full Pro features with no credit card required. At the end, you can choose a plan or downgrade to our free tier with limited API calls.' },
  { q: 'Can I change plans at any time?', a: 'Absolutely. Upgrade or downgrade at any time. When upgrading, you get immediate access to new features. When downgrading, changes take effect at the next billing cycle.' },
  { q: 'What happens if I exceed my API limits?', a: "We never hard-cut your service. You'll get notified at 80% and 100% usage. Overages are billed at a fair per-call rate, or you can set hard limits in your dashboard." },
  { q: 'Do you offer refunds?', a: "Yes. If you're not satisfied within the first 30 days, we'll refund your payment in full — no questions asked." },
  { q: 'Is there an on-premise option?', a: 'Enterprise customers can deploy our platform in their own VPC or on-premise infrastructure. Contact our sales team for details.' },
]

/* ───────── Components ───────── */
function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-gray-950/80 backdrop-blur-xl border-b border-white/5' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-2xl font-bold gradient-text">NovaSaaS</a>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(l => <a key={l} href={`#${l.toLowerCase()}`} className="text-gray-400 hover:text-white transition-colors text-sm">{l}</a>)}
          <a href="#pricing" className="px-5 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium hover:opacity-90 transition-opacity">Get Started</a>
        </div>
        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>{open ? <Icons.X /> : <Icons.Menu />}</button>
      </div>
      {open && (
        <div className="md:hidden bg-gray-950/95 backdrop-blur-xl border-t border-white/5 px-6 py-4 space-y-4">
          {navLinks.map(l => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="block text-gray-400 hover:text-white transition-colors">{l}</a>)}
          <a href="#pricing" className="block text-center px-5 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium">Get Started</a>
        </div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-gray-950 to-gray-950" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-purple-500/10 rounded-full blur-3xl" />
      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-sm mb-8">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" /> Now in Public Beta
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
          <span className="text-white">Ship faster with</span><br />
          <span className="gradient-text">intelligent APIs</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          The modern API platform that helps engineering teams build, scale, and monitor production-grade applications — without the infrastructure headaches.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#pricing" className="group px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold text-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all flex items-center justify-center gap-2">
            Start Building Free <span className="group-hover:translate-x-1 transition-transform"><Icons.ArrowRight /></span>
          </a>
          <a href="#features" className="px-8 py-4 rounded-full border border-gray-700 text-gray-300 font-semibold text-lg hover:border-gray-500 hover:text-white transition-all">
            See Features
          </a>
        </div>
        <div className="mt-16 flex items-center justify-center gap-8 text-sm text-gray-500">
          <span>Trusted by 2,000+ teams</span>
          <span>•</span>
          <span>50M+ API calls/day</span>
          <span>•</span>
          <span>99.99% uptime</span>
        </div>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Everything you need to ship</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Powerful features designed for modern engineering teams who refuse to compromise.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = Icons[f.icon]
            return (
              <div key={i} className="group p-8 rounded-2xl bg-gray-900/50 border border-gray-800/50 hover:border-blue-500/30 hover:bg-gray-900/80 transition-all duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-5 group-hover:scale-110 transition-transform">
                  <Icon />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  const [annual, setAnnual] = useState(true)
  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Simple, transparent pricing</h2>
          <p className="text-gray-400 text-lg mb-8">No hidden fees. No surprises. Cancel anytime.</p>
          <div className="inline-flex items-center gap-3 bg-gray-900 rounded-full p-1">
            <button onClick={() => setAnnual(false)} className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${!annual ? 'bg-white text-gray-900' : 'text-gray-400 hover:text-white'}`}>Monthly</button>
            <button onClick={() => setAnnual(true)} className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${annual ? 'bg-white text-gray-900' : 'text-gray-400 hover:text-white'}`}>Annual <span className="text-green-400 text-xs ml-1">Save 20%</span></button>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div key={i} className={`relative p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 ${plan.popular ? 'bg-gradient-to-b from-blue-500/10 to-purple-500/10 border-2 border-blue-500/30' : 'bg-gray-900/50 border border-gray-800/50 hover:border-gray-700'}`}>
              {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-bold">MOST POPULAR</div>}
              <h3 className="text-xl font-semibold text-white mb-1">{plan.name}</h3>
              <p className="text-gray-400 text-sm mb-6">{plan.desc}</p>
              <div className="mb-6">
                <span className="text-5xl font-bold text-white">${annual ? plan.annual : plan.monthly}</span>
                <span className="text-gray-400">/mo</span>
              </div>
              <button className={`w-full py-3 rounded-full font-semibold text-sm mb-8 transition-all ${plan.popular ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/25' : 'bg-gray-800 text-white hover:bg-gray-700'}`}>{plan.cta}</button>
              <ul className="space-y-3">
                {plan.features.map((feat, j) => (
                  <li key={j} className="flex items-center gap-3 text-gray-300 text-sm">
                    <span className="text-blue-400 flex-shrink-0"><Icons.Check /></span>{feat}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % testimonials.length), 5000)
    return () => clearInterval(t)
  }, [])
  return (
    <section id="testimonials" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Loved by engineers</h2>
          <p className="text-gray-400 text-lg">See what teams are saying about NovaSaaS.</p>
        </div>
        <div className="max-w-3xl mx-auto">
          <div className="relative bg-gray-900/50 border border-gray-800/50 rounded-2xl p-10">
            <Icons.Quote />
            <p className="text-xl text-gray-300 leading-relaxed mt-4 mb-8 min-h-[80px]">{testimonials[active].text}</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">{testimonials[active].avatar}</div>
              <div>
                <div className="text-white font-semibold">{testimonials[active].name}</div>
                <div className="text-gray-400 text-sm">{testimonials[active].role}</div>
              </div>
              <div className="ml-auto flex gap-1">{[...Array(5)].map((_, i) => <Icons.Star key={i} />)}</div>
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} className={`w-2 h-2 rounded-full transition-all ${i === active ? 'w-8 bg-blue-500' : 'bg-gray-700 hover:bg-gray-600'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [open, setOpen] = useState(null)
  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Frequently asked questions</h2>
          <p className="text-gray-400 text-lg">Can't find what you're looking for? <a href="#" className="text-blue-400 hover:underline">Contact support</a></p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-gray-800/50 rounded-xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-900/50 transition-colors">
                <span className="text-white font-medium">{faq.q}</span>
                <span className={`text-gray-400 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`}><Icons.ChevronDown /></span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${open === i ? 'max-h-40 pb-5 px-5' : 'max-h-0'}`}>
                <p className="text-gray-400 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  return (
    <section className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="relative rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 p-12 text-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/5 to-transparent" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Stay in the loop</h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">Get product updates, engineering insights, and early access to new features. No spam, ever.</p>
            {submitted ? (
              <div className="text-green-400 font-medium">Thanks! You're on the list. 🎉</div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSubmitted(true) }} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" className="flex-1 px-5 py-3 rounded-full bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors" />
                <button type="submit" className="px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all whitespace-nowrap">Subscribe</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const cols = [
    { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Documentation', 'API Reference'] },
    { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press Kit', 'Contact'] },
    { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Security'] },
  ]
  return (
    <footer className="border-t border-gray-800/50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <span className="text-2xl font-bold gradient-text">NovaSaaS</span>
            <p className="text-gray-400 text-sm mt-4 leading-relaxed">The modern API platform for engineering teams who ship fast and scale effortlessly.</p>
          </div>
          {cols.map((col, i) => (
            <div key={i}>
              <h4 className="text-white font-semibold mb-4">{col.title}</h4>
              <ul className="space-y-2">{col.links.map((l, j) => <li key={j}><a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2026 NovaSaaS. All rights reserved.</p>
          <div className="flex gap-6">
            {['Twitter', 'GitHub', 'LinkedIn', 'Discord'].map(s => <a key={s} href="#" className="text-gray-500 text-sm hover:text-white transition-colors">{s}</a>)}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white antialiased">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Newsletter />
      <Footer />
    </div>
  )
}
