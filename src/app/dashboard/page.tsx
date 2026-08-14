'use client';
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import api from '@/lib/axios';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { Briefcase, Users, GraduationCap, Bell } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [stats, setStats] = useState({});
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (!user) router.push('/login');
    else {
      fetchNotifications();
      fetchStats();
    }
  }, [user]);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data.slice(0, 5));
    } catch (error) {}
  };

  const fetchStats = async () => {
    try {
      const res = await api.get('/alumni');
      setStats({ alumni: res.data.length });
    } catch (error) {}
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Welcome, {user.name}</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg border border-gray-200 flex items-center gap-3">
            <Users className="text-[#00ED64]" size={24} />
            <div>
              <p className="text-sm text-gray-500">Total Alumni</p>
              <p className="text-2xl font-bold">{stats.alumni || 0}</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 flex items-center gap-3">
            <Briefcase className="text-[#00ED64]" size={24} />
            <div>
              <p className="text-sm text-gray-500">Opportunities</p>
              <p className="text-2xl font-bold">Loading...</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg border border-gray-200 flex items-center gap-3">
            <Bell className="text-[#00ED64]" size={24} />
            <div>
              <p className="text-sm text-gray-500">Notifications</p>
              <p className="text-2xl font-bold">{notifications.length}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                href="/alumni"
                className="block bg-white p-3 rounded-md border border-gray-200 hover:bg-gray-50"
              >
                Browse Alumni Directory
              </Link>
              <Link
                href="/opportunities"
                className="block bg-white p-3 rounded-md border border-gray-200 hover:bg-gray-50"
              >
                View Opportunities
              </Link>
              {user.role === 'alumnus' && (
                <Link
                  href="/opportunities/new"
                  className="block bg-white p-3 rounded-md border border-gray-200 hover:bg-gray-50"
                >
                  Post an Opportunity
                </Link>
              )}
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold mb-4">Recent Notifications</h2>
            {notifications.length === 0 ? (
              <p className="text-gray-500">No notifications yet.</p>
            ) : (
              <ul className="bg-white rounded-md border divide-y">
                {notifications.map(n => (
                  <li key={n._id} className="p-3">
                    <p className="font-medium">{n.title}</p>
                    <p className="text-sm text-gray-600">{n.message}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
