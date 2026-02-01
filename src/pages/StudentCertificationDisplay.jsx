import React from 'react';

const StudentCertificationDisplay = () => {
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
            <a className="text-[#111418] dark:text-gray-200 text-sm font-medium hover:text-primary transition-colors" href="#">Home</a>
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
            <a className="text-[#617589] dark:text-gray-400 text-sm font-medium hover:underline" href="#">Home</a>
            <span className="text-[#617589] dark:text-gray-400 text-sm font-medium">/</span>
            <a className="text-[#617589] dark:text-gray-400 text-sm font-medium hover:underline" href="#">Verification</a>
            <span className="text-[#617589] dark:text-gray-400 text-sm font-medium">/</span>
            <span className="text-[#111418] dark:text-white text-sm font-medium">Certificate Display</span>
          </div>

          {/* Page Heading */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 no-print">
            <div className="flex flex-col gap-2">
              <h1 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Certificate of Completion</h1>
              <p className="text-[#617589] dark:text-gray-400 text-base font-normal">Issued to Alex Johnson on September 1, 2023</p>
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
                <div className="absolute inset-0 bg-certificate-pattern opacity-50 pointer-events-none"></div>
                <div className="relative w-full max-w-[800px] aspect-[1.414/1] bg-white text-slate-900 shadow-2xl p-8 md:p-12 flex flex-col items-center justify-between border-[12px] border-double border-slate-100" id="certificate-container">
                  <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
                    <span className="material-symbols-outlined text-[300px]">verified</span>
                  </div>
                  <div className="w-full flex justify-between items-start z-10">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-primary">
                        <span className="material-symbols-outlined text-3xl">school</span>
                        <span className="font-bold text-lg tracking-wide uppercase text-slate-800">TechAcademy</span>
                      </div>
                      <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Official Document</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full flex items-center gap-1 text-xs font-bold uppercase tracking-wider border border-green-200">
                        <span className="material-symbols-outlined text-sm">check_circle</span>
                        Verified
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1 text-right">ID: WD-2023-8492</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center gap-6 z-10 w-full max-w-lg">
                    <h3 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 uppercase">Certificate of Internship</h3>
                    <p className="text-slate-600 text-sm md:text-base italic">This certifies that</p>
                    <div className="border-b-2 border-slate-300 w-full pb-2 px-4">
                      <h2 className="text-3xl md:text-5xl font-bold text-primary font-serif">Alex Johnson</h2>
                    </div>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                      has successfully completed the <b>Web Development Internship</b> program, demonstrating exceptional skills and dedication from <b>June 1, 2023</b> to <b>August 31, 2023</b>.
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
