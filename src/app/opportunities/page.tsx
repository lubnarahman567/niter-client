"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import api from "@/lib/axios";
import { useAuthStore } from "@/store/authStore";
import { Briefcase, Pencil, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

export default function Opportunities() {
    const [opportunities, setOpportunities] = useState<any[]>([]);
    const { user, accessToken } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        // যদি ইউজার না থাকে তাহলে লগইন পেজে পাঠাই
        if (!user || !accessToken) {
            router.push("/login");
            return;
        }
        fetchOpportunities();
    }, [user, accessToken]);

    const fetchOpportunities = async () => {
        try {
            const res = await api.get("/opportunities");
            setOpportunities(res.data);
        } catch (error: any) {
            if (error.response?.status === 401) {
                // 401 হলে লগইন পেজে রিডাইরেক্ট আগে থেকেই হয়েছে
                toast.error("Session expired. Please login again.");
            } else {
                toast.error("Failed to load opportunities");
            }
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this opportunity?")) return;
        try {
            await api.delete(`/opportunities/${id}`);
            toast.success("Opportunity deleted");
            setOpportunities(opportunities.filter(o => o._id !== id));
        } catch (error) {
            toast.error("Failed to delete");
        }
    };

    // ইউজার না থাকলে কিছুই রেন্ডার না করি (রিডাইরেক্ট হচ্ছে)
    if (!user || !accessToken) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <p>Redirecting to login...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">Opportunities</h1>
                    <button
                        onClick={() => router.push("/opportunities/new")}
                        className="px-4 py-2 bg-[#00ED64] text-white rounded-md"
                    >
                        Post New
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {opportunities.map((opp) => {
                        const isOwner = user?.id === opp.postedByAlumnusId;
                        return (
                            <div key={opp._id} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Briefcase size={20} className="text-[#00ED64]" />
                                            <span className="text-sm font-medium text-gray-500 uppercase">{opp.type}</span>
                                        </div>
                                        <h3 className="font-semibold">{opp.title}</h3>
                                        <p className="text-gray-600 text-sm mb-2">{opp.company}</p>
                                        <p className="text-gray-700 text-sm mb-2 line-clamp-2">{opp.description}</p>
                                        {opp.applyLink && (
                                            <a href={opp.applyLink} target="_blank" rel="noopener" className="text-[#00B34B] text-sm">
                                                Apply
                                            </a>
                                        )}
                                    </div>
                                    {isOwner && (
                                        <div className="flex gap-2 ml-4">
                                            <button
                                                onClick={() => router.push(`/opportunities/${opp._id}/edit`)}
                                                className="p-2 text-gray-500 hover:text-[#00B34B] transition"
                                                title="Edit"
                                            >
                                                <Pencil size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(opp._id)}
                                                className="p-2 text-gray-500 hover:text-red-500 transition"
                                                title="Delete"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}