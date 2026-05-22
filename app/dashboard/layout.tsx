"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { signOut } from "@/lib/api/auth";
import { toast } from "@/hooks/use-toast";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut();
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
      });
    } catch (submitError: any) {
      toast({
        title: "Logout Failed",
        description: submitError?.message || "An error occurred during logout.",
        variant: "destructive",
      });
    } finally {
      // Remove local storage
      localStorage.removeItem("accessToken");
      localStorage.removeItem("authData");

      // Remove cookie
      document.cookie =
        "accessToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";

      // Redirect to login
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Fixed sidebar */}
      <Sidebar />

      <div
        id="main-content"
        className="flex-1 flex flex-col min-h-screen"
        style={{
          marginLeft: "240px",
          transition: "margin-left 300ms ease-in-out",
        }}
      >
        {/* Top bar */}
        <header className="sticky top-0 z-30 h-[70px] bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div id="page-title-slot" />

          <div className="flex items-center gap-3 ml-auto">
            {/* Bell */}
            <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#6B7280"
                strokeWidth="2"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>

              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {/* Sign Out */}
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="h-9 gap-2 cursor-pointer text-sm font-medium text-gray-600 hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-colors"
            >
              <LogOut size={15} />
              Sign Out
            </Button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-2">{children}</main>
      </div>
    </div>
  );
}
