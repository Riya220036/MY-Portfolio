import React from "react";
import CertificationSection from "../components/CertificationSection";

const CertificationsPage: React.FC = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 text-white">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-4">Certifications</h1>
        <p className="text-sm text-slate-300 mb-8">Shown here are certifications and badges grouped by discipline.</p>
        <CertificationSection />
      </div>
    </main>
  );
};

export default CertificationsPage;
