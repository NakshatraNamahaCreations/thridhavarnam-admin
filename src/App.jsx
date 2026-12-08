import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Layout from './components/Layout'
import Login from './pages/Login'

// Route-level code splitting. Each page becomes its own async chunk so the
// initial bundle only carries the shell + login screen. Admins land on
// Dashboard first — the rest of the pages fetch on demand when their
// nav item is clicked. Enquiry/Products alone are ~2.3k lines combined.
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Products = lazy(() => import('./pages/Products'))
const Inventory = lazy(() => import('./pages/Inventory'))
const Orders = lazy(() => import('./pages/Orders'))
const Customers = lazy(() => import('./pages/Customers'))
const Payments = lazy(() => import('./pages/Payments'))
const Categories = lazy(() => import('./pages/Categories'))
const Occasions = lazy(() => import('./pages/Occasions'))
const Stories = lazy(() => import('./pages/Stories'))
const Banners = lazy(() => import('./pages/Banners'))
const Coupons = lazy(() => import('./pages/Coupons'))
const Analytics = lazy(() => import('./pages/Analytics'))
const Reviews = lazy(() => import('./pages/Reviews'))
const Settings = lazy(() => import('./pages/Settings'))
const Enquiry = lazy(() => import('./pages/Enquiry'))
const PriceBuckets = lazy(() => import('./pages/PriceBuckets'))

function Protected({ children }) {
  const { user, ready } = useAuth()
  if (!ready) return <div className="spinner" />
  if (!user) return <Navigate to="/login" replace />
  return children
}

// Page-level fallback — shown while a lazy chunk downloads. The layout
// chrome stays mounted, so only the <Outlet /> area swaps to the spinner.
const PageFallback = () => <div className="spinner" />

export default function App() {
  const { user, ready } = useAuth()

  return (
    <Routes>
      <Route
        path="/login"
        element={ready && user ? <Navigate to="/" replace /> : <Login />}
      />
      <Route
        element={
          <Protected>
            <Layout />
          </Protected>
        }
      >
        <Route path="/" element={<Suspense fallback={<PageFallback />}><Dashboard /></Suspense>} />
        <Route path="/products" element={<Suspense fallback={<PageFallback />}><Products /></Suspense>} />
        <Route path="/inventory" element={<Suspense fallback={<PageFallback />}><Inventory /></Suspense>} />
        <Route path="/orders" element={<Suspense fallback={<PageFallback />}><Orders /></Suspense>} />
        <Route path="/customers" element={<Suspense fallback={<PageFallback />}><Customers /></Suspense>} />
        <Route path="/payments" element={<Suspense fallback={<PageFallback />}><Payments /></Suspense>} />
        <Route path="/categories" element={<Suspense fallback={<PageFallback />}><Categories /></Suspense>} />
        <Route path="/occasions" element={<Suspense fallback={<PageFallback />}><Occasions /></Suspense>} />
        <Route path="/stories" element={<Suspense fallback={<PageFallback />}><Stories /></Suspense>} />
        <Route path="/banners" element={<Suspense fallback={<PageFallback />}><Banners /></Suspense>} />
        <Route path="/coupons" element={<Suspense fallback={<PageFallback />}><Coupons /></Suspense>} />
        <Route path="/analytics" element={<Suspense fallback={<PageFallback />}><Analytics /></Suspense>} />
        <Route path="/reviews" element={<Suspense fallback={<PageFallback />}><Reviews /></Suspense>} />
        <Route path="/settings" element={<Suspense fallback={<PageFallback />}><Settings /></Suspense>} />
        <Route path="/enquiry" element={<Suspense fallback={<PageFallback />}><Enquiry /></Suspense>} />
        <Route path="/price-buckets" element={<Suspense fallback={<PageFallback />}><PriceBuckets /></Suspense>} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
