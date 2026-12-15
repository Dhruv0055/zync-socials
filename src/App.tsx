import { Suspense, lazy } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import { Navbar } from './components/navigation/Navbar'
import { HomePage } from './pages/Home/HomePage'

const WorkPage = lazy(() => import('./pages/Work/WorkPage').then(m => ({ default: m.WorkPage })))

const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetail/ProjectDetailPage').then((m) => ({
    default: m.ProjectDetailPage,
  })),
)

const CreativeArchivePage = lazy(() =>
  import('./pages/CreativeArchive/CreativeArchivePage').then((m) => ({
    default: m.CreativeArchivePage,
  })),
)

const ContactPage = lazy(() =>
  import('./pages/Contact/ContactPage').then((m) => ({
    default: m.ContactPage,
  })),
)

const PolicyPage = lazy(() => import('./pages/Policies/PolicyPage').then(m=>({default:m.PolicyPage})))

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#ece8e0] text-sm font-semibold text-[#2347D9]">
      Loading…
    </div>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="archive-site min-h-screen">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#2347D9] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>

          <Navbar />

          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/portfolio" element={<Navigate to="/work" replace />} />
              <Route path="/portfolio/:slug" element={<ProjectDetailPage />} />
              <Route path="/archive" element={<CreativeArchivePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PolicyPage kind="privacy"/>} />
              <Route path="/terms" element={<PolicyPage kind="terms"/>} />
              <Route path="/refunds" element={<PolicyPage kind="refunds"/>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </div>
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
