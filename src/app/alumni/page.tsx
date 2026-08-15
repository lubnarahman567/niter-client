'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import api from '@/lib/axios';
import { useRouter } from 'next/navigation';
import { Search, ExternalLink } from 'lucide-react';

export default function AlumniDirectory() {
  const [alumni, setAlumni] = useState<any[]>([]);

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

      if (filters.industry) {
        params.append(
          'industry',
          filters.industry
        );
      }

      if (filters.company) {
        params.append(
          'company',
          filters.company
        );
      }

      if (filters.skills) {
        params.append(
          'skills',
          filters.skills
        );
      }

      const res = await api.get(
        `/alumni?${params.toString()}`
      );

      console.log('Alumni Directory:', res.data);

      setAlumni(res.data);
    } catch (error) {
      console.error(
        'Failed to fetch alumni:',
        error
      );
    }
  };

  const handleSearch = () => {
    console.log('Search:', query);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Alumni Directory
          </h1>

          <p className="text-gray-500 mt-1">
            Find and connect with alumni
          </p>
        </div>

        {/* Search */}
        <div className="mb-8 flex flex-wrap gap-4 items-center">

          <input
            type="text"
            placeholder="Smart search: 'alumni in textile with 5+ years'"
            className="flex-1 min-w-[250px] p-3 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-[#00ED64]"
            value={query}
            onChange={(e) =>
              setQuery(e.target.value)
            }
          />

          <button
            onClick={handleSearch}
            className="px-5 py-3 bg-[#00B34B] text-white rounded-md hover:bg-[#009940] transition"
          >
            <Search size={20} />
          </button>

        </div>

        {/* Alumni Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

          {alumni.length === 0 ? (
            <p className="text-gray-500">
              No alumni found.
            </p>
          ) : (
            alumni.map((a) => (
              <div
                key={a._id}
                className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition"
              >

                {/* Name */}
                <h3 className="font-semibold text-xl text-gray-900">
                  {a.user?.name || 'Unknown'}
                </h3>

                {/* Designation */}
                <p className="text-gray-600 text-sm mt-1">
                  {a.designation ||
                    'Not specified'}

                  {a.currentCompany
                    ? ` @ ${a.currentCompany}`
                    : ''}
                </p>

                {/* Industry */}
                <p className="text-gray-500 text-sm mt-1">
                  {a.industry ||
                    'Industry not specified'}
                </p>

                {/* Buttons */}
                <div className="flex items-center gap-4 mt-5">

                  {/* View Profile */}
                  <button
                    onClick={() =>
                      router.push(
                        `/alumni/${a._id}`
                      )
                    }
                    className="text-[#00B34B] font-medium text-sm hover:underline"
                  >
                    View Profile
                  </button>

                  {/* LinkedIn */}
                  {a.linkedinUrl && (
                    <a
                      href={a.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[#0A66C2] font-medium text-sm hover:underline"
                    >
                      <ExternalLink
                        size={16}
                      />
                      LinkedIn
                    </a>
                  )}

                </div>
              </div>
            ))
          )}

        </div>
      </div>
    </div>
  );
}