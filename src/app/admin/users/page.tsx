"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import api from "@/lib/axios";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { Trash2, ShieldCheck, ShieldX } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminUsers() {
    const [alumni, setAlumni] = useState<any[]>([]);
    const { user } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        if (user?.role !== "admin") {
            router.push("/dashboard");
            return;
        }
        fetchAlumni();
    }, [user]);

    const fetchAlumni = async () => {
        try {
            const res = await api.get("/admin/all-alumni");
            setAlumni(res.data);
        } catch (error) {
            toast.error("Failed to load alumni.");
        }
    };

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Delete alumni "${name}"? This action cannot be undone.`)) return;
        try {
            await api.delete(`/admin/delete-user/${id}`);
            toast.success("Alumni deleted.");
            setAlumni(alumni.filter(a => a.user._id !== id));
        } catch (error) {
            toast.error("Failed to delete.");
        }
    };

    const handleVerify = async (id: string, status: "verified" | "rejected") => {
        try {
            await api.patch(`/admin/verify/${id}`, { status });
            toast.success(`Profile ${status}`);
            fetchAlumni();
        } catch (error) {
            toast.error("Failed to update verification.");
        }
    };

    if (!user || user.role !== "admin") return null;

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-6">Manage Alumni</h1>
                <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="py-3 px-4 font-semibold text-sm text-gray-600">Name</th>
                                <th className="py-3 px-4 font-semibold text-sm text-gray-600">Email</th>
                                <th className="py-3 px-4 font-semibold text-sm text-gray-600">Designation</th>
                                <th className="py-3 px-4 font-semibold text-sm text-gray-600">Verification</th>
                                <th className="py-3 px-4 font-semibold text-sm text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {alumni.map((al) => (
                                <tr key={al._id} className="hover:bg-gray-50">
                                    <td className="py-3 px-4 font-medium">{al.user?.name}</td>
                                    <td className="py-3 px-4">{al.user?.email}</td>
                                    <td className="py-3 px-4">{al.designation} @ {al.currentCompany}</td>
                                    <td className="py-3 px-4">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                            al.verificationStatus === 'verified' ? 'bg-green-100 text-green-800' :
                                            al.verificationStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-red-100 text-red-800'
                                        }`}>
                                            {al.verificationStatus}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleVerify(al.user._id, 'verified')}
                                                className="p-2 text-green-600 hover:bg-green-50 rounded-full"
                                                title="Verify"
                                            >
                                                <ShieldCheck size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleVerify(al.user._id, 'rejected')}
                                                className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-full"
                                                title="Reject"
                                            >
                                                <ShieldX size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(al.user._id, al.user?.name)}
                                                className="p-2 text-red-600 hover:bg-red-50 rounded-full"
                                                title="Delete"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}