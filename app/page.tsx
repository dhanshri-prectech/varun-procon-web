"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import { signIn } from "@/lib/api/auth";
import { toast } from "@/hooks/use-toast";

export default function AdminLoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const authData = await signIn(email, password);

      if (!authData.accessToken) {
        throw new Error("Invalid authentication response from server.");
      }

      localStorage.setItem("accessToken", authData.accessToken);
      localStorage.setItem("authData", JSON.stringify(authData));
      document.cookie = `accessToken=${authData.accessToken}; path=/; max-age=${60 * 60 * 24 * 7}`; // 7 days
      toast({
        title: "Welcome Admin Test!",
        description: "Sign-in successful.",
      });

      router.push("/dashboard/landing");
    } catch (submitError: any) {
     
      toast({
        title: "Login Failed",
        description: submitError?.message || "An error occurred during login.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "#F3F4F6" }}
    >
      {/* Centered card */}
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-sm bg-white rounded-2xl  border border-gray-100 px-8 py-10">
          {/* Logo + titles */}
          <div className="flex flex-col items-center mb-3">
            <div className="flex justify-center flex-col items-center">
              <Image
                src="/varun-procon-logo2.png"
                alt="Varun Procon"
                width={250}
                height={100}
              />{" "}
              <p className="text-sm text-[#6F6E73] font-bold text-center leading-relaxed">
                Correspondence Management System
              </p>
            </div>

            {/* ✅ Fixed: "Correspondence" (was "Correspondance") */}

            {/* ✅ Fixed: "Sign In" (was "Sign in") */}
            <p className="text-sm text-[#6F6E73] font-bold text-center leading-relaxed mt-5">
              Sign In
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="email"
                className="text-sm font-medium text-gray-700"
              >
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11 rounded-xl border-gray-200 bg-gray-50 focus:bg-white text-sm placeholder:text-gray-300 focus-visible:ring-1"
                style={{ "--tw-ring-color": "#C21D2E" } as React.CSSProperties}
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="password"
                className="text-sm font-medium text-gray-700"
              >
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11 rounded-xl border-gray-200 bg-gray-50 focus:bg-white text-sm placeholder:text-gray-300 pr-11 focus-visible:ring-1"
                  style={
                    { "--tw-ring-color": "#C21D2E" } as React.CSSProperties
                  }
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error ? (
              <p className="text-sm text-red-600 text-center">{error}</p>
            ) : null}

            {/* Submit */}
            <Button
              type="submit"
              className="h-11 rounded-xl text-white font-semibold text-sm mt-1 transition-opacity"
              style={{
                backgroundColor: "#C21D2E",
                boxShadow: "0 4px 14px rgba(194,29,46,0.3)",
              }}
              disabled={loading}
            >
              {"Sign In"}
            </Button>
          </form>

          {/* Forgot password */}
          {/* <div className="mt-5 text-center">
            <Link
              href="/admin/forgot-password"
              className="text-sm font-medium hover:underline transition-colors"
              style={{ color: "#C21D2E" }}
            >
              Forgot password?
            </Link>
          </div> */}
        </div>
      </div>

      {/* Footer */}
      <div className="pb-6 flex justify-center">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>© {new Date().getFullYear()} Made in</span>

          <Image
            src="/india-flag-icon.png"
            alt="India Flag"
            width={18}
            height={18}
            className="object-contain"
          />

          <span>by</span>

          <Image
            src="/image-logo.png"
            alt="Prectech"
            width={85}
            height={24}
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}
