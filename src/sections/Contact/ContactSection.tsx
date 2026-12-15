import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Check, Mail, MessageCircle } from 'lucide-react'
import { PACKAGES } from '../../data/packages'
import './creativeDesk.css'

const SERVICE_OPTIONS = [
  'Branding',
  'Social Media',
  'Content Production',
  'Influencer Marketing',
  'Graphic Design',
  'Motion Graphics',
  'Campaign Strategy',
  'Other',
] as const

interface ContactSectionProps {
  preselectedPackage: string | null
  onClearPackage: () => void
}

interface FormErrors {
  fullName?: string
  email?: string
  details?: string
}

export function ContactSection({ preselectedPackage, onClearPackage }: ContactSectionProps) {
  const deskRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const section = deskRef.current
    if (!section || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        section.classList.add('zs-desk-entered')
        observer.disconnect()
      }
    }, { threshold: 0.12 })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [selectedPackage, setSelectedPackage] = useState<string>('')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [company, setCompany] = useState('')
  const [budget, setBudget] = useState('')
  const [details, setDetails] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [readyToSend, setReadyToSend] = useState(false)

  useEffect(() => {
    if (preselectedPackage) {
      setSelectedPackage(preselectedPackage)
      setReadyToSend(false)
      setSelectedServices((prev) => prev.includes('Social Media') ? prev : [...prev, 'Social Media'])
    }
  }, [preselectedPackage])

  const toggleService = (service: string) => {
    setReadyToSend(false)
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service],
    )
  }

  const validate = (): boolean => {
    const nextErrors: FormErrors = {}
    if (!fullName.trim()) nextErrors.fullName = 'Please enter your full name.'
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!details.trim() || details.trim().length < 10) {
      nextErrors.details = 'Please share a brief note about your project (at least 10 characters).'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const buildSummaryText = () => {
    return [
      `New Project Enquiry — Zync Socials`,
      `Name: ${fullName}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      company ? `Brand / Company: ${company}` : null,
      `Services: ${selectedServices.length ? selectedServices.join(', ') : 'Not specified'}`,
      selectedPackage ? `Package: ${selectedPackage}` : null,
      budget ? `Estimated Budget: ${budget}` : null,
      `Project Details: ${details}`,
    ]
      .filter(Boolean)
      .join('\n')
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) {
      setReadyToSend(false)
      return
    }
    setReadyToSend(true)
  }

  const mailtoHref = `mailto:zyncsocials@gmail.com?subject=${encodeURIComponent(
    `Project Enquiry from ${fullName || 'New Client'}`,
  )}&body=${encodeURIComponent(buildSummaryText())}`

  const whatsappHref = `https://wa.me/919908782847?text=${encodeURIComponent(buildSummaryText())}`

  return (
    <section ref={deskRef} id="contact" aria-labelledby="contact-heading" className="zs-contact-desk">
      <div className="zs-desk-stage">
        <div className="zs-desk-layout">
          <div className="zs-desk-note">
            <span className="zs-desk-label">06 / Contact us</span>
            <h2 id="contact-heading">Got a project <em>in mind?</em></h2>
            <svg className="zs-desk-ink" viewBox="0 0 240 16" preserveAspectRatio="none" aria-hidden="true"><path d="M3 12 Q100 -1 236 6 M24 15 Q120 4 202 12" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" fill="none"/></svg>
            <p>Tell us about your brand and what you want to create.</p>
            <address className="zs-desk-address">
              <strong>Zync Socials — Surat, Gujarat, India</strong>
              <a href="mailto:zyncsocials@gmail.com">zyncsocials@gmail.com</a>
              <a href="https://wa.me/919908782847" target="_blank" rel="noreferrer">+91 9908782847</a>
              <a href="https://www.instagram.com/zyncsocials/" target="_blank" rel="noreferrer">@zyncsocials</a>
            </address>
          </div>
          <form className="zs-desk-brief" onSubmit={handleSubmit} onChange={() => setReadyToSend(false)} noValidate>
            <div className="zs-desk-brief-head"><div><span className="zs-desk-label">The first step</span><h3>Your project brief.</h3></div><span className="zs-desk-number" aria-hidden="true">01</span></div>
            <fieldset className="zs-desk-group">
              <legend className="zs-desk-label">What can we help you with?</legend>
              <div className="zs-desk-stickers">
                {SERVICE_OPTIONS.map(service => <button key={service} type="button" aria-pressed={selectedServices.includes(service)} onClick={() => toggleService(service)} className="zs-desk-chip">{selectedServices.includes(service) && <Check size={13} aria-hidden="true"/>}{service}</button>)}
              </div>
            </fieldset>
            <fieldset className="zs-desk-group">
              <legend className="zs-desk-label">Selected package (optional)</legend>
              <div className="zs-desk-packages">
                {[{value:'',name:'No package'}, ...PACKAGES.map(p=>({value:p.name+' ('+p.postsLabel+')',name:p.name}))].map(p=><label key={p.name}><input type="radio" name="contactPackage" value={p.value} checked={selectedPackage===p.value} onChange={()=>{setSelectedPackage(p.value);setReadyToSend(false);onClearPackage();if(p.value)setSelectedServices(prev=>prev.includes('Social Media')?prev:[...prev,'Social Media'])}}/>{p.name}</label>)}
              </div>
            </fieldset>
            <div className="zs-desk-fields">
              <div className="zs-desk-field">
                <label htmlFor="fullName">Full name *</label>
                <input id="fullName" name="fullName" autoComplete="name" required value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Your name" aria-invalid={!!errors.fullName} aria-describedby={errors.fullName?'desk-name-error':undefined}/>
                {errors.fullName && <p className="zs-desk-error" id="desk-name-error">{errors.fullName}</p>}
              </div>
              <div className="zs-desk-field">
                <label htmlFor="email">Email *</label>
                <input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@brand.com" aria-invalid={!!errors.email} aria-describedby={errors.email?'desk-email-error':undefined}/>
                {errors.email && <p className="zs-desk-error" id="desk-email-error">{errors.email}</p>}
              </div>
              <div className="zs-desk-field">
                <label htmlFor="phone">Phone number (optional)</label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 ..."/>
              </div>
              <div className="zs-desk-field">
                <label htmlFor="company">Company or brand</label>
                <input id="company" name="company" autoComplete="organization" value={company} onChange={e=>setCompany(e.target.value)} placeholder="Brand name"/>
              </div>
              <div className="zs-desk-field zs-desk-wide">
                <label htmlFor="budget">Estimated budget</label>
                <select id="budget" name="budget" value={budget} onChange={e=>setBudget(e.target.value)}>
                  <option value="">Select a range (optional)</option>
                  <option>Under ₹50,000 / month</option>
                  <option>₹50,000 – ₹1,00,000 / month</option>
                  <option>₹1,00,000+ / project or retainer</option>
                  <option>Let's discuss</option>
                </select>
              </div>
              <div className="zs-desk-field zs-desk-wide">
                <label htmlFor="details">Project details *</label>
                <textarea id="details" name="details" rows={4} required value={details} onChange={e=>setDetails(e.target.value)} placeholder="Tell us about your brand, timeline and goals..." aria-invalid={!!errors.details} aria-describedby={errors.details?'desk-details-error':undefined}/>
                {errors.details && <p className="zs-desk-error" id="desk-details-error">{errors.details}</p>}
              </div>
            </div>
            <button type="submit" className="zs-desk-submit">Preview enquiry ↗</button>
            <p className="zs-desk-hint">Review your details, then choose email or WhatsApp. Nothing is sent automatically.</p>
            {readyToSend && <div className="zs-desk-review" role="status">
              <strong>Review your enquiry before sending:</strong>
              <pre>{buildSummaryText()}</pre>
              <div className="zs-desk-send">
                <a href={mailtoHref}><Mail size={16} aria-hidden="true"/>Send via Email</a>
                <a href={whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={16} aria-hidden="true"/>Send via WhatsApp</a>
              </div>
            </div>}
          </form>
        </div>
        <span className="zs-desk-pencil" aria-hidden="true"/>
      </div>
    </section>
  )
}
