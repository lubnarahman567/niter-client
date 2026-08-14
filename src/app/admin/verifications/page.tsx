"use client";
import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import api from "@/lib/axios";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { CheckCircle, ShieldAlert, Trash2, XCircle } from "lucide-react";

export default function AdminVerifications() {
    const [profiles, setProfiles] = useState<any[]>([]);
    const { user } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        if (user?.role !== "admin") {
            router.push("/dashboard");
            return;
        }
        fetchVerifications();
    }, [user]);

    const fetchVerifications = async () => {
        try {
            const res = await api.get("/admin/verifications");
            setProfiles(res.data);
        } catch (error) {
            toast.error("Failed to load verifications.");
        }
    };

    const handleAction = async (alumnusId: string, status: "verified" | "rejected") => {
        try {
            await api.patch(`/admin/verify/${alumnusId}`, { status });
            toast.success(`Profile ${status} successfully.`);
            setProfiles(profiles.filter(p => p.user._id !== alumnusId));
        } catch (error) {
            toast.error("Action failed.");
        }
    };

    const handleDelete = async (alumnusId: string) => {
        if (!confirm("Delete this user and all related data? This action cannot be undone.")) return;
        try {
            await api.delete(`/admin/delete-user/${alumnusId}`);
            toast.success("User deleted.");
            setProfiles(profiles.filter(p => p.user._id !== alumnusId));
        } catch (error) {
            toast.error("Failed to delete user.");
        }
    };

    if (!user || user.role !== "admin") return null;

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-6xl mx-auto py-10 px-4">
                <div className="flex items-center gap-3 mb-8">
                    <ShieldAlert size={28} className="text-[#001E2B]" />
                    <h1 className="text-2xl font-bold text-[#001E2B]">Pending Verifications</h1>
                </div>

                {profiles.length === 0 ? (
                    <div className="bg-white border border-gray-200 rounded-lg p-10 text-center">
                        <p className="text-gray-500">No pending verifications at the moment.</p>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {profiles.map((profile) => (
                            <div key={profile._id} className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col md:flex-row justify-between items-center shadow-sm">
                                <div>
                                    <h3 className="text-lg font-bold text-[#001E2B]">{profile.user?.name}</h3>
                                    <p className="text-sm text-gray-600">{profile.user?.email} • Graduated: {profile.graduationYear}</p>
                                    <p className="text-sm font-medium mt-2">{profile.designation} @ {profile.currentCompany}</p>
                                </div>
                                <div className="flex gap-3 mt-4 md:mt-0">
                                    <button
                                        onClick={() => handleDelete(profile.user._id)}
                                        className="px-4 py-2 flex items-center gap-2 border border-red-200 text-red-600 rounded-full hover:bg-red-50 transition"
                                    >
                                        <Trash2 size={18} /> Delete
                                    </button>
                                    <button
                                        onClick={() => handleAction(profile.user._id, "rejected")}
                                        className="px-4 py-2 flex items-center gap-2 border border-gray-200 text-gray-700 rounded-full hover:bg-gray-50 transition"
                                    >
                                        <XCircle size={18} className="text-red-500" /> Reject
                                    </button>
                                    <button
                                        onClick={() => handleAction(profile.user._id, "verified")}
                                        className="px-4 py-2 flex items-center gap-2 bg-[#001E2B] text-white rounded-full hover:bg-[#003D52] transition"
                                    >
                                        <CheckCircle size={18} className="text-[#00ED64]" /> Approve
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}