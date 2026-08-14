'use client';
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import api from '@/lib/axios';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export default function AlumniDirectory() {
  const [alumni, setAlumni] = useState([]);
  const [filters, setFilters] = useState({
    industry: '',
    company: '',
    skills: '',
  });
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetchAlumni();
  }, []);

  const fetchAlumni = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.industry) params.append('industry', filters.industry);
      if (filters.company) params.append('company', filters.company);
      if (filters.skills) params.append('skills', filters.skills);
      const res = await api.get(`/alumni?${params.toString()}`);
      setAlumni(res.data);
    } catch (error) {}
  };

  const handleSearch = () => {
    // Navigate to smart search or filter
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Alumni Directory</h1>
        <div className="mb-6 flex flex-wrap gap-4 items-center">
          <input
            type="text"
            placeholder="Smart search: 'alumni in textile with 5+ years'"
            className="flex-1 min-w-[250px] p-2 border border-gray-300 rounded-md"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button
            onClick={handleSearch}
            className="px-4 py-2 bg-[#00ED64] text-white rounded-md"
          >
            <Search size={20} />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {alumni.map(a => (
            <div
              key={a._id}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition"
            >
              <h3 className="font-semibold">{a.user?.name}</h3>
              <p className="text-gray-600 text-sm">
                {a.designation} @ {a.currentCompany}
              </p>
              <p className="text-gray-500 text-sm">{a.industry}</p>
              <button
                onClick={() => router.push(`/alumni/${a.user?._id}`)}
                className="mt-2 text-[#00B34B] font-medium text-sm"
              >
                View Profile
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
