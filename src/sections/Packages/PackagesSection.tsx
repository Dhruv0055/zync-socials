import { ArrowUpRight, Check } from 'lucide-react'
import { PACKAGES, type SocialPackage } from '../../data/packages'

interface PackagesSectionProps {
  onSelectPackage: (pkg: SocialPackage) => void
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  return (
    <section id="packages" aria-labelledby="packages-heading" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[.16em] text-[#2347D9]">Monthly retainers</span>
            <h2 id="packages-heading" className="section-display mt-2">Social media packages.</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#62636C] md:text-base">Find the right level of creative and strategic support for your brand. Custom pricing on request.</p>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <article key={pkg.id} className={`flex min-w-0 flex-col border p-6 md:p-8 ${pkg.featured ? 'border-[#2347D9] bg-[#F3F5FF]' : 'border-[#E1E3EB] bg-white'}`}>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#2347D9]">{pkg.featured ? 'For growing brands' : 'Monthly support'}</p>
              <h3 className="mt-4 text-3xl font-bold tracking-tight">{pkg.name}</h3>
              <p className="mt-5 flex flex-wrap items-baseline gap-2"><span className="text-5xl font-bold tracking-tight text-[#2347D9]">{pkg.postsCount}</span><span className="text-sm text-[#62636C]">posts per month</span></p>
              <p className="mt-4 min-h-[4.5rem] text-sm leading-relaxed text-[#62636C]">{pkg.description}</p>
              <ul className="mt-6 flex-1 space-y-3 border-t border-[#E1E3EB] pt-6">
                {pkg.inclusions.slice(1, 6).map(item => <li key={item} className="flex items-start gap-2 text-sm leading-relaxed"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2347D9]" aria-hidden="true"/><span>{item}</span></li>)}
              </ul>
              <details className="mt-5 border-t border-[#E1E3EB] pt-4">
                <summary className="cursor-pointer text-sm font-semibold text-[#2347D9]">More inclusions</summary>
                <ul className="mt-4 space-y-3">
                  {pkg.inclusions.slice(6).map(item => <li key={item} className="flex items-start gap-2 text-sm leading-relaxed"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2347D9]" aria-hidden="true"/><span>{item}</span></li>)}
                </ul>
              </details>
              <button type="button" onClick={() => onSelectPackage(pkg)} className={`mt-7 flex min-h-12 w-full items-center justify-between gap-2 px-5 py-3 text-sm font-semibold text-white transition-colors ${pkg.featured ? 'bg-[#2347D9] hover:bg-[#1B38B3]' : 'bg-[#171717] hover:bg-[#2347D9]'}`}>
                Request pricing <ArrowUpRight className="h-4 w-4" aria-hidden="true"/>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
