"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Navbar from "@/components/Navbar";
import api from "@/lib/axios";
import { useAuthStore } from "@/store/authStore";
import { useRouter, useParams } from "next/navigation";
import toast from "react-hot-toast";

const opportunitySchema = z.object({
    type: z.enum(["internship", "job", "training", "workshop"]),
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    company: z.string().optional(),
    applyLink: z.string().url("Must be valid URL").optional().or(z.literal("")),
    contactInfo: z.string().optional(),
});

export default function EditOpportunityPage() {
    const { id } = useParams();
    const router = useRouter();
    const { user } = useAuthStore();
    const [loading, setLoading] = useState(true);
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: zodResolver(opportunitySchema),
    });

    useEffect(() => {
        if (!id) return;
        fetchOpportunity();
    }, [id]);

    const fetchOpportunity = async () => {
        try {
            const res = await api.get(`/opportunities/${id}`);
            const data = res.data;
            reset({
                type: data.type,
                title: data.title,
                description: data.description,
                company: data.company || "",
                applyLink: data.applyLink || "",
                contactInfo: data.contactInfo || "",
            });
            setLoading(false);
        } catch (error) {
            toast.error("Failed to fetch opportunity");
            router.push("/opportunities");
        }
    };

    const onSubmit = async (data: any) => {
        try {
            const payload = {
                ...data,
                applyLink: data.applyLink || undefined,
                contactInfo: data.contactInfo || undefined,
            };
            await api.put(`/opportunities/${id}`, payload);
            toast.success("Opportunity updated successfully!");
            router.push("/opportunities");
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Failed to update");
        }
    };

    if (loading) return <div className="min-h-screen bg-gray-50 flex items-center justify-center"><p>Loading...</p></div>;

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-2xl mx-auto py-8 px-4">
                <h1 className="text-3xl font-bold mb-6">Edit Opportunity</h1>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white p-6 rounded-lg shadow-sm">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                        <select {...register("type")} className="w-full border border-gray-300 rounded-md p-2">
                            <option value="internship">Internship</option>
                            <option value="job">Job</option>
                            <option value="training">Training</option>
                            <option value="workshop">Workshop</option>
                        </select>
                        {errors.type && <p className="text-red-500 text-sm mt-1">{errors.type.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                        <input {...register("title")} className="w-full border border-gray-300 rounded-md p-2" />
                        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea {...register("description")} rows={4} className="w-full border border-gray-300 rounded-md p-2" />
                        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Company (optional)</label>
                        <input {...register("company")} className="w-full border border-gray-300 rounded-md p-2" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Apply Link (optional)</label>
                        <input {...register("applyLink")} className="w-full border border-gray-300 rounded-md p-2" />
                        {errors.applyLink && <p className="text-red-500 text-sm mt-1">{errors.applyLink.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Contact Info (optional)</label>
                        <input {...register("contactInfo")} className="w-full border border-gray-300 rounded-md p-2" />
                    </div>

                    <button type="submit" className="w-full bg-[#00ED64] text-[#001E2B] font-semibold py-2 rounded-full hover:bg-[#00B34B] transition">
                        Save Changes
                    </button>
                </form>
            </div>
        </div>
    );
}