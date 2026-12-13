import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { CANVA_CASE_STUDIES } from '../../data/canvaPortfolio'
import { FooterSection } from '../../sections/Footer/FooterSection'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const index = CANVA_CASE_STUDIES.findIndex((s) => s.slug === slug)
  const study = index >= 0 ? CANVA_CASE_STUDIES[index] : null

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  if (!study) {
    return <Navigate to="/" replace />
  }

  const prevStudy =
    CANVA_CASE_STUDIES[(index - 1 + CANVA_CASE_STUDIES.length) % CANVA_CASE_STUDIES.length]
  const nextStudy = CANVA_CASE_STUDIES[(index + 1) % CANVA_CASE_STUDIES.length]

  // Distinct motion choreography per project
  const heroImageInitial =
    study.motionStyle === 'warm-editorial'
      ? { opacity: 0, scale: 1.06 }
      : study.motionStyle === 'fashion-layered'
        ? { opacity: 0, clipPath: 'inset(100% 0 0 0)' }
        : study.motionStyle === 'menswear-minimal'
          ? { opacity: 0, scale: 0.96 }
          : study.motionStyle === 'product-soft'
            ? { opacity: 0, x: 32 }
            : study.motionStyle === 'kinetic-edu'
              ? { opacity: 0, y: 28, rotate: -1 }
              : { opacity: 0, scale: 0.94, y: 20 }

  return (
    <div style={{ backgroundColor: study.palette.bg }} className="min-h-screen pt-24">
      <main id="main-content" className="mx-auto max-w-[1440px] px-5 pb-20 md:px-12">
        <div className="mb-8 flex items-center justify-between">
          <Link
            to="/#selected-portfolio"
            className="inline-flex items-center gap-2 rounded-full border border-[#E1E3EB] bg-white px-4 py-2 text-xs font-semibold text-[#171717] transition-colors hover:border-[#2347D9] hover:text-[#2347D9]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Selected Portfolio
          </Link>
          <span className="text-xs font-bold tracking-[0.16em] text-[#2347D9] uppercase">
            PROJECT {study.number} / 06
          </span>
        </div>

        {/* Project Header */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p
              style={{ color: study.palette.accent }}
              className="text-xs font-bold tracking-[0.16em] uppercase"
            >
              {study.category}
            </p>
            <h1 className="hero-display mt-2 text-[#171717]">{study.name}</h1>
            <p className="mt-3 text-xs font-medium text-[#62636C]">{study.relationship}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ backgroundColor: study.palette.surface }}
            className="rounded-3xl border border-[#E1E3EB] p-6 lg:col-span-5"
          >
            <p className="text-xs font-bold tracking-wider text-[#2347D9] uppercase">
              Original Brief &amp; Objective
            </p>
            <p className="mt-2 text-base leading-relaxed text-[#171717]">{study.objective}</p>
          </motion.div>
        </div>

        {/* Shared-Element Hero Visual + Brand Personality */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <motion.div
            initial={heroImageInitial}
            animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0 0 0)', x: 0, y: 0, rotate: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-3xl border border-[#E1E3EB] bg-[#F3F5FF] lg:col-span-7"
          >
            <img
              src={study.coverImage}
              alt={`${study.name} flagship visual`}
              className="h-full max-h-[620px] w-full object-contain"
            />
          </motion.div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#E1E3EB] bg-white p-6 md:p-7">
              <p className="text-xs font-bold tracking-wider text-[#62636C] uppercase">
                Visual Direction
              </p>
              <p className="mt-2 text-base leading-relaxed text-[#171717]">
                {study.visualDirection}
              </p>

              <p className="mt-6 text-xs font-bold tracking-wider text-[#62636C] uppercase">
                Brand Personality
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {study.personality.map((trait) => (
                  <span
                    key={trait}
                    className="rounded-full border border-[#E1E3EB] bg-[#F3F5FF] px-3.5 py-1 text-xs font-semibold text-[#171717]"
                  >
                    {trait}
                  </span>
                ))}
              </div>

              <p className="mt-6 text-xs font-bold tracking-wider text-[#62636C] uppercase">
                Scope &amp; Deliverables
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {study.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#E1E3EB] bg-white px-3.5 py-1 text-xs font-medium text-[#62636C]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center justify-between rounded-3xl bg-[#2347D9] p-6 text-white transition-colors hover:bg-[#1B38B3]"
            >
              <div>
                <p className="text-xs font-bold tracking-wider text-[#B4C1FF] uppercase">
                  Start a similar project
                </p>
                <p className="mt-1 text-lg font-bold">Work with Zync Socials</p>
              </div>
              <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Supporting Canva Campaign Gallery */}
        <section aria-label="Campaign artwork" className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-[#171717]">
            Campaign Artwork &amp; Social Grid
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {study.galleryImages.map((img, i) => (
              <motion.figure
                key={img.url}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="overflow-hidden rounded-3xl border border-[#E1E3EB] bg-white"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#F3F5FF]">
                  <img
                    src={img.url}
                    alt={`${study.name} — ${img.caption}`}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>
                <figcaption className="p-4 text-xs font-semibold text-[#171717]">
                  {img.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </section>

        {/* Next / Previous Project Navigation */}
        <nav
          aria-label="Project pagination"
          className="mt-20 flex flex-col justify-between gap-4 border-t border-[#E1E3EB] pt-10 sm:flex-row"
        >
          <Link
            to={`/portfolio/${prevStudy.slug}`}
            className="group flex items-center gap-3 rounded-2xl border border-[#E1E3EB] bg-white p-5 transition-colors hover:border-[#2347D9]"
          >
            <ArrowLeft className="h-5 w-5 text-[#62636C] group-hover:text-[#2347D9]" />
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#62636C] uppercase">
                Previous Project
              </p>
              <p className="text-base font-bold text-[#171717]">{prevStudy.name}</p>
            </div>
          </Link>

          <Link
            to={`/portfolio/${nextStudy.slug}`}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E1E3EB] bg-white p-5 text-right transition-colors hover:border-[#2347D9] sm:justify-end"
          >
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#62636C] uppercase">
                Next Project
              </p>
              <p className="text-base font-bold text-[#171717]">{nextStudy.name}</p>
            </div>
            <ArrowRight className="h-5 w-5 text-[#62636C] group-hover:text-[#2347D9]" />
          </Link>
        </nav>
      </main>

      <FooterSection />
    </div>
  )
}
