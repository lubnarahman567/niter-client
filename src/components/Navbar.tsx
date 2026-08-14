"use client";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { Bell, LogOut, User as UserIcon, ShieldCheck } from "lucide-react";

export default function Navbar() {
    const { user, logout } = useAuthStore();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push("/login");
    };

    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link href="/" className="flex items-center gap-2 font-bold text-gray-900">
                        <div className="w-8 h-8 bg-[#001E2B] rounded-md flex items-center justify-center text-[#00ED64]">
                            N
                        </div>
                        NITER Connect
                    </Link>

                    <div className="flex items-center gap-3">
                        {user ? (
                            <>
                                <span className="text-sm text-gray-600 hidden md:block">
                                    {user.name} ({user.role})
                                </span>
                                <Link href="/notifications" className="p-2 hover:bg-gray-100 rounded-full text-gray-700">
                                    <Bell size={20} />
                                </Link>
                                {user.role === "admin" && (
                                    <>
                                        <Link href="/admin/verifications" className="text-sm font-medium hover:text-[#00B34B]">
                                            Verifications
                                        </Link>
                                        <Link href="/admin/users" className="text-sm font-medium hover:text-[#00B34B]">
                                            Alumni Mgmt
                                        </Link>
                                    </>
                                )}
                                <Link href="/profile/setup" className="p-2 hover:bg-gray-100 rounded-full text-gray-700">
                                    <UserIcon size={20} />
                                </Link>
                                <button onClick={handleLogout} className="p-2 hover:bg-gray-100 rounded-full text-gray-700">
                                    <LogOut size={20} />
                                </button>
                            </>
                        ) : (
                            <Link href="/login" className="px-4 py-2 bg-[#00ED64] text-[#001E2B] font-semibold rounded-full hover:bg-[#00B34B] transition">
                                Sign In
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}