"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb Navigation */}
      <div className="py-4 px-4 sm:px-6 lg:px-40 mt-4">
        <nav className="inline-flex items-center space-x-2 bg-gray-100 px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base font-medium">
          <span className="text-gray-700">Home</span>
          <span className="text-gray-700">›</span>
          <span className="text-gray-700">About us</span>
        </nav>
      </div>

      {/* Main Content - Our Story Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Our Story */}
          <div className="space-y-4 lg:space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Our Story
            </h1>

            <div className="space-y-3 lg:space-y-4 text-gray-700 leading-relaxed">
              <p className="text-base sm:text-lg">
                Launched in 2015, Exclusive is South Asia&apos;s premier online
                shopping marketplace with an active presence in Bangladesh.
                Supported by wide range of tailored marketing, data and service
                solutions, Exclusive has 10,500 sellers and 300 brands and
                serves 3 millions customers across the region.
              </p>

              <p className="text-base sm:text-lg">
                Exclusive has more than 1 Million products to offer, growing at
                a very fast. Exclusive offers a diverse assortment in categories
                ranging from consumer.
              </p>
            </div>
          </div>

          {/* Right Side - About1 Image */}
          <div className="relative">
            <div className="aspect-square relative overflow-hidden rounded-lg">
              <Image
                src="/about1.png"
                alt="Hands touching different textiles - light blue cotton and cream wool fabrics"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Card 1 - Sellers */}
          <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-6 sm:p-8 text-center hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <svg
                className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              10.5k
            </h3>
            <p className="text-sm sm:text-base text-gray-600 font-medium">
              Sellers active our site
            </p>
          </div>

          {/* Card 2 - Monthly Sales */}
          <div className="bg-red-500 rounded-lg shadow-lg p-6 sm:p-8 text-center hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <svg
                className="w-6 h-6 sm:w-8 sm:h-8 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                />
              </svg>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              33k
            </h3>
            <p className="text-sm sm:text-base text-white font-medium">
              Monthly Product Sale
            </p>
          </div>

          {/* Card 3 - Customers */}
          <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-6 sm:p-8 text-center hover:shadow-xl transition-shadow relative sm:col-span-2 lg:col-span-1">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <svg
                className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              45.5k
            </h3>
            <p className="text-sm sm:text-base text-gray-600 font-medium">
              Customer active in our site
            </p>
            {/* Blue dashed line decoration - hidden on mobile */}
            <div className="hidden lg:block absolute -right-1 top-1/2 transform -translate-y-1/2 w-1 h-20 border-l-2 border-dashed border-blue-300 opacity-50"></div>
          </div>
        </div>

        {/* Customize Banner Section */}
        <div className="mt-12 lg:mt-20 rounded-2xl">
          <div className="mx-auto">
            <div className="relative">
              <Image
                src="/about2.png"
                alt="Various colorful fabrics and garments hanging on a line with wooden clothespins - showcasing textile variety and craftsmanship"
                width={1200}
                height={400}
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Lorem Ipsum Text Section */}
        <div className="mt-12 lg:mt-16 mx-auto">
          <div className="space-y-4 lg:space-y-6 text-gray-700 leading-relaxed">
            <p className="text-base sm:text-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur.
            </p>

            <p className="text-base sm:text-lg">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
              officia deserunt mollit anim id est laborum. Sed ut perspiciatis
              unde omnis iste natus error sit voluptatem accusantium doloremque
              laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
              veritatis et quasi architecto beatae vitae dicta sunt explicabo.
            </p>

            <p className="text-base sm:text-lg">
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit
              aut fugit, sed quia consequuntur magni dolores eos qui ratione
              voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem
              ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia
              non numquam eius modi tempora incidunt ut labore et dolore magnam
              aliquam quaerat voluptatem.
            </p>
          </div>
        </div>

        {/* Textile Collage Section */}
        <div className="mt-12 lg:mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* Top-Left: Hanging Garments (Large) */}
            <div className="md:row-span-2">
              <div className="relative h-64 sm:h-80 md:h-102 rounded-lg overflow-hidden">
                <Image
                  src="/about3.png"
                  alt="Three garments on wooden hangers - blue patterned skirt, cream patterned shirt, and dark blue flowing fabric"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Top-Right: Textured Fabric Close-up */}
            <div>
              <div className="relative h-40 sm:h-48 rounded-lg overflow-hidden">
                <Image
                  src="/about4.png"
                  alt="Golden-brown folded fabric with luxurious texture"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Bottom-Right: Folded Fabric Stack */}
            <div>
              <div className="relative h-40 sm:h-48 rounded-lg overflow-hidden">
                <Image
                  src="/about5.png"
                  alt="Stack of folded fabrics - olive green, cream, and pale yellow textiles"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Connect With Us Banner */}
        <div className="mt-12 lg:mt-20">
          <div className="bg-gradient-to-r from-pink-200 via-purple-200 to-orange-200 rounded-2xl p-6 sm:p-8 lg:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 lg:mb-8">
              CONNECT WITH US
            </h2>

            <div className="space-y-3 lg:space-y-4 mb-6 lg:mb-8">
              <div className="text-base sm:text-lg text-gray-700">
                <span className="font-medium">Locate Our Store :</span>
                <a
                  href="#"
                  className="text-blue-600 underline hover:text-blue-800 ml-1 sm:ml-2"
                >
                  Visit Our Store
                </a>
              </div>

              <div className="text-base sm:text-lg text-gray-700">
                <span className="font-medium">Mail Us :</span>
                <a
                  href="mailto:info@exclusive.com"
                  className="text-blue-600 underline hover:text-blue-800 ml-1 sm:ml-2 break-all"
                >
                  info@exclusive.com
                </a>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center justify-center space-x-4 sm:space-x-6">
              <a
                href="#"
                className="text-gray-700 underline hover:text-gray-900 text-base sm:text-lg font-medium"
              >
                Facebook
              </a>
              <div className="w-px h-4 sm:h-6 bg-gray-400"></div>
              <a
                href="#"
                className="text-gray-700 underline hover:text-gray-900 text-base sm:text-lg font-medium"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Service Guarantees Section */}
        <div className="mt-12 lg:mt-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Free and Fast Delivery */}
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#04465E] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 border-2 border-white shadow-lg">
                <svg
                  className="w-8 h-8 sm:w-10 sm:h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                  />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#04465E] mb-2">
                FREE AND FAST DELIVERY
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Free delivery for all orders over ₹2500
              </p>
            </div>

            {/* 24/7 Customer Service */}
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#04465E] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 border-2 border-white shadow-lg">
                <svg
                  className="w-8 h-8 sm:w-10 sm:h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                  />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#04465E] mb-2">
                24/7 CUSTOMER SERVICE
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Friendly 24/7 customer support
              </p>
            </div>

            {/* Money Back Guarantee */}
            <div className="text-center sm:col-span-2 lg:col-span-1">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#04465E] rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 border-2 border-white shadow-lg">
                <svg
                  className="w-8 h-8 sm:w-10 sm:h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#04465E] mb-2">
                MONEY BACK GUARANTEE
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                We return money within 30 days
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
