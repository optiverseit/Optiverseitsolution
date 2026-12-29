import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Homepage from "./pages/Homepage";
import WorkProcess from "./pages/WorkProcess";
import About from "./pages/About";
import ConnectWithUs from "./pages/ConnectWithUs";
import ScrollToTop from "./components/scroll/ScrollToTop";

import BlogsPage from "./pages/BlogsPage";
import BlogDetailPage from "./pages/BlogDetailPage";
import WebsiteDevelopmentPage from "./pages/WebsiteDevelopmentPage";
import WebsitePackageDetailPage from "./pages/WebsitePackageDetailPage";
import DigitalMarketingPage from "./pages/DigitalMarketingPage";
import SocialMediaManagementPage from "./pages/SocialMediaManagementPage";
import SEOHead from "./components/seo/SEOHead";

function LegacyBlogRedirect() {
  const { slug } = useParams();
  return <Navigate to={slug ? `/blogs/${slug}` : "/blogs"} replace />;
}

function LegacyPackageRedirect() {
  const { packageId } = useParams();
  return (
    <Navigate
      to={packageId ? `/services/website-development/${packageId}` : "/services/website-development"}
      replace
    />
  );
}

function NotFoundRedirect() {
  return (
    <>
      <SEOHead
        title="Page Not Found | Optiverse IT Solution Pvt. Ltd."
        description="The requested page could not be found."
        canonicalPath="/"
        noindex
      />
      <Navigate to="/" replace />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ScrollToTop />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/about" element={<About />} />
          <Route path="/introduction" element={<Navigate to="/about" replace />} />
          <Route path="/work-process" element={<WorkProcess />} />
          <Route path="/process" element={<Navigate to="/work-process" replace />} />
          <Route path="/connect-with-us" element={<ConnectWithUs />} />
          <Route path="/contact" element={<Navigate to="/connect-with-us" replace />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:slug" element={<BlogDetailPage />} />
          <Route path="/blog/:slug" element={<LegacyBlogRedirect />} />
          <Route path="/blog" element={<Navigate to="/blogs" replace />} />
          
          {/* Website Development Service & Package Details Pages */}
          <Route path="/services/website-development" element={<WebsiteDevelopmentPage />} />
          <Route path="/services/website-development/:packageId" element={<WebsitePackageDetailPage />} />
          <Route path="/website-development" element={<Navigate to="/services/website-development" replace />} />
          <Route path="/website-development/:packageId" element={<LegacyPackageRedirect />} />

          {/* Digital Marketing, Social Media & GBP Packages Pages */}
          <Route path="/services/digital-marketing" element={<DigitalMarketingPage />} />
          <Route path="/digital-marketing" element={<Navigate to="/services/digital-marketing" replace />} />
          <Route path="/services/social-media-management" element={<SocialMediaManagementPage />} />
          <Route path="/social-media-management" element={<Navigate to="/services/social-media-management" replace />} />

          {/* Catch-all: avoid false canonical indexing on unknown URLs */}
          <Route path="*" element={<NotFoundRedirect />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;