'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import api from '@/lib/axios';
import { ArrowLeft, ExternalLink } from 'lucide-react';

export default function AlumniProfile() {
  const params = useParams();
  const router = useRouter();

  const id = params.id;

  const [alumni, setAlumni] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchAlumni = async () => {
      try {
        const res = await api.get(`/alumni/${id}`);

        console.log('Alumni Profile:', res.data);

        setAlumni(res.data);
      } catch (error) {
        console.error('Failed to fetch alumni:', error);
        setAlumni(null);
      } finally {
        setLoading(false);
      }
    };

    fetchAlumni();
  }, [id]);

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <div className="max-w-5xl mx-auto px-4 py-10">
          <p className="text-gray-500">
            Loading profile...
          </p>
        </div>
      </div>
    );
  }

  // Not Found
  if (!alumni) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <div className="max-w-5xl mx-auto px-4 py-10">
          <h1 className="text-2xl font-bold">
            Alumni not found
          </h1>

          <button
            onClick={() => router.push('/alumni')}
            className="mt-5 px-4 py-2 bg-[#00B34B] text-white rounded-md hover:bg-[#009940] transition"
          >
            Back to Alumni Directory
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-8">

        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-black mb-6 transition"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm">

          {/* Profile Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

            <div>
              {/* Name */}
              <h1 className="text-3xl font-bold text-gray-900">
                {alumni.user?.name || 'Unknown'}
              </h1>

              {/* Designation */}
              <p className="text-lg text-gray-600 mt-2">
                {alumni.designation || 'Not specified'}
              </p>

              {/* Company */}
              {alumni.currentCompany && (
                <p className="text-gray-500 mt-1">
                  {alumni.currentCompany}
                </p>
              )}

              {/* Industry */}
              {alumni.industry && (
                <p className="text-gray-500 mt-1">
                  {alumni.industry}
                </p>
              )}
            </div>

            {/* LinkedIn */}
            {alumni.linkedinUrl && (
              <a
                href={alumni.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0A66C2] text-white rounded-lg hover:bg-[#004182] transition"
              >
                <ExternalLink size={18} />
                View LinkedIn Profile
              </a>
            )}
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-8" />

          {/* About */}
          {alumni.bio && (
            <div className="mb-7">
              <h2 className="text-xl font-semibold mb-2">
                About
              </h2>

              <p className="text-gray-600 leading-7">
                {alumni.bio}
              </p>
            </div>
          )}

          {/* Skills */}
          {alumni.skills && (
            <div className="mb-7">
              <h2 className="text-xl font-semibold mb-3">
                Skills
              </h2>

              <div className="flex flex-wrap gap-2">
                {Array.isArray(alumni.skills) ? (
                  alumni.skills.map(
                    (skill: string, index: number) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    )
                  )
                ) : (
                  <span className="text-gray-600">
                    {alumni.skills}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Education */}
          {alumni.education && (
            <div className="mb-7">
              <h2 className="text-xl font-semibold mb-2">
                Education
              </h2>

              <p className="text-gray-600">
                {alumni.education}
              </p>
            </div>
          )}

          {/* Graduation Year */}
          {alumni.graduationYear && (
            <div className="mb-7">
              <h2 className="text-xl font-semibold mb-2">
                Graduation Year
              </h2>

              <p className="text-gray-600">
                {alumni.graduationYear}
              </p>
            </div>
          )}

          {/* Experience */}
          {alumni.experienceYears && (
            <div className="mb-7">
              <h2 className="text-xl font-semibold mb-2">
                Experience
              </h2>

              <p className="text-gray-600">
                {alumni.experienceYears} years
              </p>
            </div>
          )}

          {/* Location */}
          {alumni.location && (
            <div>
              <h2 className="text-xl font-semibold mb-2">
                Location
              </h2>

              <p className="text-gray-600">
                {alumni.location}
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}