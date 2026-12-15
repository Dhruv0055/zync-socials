import { useEffect, useRef, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import './paperTearFooter.css'

const navigation = [
  ['Portfolio','/work'], ['Studio','/#team'], ['Services','/#services'],
  ['Creative Archive','/archive'], ['Start a Project','/contact'],
]
const projects = [
  ['The Artisans Table','the-artisans-table'], ['Nuno Clothing','nuno-clothing'],
  ['Hazelwolf','hazelwolf'], ['Solevo','solevo'], ['JK Shah Classes','jk-shah-classes'],
]
const edgeLayers = ["M0 0 H1440 V57.1 L 1440 57.1 L 1434 60.3 L 1428 56.1 L 1422 54.9 L 1416 57.4 L 1410 54.2 L 1404 49.8 L 1398 46.9 L 1392 47.3 L 1386 46.0 L 1380 48.2 L 1374 43.3 L 1368 46.8 L 1362 48.1 L 1356 46.8 L 1350 46.5 L 1344 47.5 L 1338 47.6 L 1332 47.6 L 1326 42.7 L 1320 43.0 L 1314 41.8 L 1308 38.2 L 1302 38.5 L 1296 39.2 L 1290 39.7 L 1284 43.7 L 1278 43.5 L 1272 40.8 L 1266 42.2 L 1260 43.6 L 1254 45.5 L 1248 44.5 L 1242 46.6 L 1236 42.8 L 1230 43.4 L 1224 41.9 L 1218 43.4 L 1212 41.6 L 1206 38.6 L 1200 43.5 L 1194 45.5 L 1188 41.8 L 1182 45.9 L 1176 49.2 L 1170 48.6 L 1164 47.4 L 1158 49.8 L 1152 49.1 L 1146 47.1 L 1140 47.3 L 1134 46.1 L 1128 45.1 L 1122 45.9 L 1116 44.6 L 1110 47.4 L 1104 48.8 L 1098 46.8 L 1092 49.1 L 1086 48.8 L 1080 47.1 L 1074 49.6 L 1068 46.3 L 1062 45.8 L 1056 48.7 L 1050 44.8 L 1044 45.0 L 1038 44.8 L 1032 40.8 L 1026 42.5 L 1020 41.1 L 1014 44.5 L 1008 47.7 L 1002 45.4 L 996 49.1 L 990 48.7 L 984 47.6 L 978 46.7 L 972 47.0 L 966 45.4 L 960 42.3 L 954 39.7 L 948 37.8 L 942 41.6 L 936 41.5 L 930 39.6 L 924 39.7 L 918 42.2 L 912 44.8 L 906 40.4 L 900 43.7 L 894 40.5 L 888 42.8 L 882 42.7 L 876 36.9 L 870 36.5 L 864 36.9 L 858 35.3 L 852 37.9 L 846 39.8 L 840 38.5 L 834 39.2 L 828 40.9 L 822 41.3 L 816 42.7 L 810 45.4 L 804 44.9 L 798 43.0 L 792 40.9 L 786 43.3 L 780 39.2 L 774 38.5 L 768 38.1 L 762 41.2 L 756 43.1 L 750 43.4 L 744 47.1 L 738 48.5 L 732 47.2 L 726 49.8 L 720 49.0 L 714 54.5 L 708 50.9 L 702 53.2 L 696 51.5 L 690 49.7 L 684 50.1 L 678 51.8 L 672 54.9 L 666 53.5 L 660 60.2 L 654 59.3 L 648 60.2 L 642 64.5 L 636 63.7 L 630 62.3 L 624 64.5 L 618 61.5 L 612 64.1 L 606 64.6 L 600 62.2 L 594 63.8 L 588 62.5 L 582 64.9 L 576 67.3 L 570 69.1 L 564 71.6 L 558 74.3 L 552 70.8 L 546 71.0 L 540 72.7 L 534 72.4 L 528 74.8 L 522 72.0 L 516 72.6 L 510 69.4 L 504 72.4 L 498 72.1 L 492 70.2 L 486 74.5 L 480 70.7 L 474 75.8 L 468 75.2 L 462 73.2 L 456 75.7 L 450 75.0 L 444 70.6 L 438 68.1 L 432 68.7 L 426 70.3 L 420 67.6 L 414 68.4 L 408 69.2 L 402 65.6 L 396 66.6 L 390 68.9 L 384 71.5 L 378 69.6 L 372 72.5 L 366 70.0 L 360 69.9 L 354 65.9 L 348 67.3 L 342 64.2 L 336 60.3 L 330 63.5 L 324 60.0 L 318 60.8 L 312 62.4 L 306 66.5 L 300 65.3 L 294 62.4 L 288 64.0 L 282 64.2 L 276 64.4 L 270 64.1 L 264 64.6 L 258 59.3 L 252 59.9 L 246 59.1 L 240 59.5 L 234 58.2 L 228 61.5 L 222 60.3 L 216 62.5 L 210 63.7 L 204 66.8 L 198 62.2 L 192 61.7 L 186 64.0 L 180 65.5 L 174 59.5 L 168 61.1 L 162 57.2 L 156 57.4 L 150 57.6 L 144 60.5 L 138 61.3 L 132 63.6 L 126 66.5 L 120 66.5 L 114 66.8 L 108 68.7 L 102 64.5 L 96 65.3 L 90 62.6 L 84 61.7 L 78 64.0 L 72 59.1 L 66 63.8 L 60 63.3 L 54 62.0 L 48 63.8 L 42 64.8 L 36 62.6 L 30 63.0 L 24 64.5 L 18 65.9 L 12 64.0 L 6 60.5 L 0 58.7 Z","M0 0 H1440 V53.4 L 1440 53.4 L 1434 56.6 L 1428 52.4 L 1422 51.2 L 1416 53.7 L 1410 50.5 L 1404 46.1 L 1398 43.2 L 1392 43.6 L 1386 42.3 L 1380 44.5 L 1374 39.6 L 1368 43.1 L 1362 44.4 L 1356 43.1 L 1350 42.8 L 1344 43.8 L 1338 43.9 L 1332 43.9 L 1326 39 L 1320 39.3 L 1314 38.1 L 1308 34.5 L 1302 34.8 L 1296 35.5 L 1290 36 L 1284 40 L 1278 39.8 L 1272 37.1 L 1266 38.5 L 1260 39.9 L 1254 41.8 L 1248 40.8 L 1242 42.9 L 1236 39.1 L 1230 39.7 L 1224 38.2 L 1218 39.7 L 1212 37.9 L 1206 34.9 L 1200 39.8 L 1194 41.8 L 1188 38.1 L 1182 42.2 L 1176 45.5 L 1170 44.9 L 1164 43.7 L 1158 46.1 L 1152 45.4 L 1146 43.4 L 1140 43.6 L 1134 42.4 L 1128 41.4 L 1122 42.2 L 1116 40.9 L 1110 43.7 L 1104 45.1 L 1098 43.1 L 1092 45.4 L 1086 45.1 L 1080 43.4 L 1074 45.9 L 1068 42.6 L 1062 42.1 L 1056 45 L 1050 41.1 L 1044 41.3 L 1038 41.1 L 1032 37.1 L 1026 38.8 L 1020 37.4 L 1014 40.8 L 1008 44 L 1002 41.7 L 996 45.4 L 990 45 L 984 43.9 L 978 43 L 972 43.3 L 966 41.7 L 960 38.6 L 954 36 L 948 34.1 L 942 37.9 L 936 37.8 L 930 35.9 L 924 36 L 918 38.5 L 912 41.1 L 906 36.7 L 900 40 L 894 36.8 L 888 39.1 L 882 39 L 876 33.2 L 870 32.8 L 864 33.2 L 858 31.6 L 852 34.2 L 846 36.1 L 840 34.8 L 834 35.5 L 828 37.2 L 822 37.6 L 816 39 L 810 41.7 L 804 41.2 L 798 39.3 L 792 37.2 L 786 39.6 L 780 35.5 L 774 34.8 L 768 34.4 L 762 37.5 L 756 39.4 L 750 39.7 L 744 43.4 L 738 44.8 L 732 43.5 L 726 46.1 L 720 45.3 L 714 50.8 L 708 47.2 L 702 49.5 L 696 47.8 L 690 46 L 684 46.4 L 678 48.1 L 672 51.2 L 666 49.8 L 660 56.5 L 654 55.6 L 648 56.5 L 642 60.8 L 636 60 L 630 58.6 L 624 60.8 L 618 57.8 L 612 60.4 L 606 60.9 L 600 58.5 L 594 60.1 L 588 58.8 L 582 61.2 L 576 63.6 L 570 65.4 L 564 67.9 L 558 70.6 L 552 67.1 L 546 67.3 L 540 69 L 534 68.7 L 528 71.1 L 522 68.3 L 516 68.9 L 510 65.7 L 504 68.7 L 498 68.4 L 492 66.5 L 486 70.8 L 480 67 L 474 72.1 L 468 71.5 L 462 69.5 L 456 72 L 450 71.3 L 444 66.9 L 438 64.4 L 432 65 L 426 66.6 L 420 63.9 L 414 64.7 L 408 65.5 L 402 61.9 L 396 62.9 L 390 65.2 L 384 67.8 L 378 65.9 L 372 68.8 L 366 66.3 L 360 66.2 L 354 62.2 L 348 63.6 L 342 60.5 L 336 56.6 L 330 59.8 L 324 56.3 L 318 57.1 L 312 58.7 L 306 62.8 L 300 61.6 L 294 58.7 L 288 60.3 L 282 60.5 L 276 60.7 L 270 60.4 L 264 60.9 L 258 55.6 L 252 56.2 L 246 55.4 L 240 55.8 L 234 54.5 L 228 57.8 L 222 56.6 L 216 58.8 L 210 60 L 204 63.1 L 198 58.5 L 192 58 L 186 60.3 L 180 61.8 L 174 55.8 L 168 57.4 L 162 53.5 L 156 53.7 L 150 53.9 L 144 56.8 L 138 57.6 L 132 59.9 L 126 62.8 L 120 62.8 L 114 63.1 L 108 65 L 102 60.8 L 96 61.6 L 90 58.9 L 84 58 L 78 60.3 L 72 55.4 L 66 60.1 L 60 59.6 L 54 58.3 L 48 60.1 L 42 61.1 L 36 58.9 L 30 59.3 L 24 60.8 L 18 62.2 L 12 60.3 L 6 56.8 L 0 55 Z","M 0 55 L 6 56.8 L 12 60.3 L 18 62.2 L 24 60.8 L 30 59.3 L 36 58.9 L 42 61.1 L 48 60.1 L 54 58.3 L 60 59.6 L 66 60.1 L 72 55.4 L 78 60.3 L 84 58 L 90 58.9 L 96 61.6 L 102 60.8 L 108 65 L 114 63.1 L 120 62.8 L 126 62.8 L 132 59.9 L 138 57.6 L 144 56.8 L 150 53.9 L 156 53.7 L 162 53.5 L 168 57.4 L 174 55.8 L 180 61.8 L 186 60.3 L 192 58 L 198 58.5 L 204 63.1 L 210 60 L 216 58.8 L 222 56.6 L 228 57.8 L 234 54.5 L 240 55.8 L 246 55.4 L 252 56.2 L 258 55.6 L 264 60.9 L 270 60.4 L 276 60.7 L 282 60.5 L 288 60.3 L 294 58.7 L 300 61.6 L 306 62.8 L 312 58.7 L 318 57.1 L 324 56.3 L 330 59.8 L 336 56.6 L 342 60.5 L 348 63.6 L 354 62.2 L 360 66.2 L 366 66.3 L 372 68.8 L 378 65.9 L 384 67.8 L 390 65.2 L 396 62.9 L 402 61.9 L 408 65.5 L 414 64.7 L 420 63.9 L 426 66.6 L 432 65 L 438 64.4 L 444 66.9 L 450 71.3 L 456 72 L 462 69.5 L 468 71.5 L 474 72.1 L 480 67 L 486 70.8 L 492 66.5 L 498 68.4 L 504 68.7 L 510 65.7 L 516 68.9 L 522 68.3 L 528 71.1 L 534 68.7 L 540 69 L 546 67.3 L 552 67.1 L 558 70.6 L 564 67.9 L 570 65.4 L 576 63.6 L 582 61.2 L 588 58.8 L 594 60.1 L 600 58.5 L 606 60.9 L 612 60.4 L 618 57.8 L 624 60.8 L 630 58.6 L 636 60 L 642 60.8 L 648 56.5 L 654 55.6 L 660 56.5 L 666 49.8 L 672 51.2 L 678 48.1 L 684 46.4 L 690 46 L 696 47.8 L 702 49.5 L 708 47.2 L 714 50.8 L 720 45.3 L 726 46.1 L 732 43.5 L 738 44.8 L 744 43.4 L 750 39.7 L 756 39.4 L 762 37.5 L 768 34.4 L 774 34.8 L 780 35.5 L 786 39.6 L 792 37.2 L 798 39.3 L 804 41.2 L 810 41.7 L 816 39 L 822 37.6 L 828 37.2 L 834 35.5 L 840 34.8 L 846 36.1 L 852 34.2 L 858 31.6 L 864 33.2 L 870 32.8 L 876 33.2 L 882 39 L 888 39.1 L 894 36.8 L 900 40 L 906 36.7 L 912 41.1 L 918 38.5 L 924 36 L 930 35.9 L 936 37.8 L 942 37.9 L 948 34.1 L 954 36 L 960 38.6 L 966 41.7 L 972 43.3 L 978 43 L 984 43.9 L 990 45 L 996 45.4 L 1002 41.7 L 1008 44 L 1014 40.8 L 1020 37.4 L 1026 38.8 L 1032 37.1 L 1038 41.1 L 1044 41.3 L 1050 41.1 L 1056 45 L 1062 42.1 L 1068 42.6 L 1074 45.9 L 1080 43.4 L 1086 45.1 L 1092 45.4 L 1098 43.1 L 1104 45.1 L 1110 43.7 L 1116 40.9 L 1122 42.2 L 1128 41.4 L 1134 42.4 L 1140 43.6 L 1146 43.4 L 1152 45.4 L 1158 46.1 L 1164 43.7 L 1170 44.9 L 1176 45.5 L 1182 42.2 L 1188 38.1 L 1194 41.8 L 1200 39.8 L 1206 34.9 L 1212 37.9 L 1218 39.7 L 1224 38.2 L 1230 39.7 L 1236 39.1 L 1242 42.9 L 1248 40.8 L 1254 41.8 L 1260 39.9 L 1266 38.5 L 1272 37.1 L 1278 39.8 L 1284 40 L 1290 36 L 1296 35.5 L 1302 34.8 L 1308 34.5 L 1314 38.1 L 1320 39.3 L 1326 39 L 1332 43.9 L 1338 43.9 L 1344 43.8 L 1350 42.8 L 1356 43.1 L 1362 44.4 L 1368 43.1 L 1374 39.6 L 1380 44.5 L 1386 42.3 L 1392 43.6 L 1398 43.2 L 1404 46.1 L 1410 50.5 L 1416 53.7 L 1422 51.2 L 1428 52.4 L 1434 56.6 L 1440 53.4"]
const indexStyle = (name: string, index: number) => ({ [name]: index } as CSSProperties)

export function FooterSection() {
  const footerRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const footer = footerRef.current
    if (!footer || !('IntersectionObserver' in window)) return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) return
    const edge = footer.querySelector<HTMLElement>('.zs-footer-edge')
    if (!edge) return
    const targets = footer.querySelectorAll<HTMLElement>('[data-footer-reveal]')
    footer.classList.add('zs-footer-motion')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('zs-footer-visible')
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' })
    targets.forEach(target => observer.observe(target))
    let raf = 0
    const clamp = (v: number) => Math.max(0, Math.min(1, v))
    const draw = () => {
      raf = 0
      if (media.matches) return
      const top = footer.getBoundingClientRect().top
      // A fixed top origin keeps the torn sheet connected to the preceding section.
      const progress = clamp((window.innerHeight - top) / (window.innerHeight * .62))
      const eased = 1 - Math.pow(1 - progress, 3)
      footer.style.setProperty('--peel-scale', String(1 + (1 - eased) * .55))
      footer.style.setProperty('--peel-skew', ((1 - eased) * -1.5) + 'deg')
      footer.style.setProperty('--star-turn', (-13 + clamp((window.innerHeight - top) / window.innerHeight) * 18) + 'deg')
    }
    const schedule = () => { if (!raf) raf = requestAnimationFrame(draw) }
    const preference = () => { if (media.matches) { footer.classList.remove('zs-footer-motion'); observer.disconnect() } }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    media.addEventListener('change', preference)
    draw()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      media.removeEventListener('change', preference)
      footer.classList.remove('zs-footer-motion')
    }
  }, [])

  return (
    <footer ref={footerRef} id="footer" className="zs-paper-footer" aria-label="Zync Socials footer">
      <div className="zs-footer-edge" aria-hidden="true">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" focusable="false">
          <path d={edgeLayers[0]} fill="#d5d0c4"/>
          <path d={edgeLayers[1]} fill="var(--zs-footer-previous)"/>
          <path d={edgeLayers[2]} fill="none" stroke="#f6f2e9" strokeWidth=".9" opacity=".9"/>
        </svg>
      </div>
      <div className="zs-footer-inner">
        <div className="zs-footer-hero" data-footer-reveal>
          <span className="zs-footer-kicker">Zync Socials / The sign-off</span>
          <h2>
            <span className="zs-footer-line"><span style={indexStyle('--line',0)}>Let’s make</span></span>
            <span className="zs-footer-line"><em style={indexStyle('--line',1)}>some noise.</em></span>
          </h2>
          <Link to="/contact" className="zs-footer-cta">Start a project ↗</Link>
          
        </div>
        <div className="zs-footer-links" data-footer-reveal>
          <div style={indexStyle('--i',0)}>
            <p className="zs-footer-agency">Creator-led marketing &amp; social media agency.</p>
            <p>Surat, Gujarat, India</p>
          </div>
          <nav style={indexStyle('--i',1)} aria-label="Footer navigation">
            <h3>Navigation</h3>
            {navigation.map(([name,to])=><Link key={to} to={to}>{name}</Link>)}
          </nav>
          <div style={indexStyle('--i',2)}>
            <h3>Connect</h3>
            <a href="https://www.instagram.com/zyncsocials/" target="_blank" rel="noreferrer">Instagram (@zyncsocials)</a>
            <a href="mailto:zyncsocials@gmail.com">zyncsocials@gmail.com</a>
            <a href="https://wa.me/919908782847" target="_blank" rel="noreferrer">+91 9908782847</a>
          </div>
          <nav style={indexStyle('--i',3)} aria-label="Footer projects">
            <h3>Projects</h3>
            {projects.map(([name,slug])=><Link key={slug} to={'/portfolio/'+slug}>{name}</Link>)}
          </nav>
        </div>
        <div className="zs-footer-word" data-footer-reveal role="img" aria-label="Zync Socials">
          {[...'zync socials.'].map((char,i)=><span key={i} aria-hidden="true" style={indexStyle('--letter',i)} className={'zs-footer-char'+(char===' '?' zs-footer-space':'')}>{char===' '?'\u00a0':char}</span>)}
        </div>
        <nav className="zs-footer-policies" aria-label="Draft policies"><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms</Link><Link to="/refunds">Cancellations &amp; refunds</Link></nav>
        <div className="zs-footer-caption">
          <span>© {new Date().getFullYear()} Zync Socials. All rights reserved.</span>
          <button type="button" className="zs-footer-back" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  )
}
