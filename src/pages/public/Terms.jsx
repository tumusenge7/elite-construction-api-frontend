import PublicLayout from '../../layouts/PublicLayout';

export default function Terms() {
  return (
    <PublicLayout>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">Terms of Use</h1>
        <p className="text-gray-600 mb-8">Last updated: August 8, 2026</p>
        <div className="prose max-w-none">
          <p>These Terms of Use govern your access to and use of the Elite Construction website and services.</p>
          <h2>Use of Our Services</h2>
          <p>You may use our services only as permitted by these Terms and applicable law.</p>
          <h2>Intellectual Property</h2>
          <p>All content, logos, and materials on this site are the property of Elite Construction unless otherwise noted.</p>
          <h2>Disclaimer</h2>
          <p>The site and services are provided "as is" without warranties of any kind.</p>
          <h2>Contact Us</h2>
          <p>If you have questions, contact us at info@eliteconstruction.com</p>
        </div>
      </div>
    </PublicLayout>
  );
}
