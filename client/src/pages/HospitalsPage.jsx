import { useEffect, useState } from 'react';
import axios from 'axios';
import { FaHospital, FaMapMarkedAlt } from 'react-icons/fa';

const HospitalsPage = () => {
  const [hospitals, setHospitals] = useState([]);

  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        const res = await axios.get('/api/data/hospitals', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
        setHospitals(res.data.hospitals || []);
      } catch (error) {
        console.error(error);
      }
    };
    fetchHospitals();
  }, []);

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/70 bg-white/80 p-8 shadow-soft backdrop-blur-xl">
        <h1 className="text-3xl font-semibold text-slate-900">Nearby hospitals</h1>
        <p className="mt-3 text-slate-600">View emergency, government, and private facilities with ratings and availability.</p>
      </section>
      <section className="grid gap-6 md:grid-cols-2">
        {hospitals.map((hospital) => (
          <div key={hospital._id} className="rounded-[28px] border border-slate-200 bg-white/80 p-6 shadow-sm">
            <div className="mb-3 flex items-center gap-3 text-brand-600"><FaHospital className="text-xl" /><h3 className="text-xl font-semibold text-slate-900">{hospital.name}</h3></div>
            <p className="text-sm text-slate-600">{hospital.address}</p>
            <p className="mt-2 text-sm text-slate-600">Rating: {hospital.rating || 'Not rated'}</p>
            <p className="mt-2 text-sm text-slate-600">Opening: {hospital.openingHours || 'Check locally'}</p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700"><FaMapMarkedAlt /> Navigate</div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default HospitalsPage;
