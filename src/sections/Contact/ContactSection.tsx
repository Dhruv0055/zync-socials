import { useEffect, useState, type FormEvent } from 'react'
import { Check, Mail, MessageCircle } from 'lucide-react'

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
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-transparent py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Invitation & Service Multi-Selection */}
          <div className="lg:col-span-5">
            <span className="text-xs font-bold tracking-[0.16em] text-[#2347D9] uppercase">
              Contact us
            </span>
            <h2 id="contact-heading" className="section-display mt-2 text-[#171717]">
              Let&apos;s create something worth noticing.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#62636C]">
              Tell us about your brand and what you want to create.
            </p>

            {/* Multi-Select Services */}
            <div className="mt-8">
              <p className="text-xs font-bold tracking-wider text-[#171717] uppercase">
                Select Services
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {SERVICE_OPTIONS.map((service) => {
                  const selected = selectedServices.includes(service)
                  return (
                    <button
                      key={service}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleService(service)}
                      className={`inline-flex items-center gap-1.5 py-2 text-xs font-semibold transition-colors md:text-sm ${
                        selected
                          ? 'text-[#2347D9] underline underline-offset-4'
                          : 'text-[#62636C] hover:text-[#2347D9]'
                      }`}
                    >
                      {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      {service}
                    </button>
                  )
                })}
              </div>

              <p className="mt-4 text-sm font-medium text-[#2347D9]" aria-live="polite">
                {selectedServices.length > 0
                  ? `Ready to inquire about: ${selectedServices.join(', ')}.`
                  : 'Select one or more services above.'}
              </p>
            </div>

            {/* Direct Contact Details */}
            <div className="mt-10 space-y-3 text-sm">
              <p className="font-bold text-[#171717]">Zync Socials — Surat, Gujarat, India</p>
              <p>
                <span className="text-[#62636C]">Email: </span>
                <a
                  href="mailto:zyncsocials@gmail.com"
                  className="font-semibold text-[#2347D9] hover:underline"
                >
                  zyncsocials@gmail.com
                </a>
              </p>
              <p>
                <span className="text-[#62636C]">Phone / WhatsApp: </span>
                <a
                  href="https://wa.me/919908782847"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#171717] hover:text-[#2347D9]"
                >
                  +91 9908782847
                </a>
              </p>
              <p>
                <span className="text-[#62636C]">Instagram: </span>
                <a
                  href="https://www.instagram.com/zyncsocials/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#171717] hover:text-[#2347D9]"
                >
                  @zyncsocials
                </a>
              </p>
            </div>
          </div>

          {/* Right: Accessible Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              onChange={() => setReadyToSend(false)}
              noValidate
              className="py-4"
            >
              {selectedPackage && (
                <div className="mb-6 flex items-center justify-between py-3 text-sm">
                  <span>
                    Selected package: <strong className="text-[#2347D9]">{selectedPackage}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPackage('')
                      setReadyToSend(false)
                      onClearPackage()
                    }}
                    className="text-xs font-semibold text-[#62636C] hover:text-[#171717]"
                  >
                    Remove
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-bold text-[#171717]">
                    Full name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full border-0 border-b border-[#62636C]/45 bg-transparent px-0 py-3 text-sm text-[#171717] focus:border-[#2347D9] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-[#171717]">
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@brand.com"
                    className="mt-1.5 w-full border-0 border-b border-[#62636C]/45 bg-transparent px-0 py-3 text-sm text-[#171717] focus:border-[#2347D9] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-bold text-[#171717]">
                    Phone number (optional)
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="mt-1.5 w-full border-0 border-b border-[#62636C]/45 bg-transparent px-0 py-3 text-sm text-[#171717] focus:border-[#2347D9] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-xs font-bold text-[#171717]">
                    Company or brand
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Brand name"
                    className="mt-1.5 w-full border-0 border-b border-[#62636C]/45 bg-transparent px-0 py-3 text-sm text-[#171717] focus:border-[#2347D9] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="budget" className="block text-xs font-bold text-[#171717]">
                    Estimated budget
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="mt-1.5 w-full border-0 border-b border-[#62636C]/45 bg-transparent px-0 py-3 text-sm text-[#171717] focus:border-[#2347D9] focus:outline-none"
                  >
                    <option value="">Select a range (optional)</option>
                    <option value="Under ₹50,000 / month">Under ₹50,000 / month</option>
                    <option value="₹50,000 – ₹1,00,000 / month">₹50,000 – ₹1,00,000 / month</option>
                    <option value="₹1,00,000+ / project or retainer">
                      ₹1,00,000+ / project or retainer
                    </option>
                    <option value="Let's discuss">Let&apos;s discuss</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="details" className="block text-xs font-bold text-[#171717]">
                    Project details *
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={4}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Tell us about your brand, timeline, and goals..."
                    className="mt-1.5 w-full border-0 border-b border-[#62636C]/45 bg-transparent px-0 py-3 text-sm text-[#171717] focus:border-[#2347D9] focus:outline-none"
                  />
                  {errors.details && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors.details}</p>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-[#2347D9] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1B38B3]"
                >
                  Preview enquiry
                </button>
                <span className="text-xs text-[#62636C]">
                  Review your details, then choose email or WhatsApp. Nothing is sent automatically.
                </span>
              </div>

              {readyToSend && (
                <div
                  role="status"
                  className="mt-6 py-5"
                >
                  <p className="text-sm font-bold text-[#171717]">
                    Review your enquiry before sending:
                  </p>
                  <pre className="mt-3 whitespace-pre-wrap break-words border border-[#E1E3EB] bg-white p-4 font-sans text-sm leading-relaxed">{buildSummaryText()}</pre>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2347D9]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Send via Email
                    </a>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#2347D9] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1B38B3]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
