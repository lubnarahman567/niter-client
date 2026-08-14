'use client';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Navbar from '@/components/Navbar';
import api from '@/lib/axios';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { Save, Briefcase, GraduationCap } from 'lucide-react';

export default function ProfileSetup() {
  const { user } = useAuthStore();
  const router = useRouter();
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (!user) router.push('/login');
    fetchProfile();
  }, [user]);

  const fetchProfile = async () => {
    try {
      const res = await api.get(`/profiles/${user?.id}`);
      if (res.data) reset(res.data);
    } catch (error) {
      // Profile might not exist yet
    }
  };

  const onSubmit = async (data: any) => {
    try {
      // Convert comma separated strings to arrays for skills etc.
      const formattedData = {
        ...data,
        skills:
          typeof data.skills === 'string'
            ? data.skills.split(',').map((s: string) => s.trim())
            : data.skills,
      };

      await api.put('/profiles', formattedData);
      toast.success('Profile updated successfully.');
      router.push('/dashboard');
    } catch (error) {
      toast.error('Failed to update profile.');
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />
      <div className="max-w-3xl mx-auto py-10 px-4">
        <div className="bg-canvas-white rounded-lg border border-hairline p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8 border-b border-hairline-soft pb-4">
            {user.role === 'student' ? (
              <GraduationCap size={28} className="text-brand-teal-deep" />
            ) : (
              <Briefcase size={28} className="text-brand-teal-deep" />
            )}
            <div>
              <h1 className="text-2xl font-bold text-ink">
                Complete Your Profile
              </h1>
              <p className="text-ink-slate text-sm">
                Update your information to get the best out of the platform.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-ink-charcoal mb-1">
                Bio Summary
              </label>
              <textarea
                {...register('bio')}
                className="input-field min-h-[100px]"
                placeholder="Briefly describe yourself..."
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-ink-charcoal mb-1">
                Skills (comma separated)
              </label>
              <input
                {...register('skills')}
                className="input-field"
                placeholder="React, Python, Supply Chain..."
              />
            </div>

            {user.role === 'alumnus' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-ink-charcoal mb-1">
                    Graduation Year
                  </label>
                  <input
                    type="number"
                    {...register('graduationYear')}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-charcoal mb-1">
                    Current Company
                  </label>
                  <input
                    {...register('currentCompany')}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-charcoal mb-1">
                    Designation
                  </label>
                  <input {...register('designation')} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-charcoal mb-1">
                    LinkedIn URL
                  </label>
                  <input {...register('linkedinUrl')} className="input-field" />
                </div>
              </div>
            )}

            {user.role === 'student' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-ink-charcoal mb-1">
                    Batch / Year
                  </label>
                  <input
                    type="number"
                    {...register('batchYear')}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-ink-charcoal mb-1">
                    Desired Industry
                  </label>
                  <input
                    {...register('desiredIndustry')}
                    className="input-field"
                    placeholder="e.g. Software, Textile Manufacturing"
                  />
                </div>
              </div>
            )}

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="btn-primary flex items-center gap-2"
              >
                <Save size={18} />
                Save Profile
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
