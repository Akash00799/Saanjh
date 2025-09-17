"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useProfile } from "@/hooks/useRedux";
import Button from "@/components/Button";

export default function LoginPage() {
  const { updateProfile } = useProfile();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call and update Redux profile
    setTimeout(() => {
      console.log("Logging in with phone:", phoneNumber);
      // Update profile with phone number
      updateProfile({ contactNumber: phoneNumber });
      // Navigate to OTP page after successful login
      router.push("/otp");
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Logo at top center */}
      <div className="pt-8 pb-4">
        <div className="flex justify-center">
          <div className="flex items-center justify-center gap-3">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <Image
                src="/saanjh logo.jpg"
                alt="Saanjh Logo"
                width={64}
                height={64}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-2xl font-bold text-gray-800">Saanjh</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-120px)]">
        {/* Left Section - Textile Products Display */}
        <div className="hidden lg:flex lg:w-1/2 bg-white items-center justify-center p-8">
          <div className="w-full max-w-lg">
            <div className="flex justify-center items-center">
              <Image
                src="/signup.jpg"
                alt="Textile Products Display"
                width={600}
                height={200}
                className="w-full h-48 object-cover rounded-lg shadow-lg"
                priority
              />
            </div>
          </div>
        </div>

        {/* Right Section - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-6 lg:p-8">
          <div className="w-full max-w-md">
            <div className="mb-6 sm:mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                Welcome To Saanjh!
              </h1>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                Login
              </h2>
              <p className="text-sm sm:text-base text-gray-800">
                Enter your Phone Number
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 sm:space-y-6">
              {/* Phone Number Input */}
              <div>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-0 py-2 sm:py-3 text-sm sm:text-base border-0 border-b border-gray-500 focus:border-blue-500 focus:outline-none focus:ring-0 bg-transparent"
                  placeholder="Phone Number"
                  required
                />
              </div>

              {/* Login Button and Forgot Password */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0">
                <Button
                  type="submit"
                  isLoading={isLoading}
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {isLoading ? "Logging In..." : "Log In"}
                </Button>
                <Link
                  href="#"
                  className="text-xs sm:text-sm text-[#C43C3C] underline-offset-4 hover:underline"
                >
                  Forget Password?
                </Link>
              </div>
            </form>

            {/* Signup Link */}
            <div className="mt-8 text-center">
              <p className="text-gray-600">
                New here?{" "}
                <Link
                  href="/signup"
                  className="text-gray-600 underline hover:text-blue-700"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
