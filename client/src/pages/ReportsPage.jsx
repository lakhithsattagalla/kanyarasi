import { useEffect, useState } from 'react';
import axios from 'axios';
import { FaFilePdf, FaDownload } from 'react-icons/fa';

const ReportsPage = () => {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axios.get('/api/data/reports', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
        setReports(res.data.reports || []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchReports();
  }, []);

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft backdrop-blur-xl">
        <h1 className="text-3xl font-semibold text-slate-900">Health reports</h1>
        <p className="mt-3 text-slate-600">Generate and download a PDF summary of symptoms, AI guidance, hospitals, schemes, and recommendations.</p>
      </section>
      <section className="grid gap-6 md:grid-cols-2">
        {reports.length ? reports.map((report) => (
          <div key={report._id} className="rounded-[28px] border border-slate-200 bg-white/80 p-6 shadow-sm">
            <div className="mb-3 flex items-center gap-3 text-brand-600"><FaFilePdf className="text-xl" /><h3 className="text-xl font-semibold text-slate-900">Report #{report._id.slice(-6)}</h3></div>
            <p className="text-sm text-slate-600">{report.summary}</p>
            <div className="mt-4 text-sm text-slate-500">Risk: {report.riskLevel}</div>
            {report.pdfUrl ? <a href={report.pdfUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white"><FaDownload /> Download PDF</a> : null}
          </div>
        )) : <div className="rounded-[28px] border border-dashed border-slate-300 bg-white/70 p-8 text-slate-500">No reports generated yet.</div>}
      </section>
    </div>
  );
};

export default ReportsPage;
