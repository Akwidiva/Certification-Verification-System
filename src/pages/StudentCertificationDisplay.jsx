import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import certificates from '../data/certificates.json';

const StudentCertificationDisplay = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [certificate, setCertificate] = useState(null);

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const certificateID = queryParams.get('certificateID');
    console.log('StudentCertificationDisplay rendered. Certificate ID:', certificateID);

    if (certificateID) {
      const fetchedCertificate = certificates.find(
        (cert) => cert.id === certificateID
      );
      console.log('Fetched Certificate:', fetchedCertificate);
      setCertificate(fetchedCertificate);
    } else {
      console.log('No Certificate ID provided in query parameters.');
    }
  }, [location]);

  if (!certificate) {
    return (
      <main className="bg-background-light dark:bg-background-dark text-[#111418] dark:text-white font-display overflow-x-hidden min-h-screen flex flex-col justify-center items-center">
        <h1 className="text-3xl font-bold">Certificate Not Found</h1>
        <p className="text-[#617589] dark:text-gray-400 text-base">Please check the Certificate ID and try again.</p>
      </main>
    );
  }

  return (
    <main className="bg-background-light dark:bg-background-dark text-[#111418] dark:text-white font-display overflow-x-hidden min-h-screen flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#f0f2f4] dark:border-b-gray-800 bg-white dark:bg-[#101922] px-4 py-3 lg:px-10 no-print">
        <div className="flex items-center gap-4 text-[#111418] dark:text-white">
          <div className="size-8 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-3xl">verified_user</span>
          </div>
          <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">CertVerify System</h2>
        </div>
        <div className="hidden md:flex flex-1 justify-end gap-8">
          <div className="flex items-center gap-9">
            <button
              className="text-[#111418] dark:text-gray-200 text-sm font-medium hover:text-primary transition-colors"
              onClick={() => navigate('/search')}
            >
              Home
            </button>
            <a className="text-[#111418] dark:text-gray-200 text-sm font-medium hover:text-primary transition-colors" href="#">Verification</a>
            <a className="text-[#111418] dark:text-gray-200 text-sm font-medium hover:text-primary transition-colors" href="#">Help</a>
          </div>
          <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors">
            <span className="truncate">Login</span>
          </button>
        </div>
        <div className="md:hidden flex items-center">
          <span className="material-symbols-outlined cursor-pointer">menu</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow px-4 md:px-10 py-6 lg:px-20 xl:px-40 flex justify-center">
        <div className="w-full max-w-[1200px] flex flex-col gap-6">
          {/* Breadcrumbs */}
          <div className="flex flex-wrap gap-2 items-center no-print">
            <button
              className="text-[#617589] dark:text-gray-400 text-sm font-medium hover:underline"
              onClick={() => navigate('/search')}
            >
              Home
            </button>
            <span className="text-[#617589] dark:text-gray-400 text-sm font-medium">/</span>
            <a className="text-[#617589] dark:text-gray-400 text-sm font-medium hover:underline" href="#">Verification</a>
            <span className="text-[#617589] dark:text-gray-400 text-sm font-medium">/</span>
            <span className="text-[#111418] dark:text-white text-sm font-medium">Certificate Display</span>
          </div>

          {/* Page Heading */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 no-print">
            <div className="flex flex-col gap-2">
              <h1 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Certificate of Completion</h1>
              <p className="text-[#617589] dark:text-gray-400 text-base font-normal">Issued to {certificate.name} on {certificate.issueDate}</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 h-10 rounded-lg border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-gray-800 text-[#111418] dark:text-white text-sm font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <span className="material-symbols-outlined text-[20px]">share</span>
                <span>Share</span>
              </button>
              <button className="flex items-center gap-2 px-4 h-10 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined text-[20px]">download</span>
                <span>Download PDF</span>
              </button>
            </div>
          </div>

          {/* Certificate Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mt-4">
            <div className="lg:col-span-2 flex flex-col gap-4">
              <div className="relative w-full bg-slate-200 dark:bg-gray-900 rounded-xl p-4 md:p-8 flex justify-center items-center shadow-inner overflow-hidden no-print">
                <div className="relative w-full max-w-[800px] aspect-[1.414/1] bg-white text-slate-900 shadow-2xl p-8 md:p-12 flex flex-col items-center justify-between border-[12px] border-double border-slate-100" id="certificate-container">
                  <div className="flex flex-col items-center text-center gap-6 z-10 w-full max-w-lg">
                    <h3 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 uppercase">{certificate.title}</h3>
                    <p className="text-slate-600 text-sm md:text-base italic">This certifies that</p>
                    <div className="border-b-2 border-slate-300 w-full pb-2 px-4">
                      <h2 className="text-3xl md:text-5xl font-bold text-primary font-serif">{certificate.name}</h2>
                    </div>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                      {certificate.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </main>
  );
};

export default StudentCertificationDisplay;
