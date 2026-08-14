"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Navbar from "@/components/Navbar";
import api from "@/lib/axios";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const opportunitySchema = z.object({
    type: z.enum(["internship", "job", "training", "workshop"]),
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(10, "Description must be at least 10 characters"),
    company: z.string().optional(),
    applyLink: z.string().url("Must be a valid URL").optional().or(z.literal("")),
    contactInfo: z.string().optional(),
});

export default function NewOpportunity() {
    const { user } = useAuthStore();
    const router = useRouter();
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(opportunitySchema),
        defaultValues: { type: "internship" }
    });

    const onSubmit = async (data) => {
        try {
            const payload = {
                ...data,
                applyLink: data.applyLink || undefined,
                contactInfo: data.contactInfo || undefined,
            };
            const res = await api.post("/opportunities", payload);
            toast.success("Opportunity posted successfully!");
            router.push("/opportunities");
        } catch (error) {
            const message = error.response?.data?.message || error.response?.data?.errors?.[0] || "Failed to post";
            toast.error(message);
        }
    };

    if (!user || user.role !== 'alumnus') {
        return <p className="text-center mt-10">Only verified alumni can post.</p>;
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-2xl mx-auto py-8 px-4">
                <h1 className="text-3xl font-bold mb-6">Post a New Opportunity</h1>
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
                        <input {...register("title")} className="w-full border border-gray-300 rounded-md p-2" placeholder="e.g. Internship Opportunity at Walton" />
                        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea {...register("description")} rows={4} className="w-full border border-gray-300 rounded-md p-2" placeholder="Describe the opportunity details..." />
                        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Company (optional)</label>
                        <input {...register("company")} className="w-full border border-gray-300 rounded-md p-2" placeholder="Company name" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Apply Link (optional)</label>
                        <input {...register("applyLink")} className="w-full border border-gray-300 rounded-md p-2" placeholder="https://example.com/apply" />
                        {errors.applyLink && <p className="text-red-500 text-sm mt-1">{errors.applyLink.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Contact Info (optional)</label>
                        <input {...register("contactInfo")} className="w-full border border-gray-300 rounded-md p-2" placeholder="Phone or email" />
                    </div>

                    <button type="submit" className="w-full bg-[#00ED64] text-[#001E2B] font-semibold py-2 rounded-full hover:bg-[#00B34B] transition">
                        Publish Opportunity
                    </button>
                </form>
            </div>
        </div>
    );
}