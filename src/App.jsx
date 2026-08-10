import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthContext';
import PublicLayout from './layouts/PublicLayout';
import { useActivityTracker } from './hooks/useActivityTracker';

import Home from './pages/public/Home';
import About from './pages/public/About';
import Services from './pages/public/Services';
import ServiceDetail from './pages/public/ServiceDetail';
import Projects from './pages/public/Projects';
import ProjectDetail from './pages/public/ProjectDetail';
import HowWeWork from './pages/public/HowWeWork';
import Team from './pages/public/Team';
import PayInvoice from './pages/public/PayInvoice';
import Insights from './pages/public/Insights';
import InsightDetail from './pages/public/InsightDetail';
import Contact from './pages/public/Contact';
import Estimator from './pages/public/Estimator';
import Login from './pages/public/Login';
import ForgotPassword from './pages/public/ForgotPassword';
import ResetPassword from './pages/public/ResetPassword';
import Sustainability from './pages/public/Sustainability';
import Safety from './pages/public/Safety';
import Diversity from './pages/public/Diversity';
import Privacy from './pages/public/Privacy';
import Terms from './pages/public/Terms';
import Sitemap from './pages/public/Sitemap';

import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import MagicAdminDashboard from './pages/admin/AdminDashboard';
import AdminProjects from './pages/admin/Projects';
import AdminServices from './pages/admin/Services';
import AdminMessages from './pages/admin/Messages';
import AdminNotifications from './pages/admin/Notifications';
import AdminBlog from './pages/admin/Blog';
import AdminChannelVideos from './pages/admin/ChannelVideos';
import AdminHeroManager from './pages/admin/HeroManager';
import AdminFAQs from './pages/admin/FAQs';
import AdminReports from './pages/admin/Reports';
import AdminSettings from './pages/admin/Settings';
import AdminTeamMembers from './pages/admin/TeamMembers';
import AdminProfile from './pages/admin/Profile';
import MagicLinkLogin from './pages/admin/MagicLinkLogin';
import ProtectedAdminRoute from './components/auth/ProtectedAdminRoute';

import CustomerLayout from './layouts/CustomerLayout';
import CustomerDashboard from './pages/customer/Dashboard';
import CustomerProjects from './pages/customer/Projects';
import CustomerQuotes from './pages/customer/Quotes';
import CustomerInvoices from './pages/customer/Invoices';
import CustomerProfile from './pages/customer/Profile';
import CustomerRequestProject from './pages/customer/RequestProject';

const queryClient = new QueryClient();

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function AppRoutes() {
  useActivityTracker();
  return (
    <>
      <ScrollToTop />
      <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/how-we-work" element={<HowWeWork />} />
              <Route path="/team" element={<Team />} />
              <Route path="/pay/:invoiceNumber" element={<PayInvoice />} />
              <Route path="/insights" element={<Insights />} />
              <Route path="/insights/:slug" element={<InsightDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/estimator" element={<Estimator />} />
               <Route path="/login" element={<Login />} />
               <Route path="/forgot-password" element={<ForgotPassword />} />
               <Route path="/reset-password/:token" element={<ResetPassword />} />
               <Route path="/sustainability" element={<Sustainability />} />
               <Route path="/safety" element={<Safety />} />
               <Route path="/diversity" element={<Diversity />} />
               <Route path="/privacy" element={<Privacy />} />
               <Route path="/terms" element={<Terms />} />
               <Route path="/sitemap" element={<Sitemap />} />
             </Route>

            {/* Magic-link admin auth (cookie session, protected) */}
            <Route path="/admin/login" element={<MagicLinkLogin />} />
            <Route path="/admin/dashboard" element={<ProtectedAdminRoute><MagicAdminDashboard /></ProtectedAdminRoute>} />

            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="projects" element={<AdminProjects />} />
              <Route path="services" element={<AdminServices />} />
              <Route path="messages" element={<AdminMessages />} />
              <Route path="notifications" element={<AdminNotifications />} />
              <Route path="blog" element={<AdminBlog />} />
              <Route path="channel-videos" element={<AdminChannelVideos />} />
              <Route path="hero-manager" element={<AdminHeroManager />} />
               <Route path="faqs" element={<AdminFAQs />} />
               <Route path="reports" element={<AdminReports />} />
               <Route path="settings" element={<AdminSettings />} />
               <Route path="team-members" element={<AdminTeamMembers />} />
               <Route path="profile" element={<AdminProfile />} />
             </Route>
            <Route path="/customer" element={<CustomerLayout />}>
              <Route index element={<CustomerDashboard />} />
              <Route path="projects" element={<CustomerProjects />} />
              <Route path="request-project" element={<CustomerRequestProject />} />
              <Route path="quotes" element={<CustomerQuotes />} />
              <Route path="invoices" element={<CustomerInvoices />} />
              <Route path="profile" element={<CustomerProfile />} />
            </Route>
          </Routes>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
