import React, { useEffect, useState } from 'react'

export default function UploadStudentData(){
  useEffect(()=>{ document.title = 'Upload Student Data - CertVerify' }, [])
  const [file, setFile] = useState(null)

  function handleFile(e){ setFile(e.target.files?.[0] ?? null) }
  function handleUpload(){
    if(!file) return alert('Please select a file to upload')
    // stub: implement real upload to backend
    alert(`Would upload: ${file.name}`)
  }

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-[#111418] dark:text-white">
      <header className="border-b bg-white dark:bg-background-dark p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3"><svg className="w-6 h-6 text-primary" viewBox="0 0 48 48" fill="currentColor"><path d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z" /></svg><h2 className="font-bold">CertVerify Admin</h2></div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-black">Upload Student Data</h1>
          <p className="text-sm text-gray-600">Import bulk student records via Excel template to verify and issue certificates.</p>
        </div>

        <div className="bg-white rounded p-6 shadow">
          <div className="mb-4">
            <a href="#" className="text-primary underline">Download template</a>
          </div>
          <div className="flex items-center gap-4">
            <input type="file" accept=".xlsx,.csv" onChange={handleFile} />
            <button onClick={handleUpload} className="px-4 py-2 bg-primary text-white rounded">Upload</button>
          </div>
          {file && <p className="mt-3 text-sm">Selected: {file.name}</p>}
        </div>

        <section className="mt-6">
          <h2 className="text-xl font-bold mb-4">Recent Uploads</h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-text-secondary dark:text-gray-400 uppercase bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="px-6 py-3 font-medium" scope="col">File Name</th>
                  <th className="px-6 py-3 font-medium" scope="col">Date</th>
                  <th className="px-6 py-3 font-medium" scope="col">Uploaded By</th>
                  <th className="px-6 py-3 font-medium" scope="col">Status</th>
                  <th className="px-6 py-3 font-medium text-right" scope="col">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="px-6 py-4 font-medium text-text-main dark:text-white">batch_eng_2023.xlsx</td>
                  <td className="px-6 py-4 text-text-secondary dark:text-gray-400">Oct 24, 2023</td>
                  <td className="px-6 py-4 text-text-secondary dark:text-gray-400">Admin User</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                      <span className="size-1.5 rounded-full bg-green-600 dark:bg-green-400"></span>
                      Completed
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <a className="font-medium text-primary hover:underline" href="#">View Log</a>
                  </td>
                </tr>
                <tr className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="px-6 py-4 font-medium text-text-main dark:text-white">med_students_v2.csv</td>
                  <td className="px-6 py-4 text-text-secondary dark:text-gray-400">Oct 22, 2023</td>
                  <td className="px-6 py-4 text-text-secondary dark:text-gray-400">Admin User</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
                      <span className="size-1.5 rounded-full bg-amber-600 dark:bg-amber-400"></span>
                      Warnings
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <a className="font-medium text-primary hover:underline" href="#">View Log</a>
                  </td>
                </tr>
                <tr className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="px-6 py-4 font-medium text-text-main dark:text-white">arts_failed_import.xlsx</td>
                  <td className="px-6 py-4 text-text-secondary dark:text-gray-400">Oct 20, 2023</td>
                  <td className="px-6 py-4 text-text-secondary dark:text-gray-400">System</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
                      <span className="size-1.5 rounded-full bg-red-600 dark:bg-red-400"></span>
                      Failed
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <a className="font-medium text-primary hover:underline" href="#">Retry</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  )
}
