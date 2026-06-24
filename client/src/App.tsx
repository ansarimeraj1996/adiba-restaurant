import { Route, Switch } from 'wouter';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Public pages
import Home from './pages/Home';
import Menu from './pages/Menu';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import Reservation from './pages/Reservation';

// Admin pages
import AdminLogin from './pages/admin/Login';
import AdminLayout from './pages/admin/Layout';
import Dashboard from './pages/admin/Dashboard';
import MenuAdmin from './pages/admin/MenuAdmin';
import ReservationsAdmin from './pages/admin/ReservationsAdmin';
import GalleryAdmin from './pages/admin/GalleryAdmin';
import TeamAdmin from './pages/admin/TeamAdmin';

function AdminRoute({ component: Component }: { component: React.ComponentType }) {
  return (
    <AdminLayout>
      <Component />
    </AdminLayout>
  );
}

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Switch>
        {/* Admin routes — no public layout */}
        <Route path="/admin/login" component={AdminLogin} />
        <Route path="/admin/dashboard">
          <AdminRoute component={Dashboard} />
        </Route>
        <Route path="/admin/menu">
          <AdminRoute component={MenuAdmin} />
        </Route>
        <Route path="/admin/reservations">
          <AdminRoute component={ReservationsAdmin} />
        </Route>
        <Route path="/admin/gallery">
          <AdminRoute component={GalleryAdmin} />
        </Route>
        <Route path="/admin/team">
          <AdminRoute component={TeamAdmin} />
        </Route>
        {/* Redirect /admin → /admin/login */}
        <Route path="/admin">
          {() => { window.location.replace('/admin/login'); return null; }}
        </Route>

        {/* Public routes */}
        <Route path="/">
          <PublicLayout><Home /></PublicLayout>
        </Route>
        <Route path="/menu">
          <PublicLayout><Menu /></PublicLayout>
        </Route>
        <Route path="/gallery">
          <PublicLayout><Gallery /></PublicLayout>
        </Route>
        <Route path="/about">
          <PublicLayout><About /></PublicLayout>
        </Route>
        <Route path="/contact">
          <PublicLayout><Contact /></PublicLayout>
        </Route>
        <Route path="/reservation">
          <PublicLayout><Reservation /></PublicLayout>
        </Route>

        {/* 404 */}
        <Route>
          <PublicLayout>
            <div className="min-h-screen flex items-center justify-center bg-cream">
              <div className="text-center py-20 px-4">
                <p className="font-display text-8xl font-bold text-primary/15 mb-4">404</p>
                <h1 className="font-display text-3xl font-bold text-dark mb-3">Page Not Found</h1>
                <p className="text-gray-500 mb-8">The page you're looking for doesn't exist.</p>
                <a href="/" className="btn-primary">Back to Home</a>
              </div>
            </div>
          </PublicLayout>
        </Route>
      </Switch>
    </>
  );
}
