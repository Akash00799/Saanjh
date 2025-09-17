"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useProfile } from "@/hooks/useRedux";
import Button from "@/components/Button";

export default function SignupPage() {
  const { updateProfile } = useProfile();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      console.log("Creating account with:", formData);
      // Update profile with user data
      updateProfile({
        firstName: formData.name.split(" ")[0] || formData.name,
        lastName: formData.name.split(" ").slice(1).join(" ") || "",
        contactNumber: formData.phone,
      });
      alert("Account created successfully!");
      setIsLoading(false);
    }, 1000);
  };

  const handleGoogleSignup = async () => {
    setIsLoading(true);

    setTimeout(() => {
      console.log("Google signup initiated");
      alert("Google signup functionality - would redirect to Google OAuth");
      setIsLoading(false);
    }, 1000);
  };
  return (
    <div className="min-h-screen bg-white">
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

        <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-6 lg:p-8">
          <div className="w-full max-w-md">
            <div className="mb-6 sm:mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                Create an account
              </h1>
              <p className="text-sm sm:text-base text-gray-800">
                Enter your details below
              </p>
            </div>

            <form
              onSubmit={handleCreateAccount}
              className="space-y-4 sm:space-y-6"
            >
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-0 py-2 sm:py-3 text-sm sm:text-base border-0 border-b border-gray-500 focus:border-blue-500 focus:outline-none focus:ring-0 bg-transparent"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-0 py-2 sm:py-3 text-sm sm:text-base border-0 border-b border-gray-500 focus:border-blue-500 focus:outline-none focus:ring-0 bg-transparent"
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              <Button
                type="submit"
                isLoading={isLoading}
                variant="primary"
                size="lg"
                fullWidth
              >
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or</span>
                </div>
              </div>

              <Button
                type="button"
                onClick={handleGoogleSignup}
                isLoading={isLoading}
                variant="oauth"
                size="lg"
                fullWidth
                leftIcon={
                  <div className="w-5 h-5 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-5 h-5">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                  </div>
                }
              >
                {isLoading ? "Signing up..." : "Sign up with Google"}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-gray-600">
                Already have account?{" "}
                <Link
                  href="/login"
                  className="text-gray-600 underline hover:text-blue-700"
                >
                  Log in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
