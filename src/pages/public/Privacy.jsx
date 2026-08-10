import PublicLayout from '../../layouts/PublicLayout';

export default function Privacy() {
  return (
    <PublicLayout>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-gray-600 mb-8">Last updated: August 8, 2026</p>
        <div className="prose max-w-none">
          <p>Elite Construction is committed to protecting your privacy. This Privacy Policy describes how we collect, use, and disclose your information.</p>
          <h2>Information We Collect</h2>
          <p>We collect information you provide directly to us, including when you contact us, request quotes, or use our services.</p>
          <h2>How We Use Your Information</h2>
          <p>We use the information to provide, maintain, and improve our services, and to communicate with you.</p>
          <h2>Legal Basis</h2>
          <p>We process your data based on our legitimate interests and contractual necessity.</p>
          <h2>Contact Us</h2>
          <p>If you have questions, contact us at info@eliteconstruction.com</p>
        </div>
      </div>
    </PublicLayout>
  );
}
