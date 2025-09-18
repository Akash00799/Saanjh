"use client";

import Footer from "@/components/Footer";
import ScrollArrow from "@/components/ScrollArrow";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <div className="flex items-start space-x-3 sm:space-x-4">
            <div className="w-1 h-12 sm:h-16 bg-red-500 rounded-full mt-2"></div>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                Privacy Policy
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-gray-600">
                Lorem Ipsum Dummy Text
              </p>
            </div>
          </div>
        </div>

        {/* Introduction */}
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4 sm:mb-6">
            At <strong>My Ace Courier & Services Pvt. Ltd.</strong> (referred to
            as &quot;My Ace Courier&quot;), we value the trust you place in us
            and recognize the importance of protecting your personal
            information. This Privacy Policy explains how we collect, use, and
            safeguard your personal information when you use our services.
          </p>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            Please read this Privacy Policy carefully before using our services.
            By using our services, you agree to the collection and use of
            information in accordance with this policy.
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8 sm:space-y-10 lg:space-y-12">
          {/* The Data We Collect */}
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">
              The Data We Collect
            </h2>

            {/* Personal Information */}
            <div className="mb-8">
              <div className="flex items-start space-x-2 sm:space-x-3 mb-3 sm:mb-4">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Personal Information
                </h3>
              </div>

              <div className="ml-4 sm:ml-6 space-y-3 sm:space-y-4">
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  We collect personally identifiable information when you avail
                  our services. This information is used for contact and
                  identification purposes.
                </p>

                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  The types of personal identifiable information we may collect
                  include:
                </p>

                <ul className="space-y-2 sm:space-y-3 ml-2 sm:ml-4">
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <div className="w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-gray-700">
                      First Name & Last Name
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <div className="w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-gray-700">
                      Email Address
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <div className="w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-gray-700">
                      KYC Details / Documents
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <div className="w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-gray-700">
                      Phone Number
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <div className="w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-gray-700">
                      Address, State, Province, ZIP/Postal code, City
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <div className="w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                      <svg
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-sm sm:text-base text-gray-700">
                      Geographical Location
                    </span>
                  </li>
                </ul>

                <div className="space-y-3 sm:space-y-4 mt-4 sm:mt-6">
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    If you provide information for another person, you must be
                    authorized to do so and must inform that person about this
                    Privacy Policy.
                  </p>

                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    While personal identifiable information is required for our
                    services, sharing this information is optional. However,
                    withholding certain information may prevent us from
                    providing our services to you.
                  </p>

                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                    We may request additional information on a case-by-case
                    basis. Only information that specifically reveals your
                    identity is considered personal identifiable information.
                  </p>
                </div>
              </div>
            </div>

            {/* Usage Information */}
            <div className="mb-6 sm:mb-8">
              <div className="flex items-start space-x-2 sm:space-x-3 mb-3 sm:mb-4">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Usage Information
                </h3>
              </div>

              <div className="ml-4 sm:ml-6">
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  We collect information that your browser sends whenever you
                  visit our official website or mobile application.
                </p>
              </div>
            </div>

            {/* Cookies Information */}
            <div className="mb-6 sm:mb-8">
              <div className="flex items-start space-x-2 sm:space-x-3 mb-3 sm:mb-4">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Cookies Information
                </h3>
              </div>

              <div className="ml-4 sm:ml-6 space-y-3 sm:space-y-4">
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  Our website or mobile application uses cookies to track and
                  store information based on your activity.
                </p>

                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  You can disable cookies in your browser settings. However,
                  this may limit or diminish your experience and prevent some
                  platform features from working as intended.
                </p>
              </div>
            </div>

            {/* Data Collection: When & How */}
            <div className="mb-6 sm:mb-8">
              <div className="flex items-start space-x-2 sm:space-x-3 mb-3 sm:mb-4">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Data Collection: When & How
                </h3>
              </div>

              <div className="ml-4 sm:ml-6 space-y-3 sm:space-y-4">
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  The following is a list of ways we collect personal
                  identifiable information:
                </p>

                <ol className="space-y-2 sm:space-y-3 ml-2 sm:ml-4">
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      1
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      Direct interaction (website, app, contact for services)
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      2
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      Account creation on platforms
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      3
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      Sending or receiving goods/services
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      4
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      Using a tracking ID for packages
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      5
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      Providing information for identity verification
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      6
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      Indirectly, through purchases/packages from clients with
                      binding contracts
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      7
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      Contacting customer support or creating a support ticket
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      8
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      Providing feedback
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      9
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      Through social media, web forms, surveys, off-site
                      services, events, and APIs
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      10
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      At the time of delivering consignments
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      11
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      Through any other interactions with the user
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </section>

          {/* Additional Sections */}
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">
              How We Use Your Information
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                We use the collected information for various purposes, including
                but not limited to:
              </p>
              <ul className="space-y-2 sm:space-y-2 ml-4 sm:ml-6">
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Providing and maintaining our services
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Processing transactions and delivering packages
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Communicating with you about your orders and services
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Improving our services and customer experience
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Complying with legal obligations
                  </span>
                </li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">
              Data Security
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                We implement appropriate security measures to protect your
                personal information against unauthorized access, alteration,
                disclosure, or destruction. However, no method of transmission
                over the internet or electronic storage is 100% secure.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">
              Contact Us
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                If you have any questions about this Privacy Policy or our data
                practices, please contact us at:
              </p>
              <div className="bg-gray-50 p-4 sm:p-6 rounded-lg">
                <p className="text-sm sm:text-base text-gray-700">
                  <strong>My Ace Courier & Services Pvt. Ltd.</strong>
                </p>
                <p className="text-sm sm:text-base text-gray-700">
                  Email: privacy@myacecourier.com
                </p>
                <p className="text-sm sm:text-base text-gray-700">
                  Phone: +91-XXXXXXXXXX
                </p>
                <p className="text-sm sm:text-base text-gray-700">
                  Address: [Company Address]
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">
              Changes to This Privacy Policy
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                We may update our Privacy Policy from time to time. We will
                notify you of any changes by posting the new Privacy Policy on
                this page and updating the &quot;Last Updated&quot; date.
              </p>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                You are advised to review this Privacy Policy periodically for
                any changes. Changes to this Privacy Policy are effective when
                they are posted on this page.
              </p>
            </div>
          </section>
        </div>
      </div>

      {/* Footer Component */}
      <Footer />

      {/* Scroll Arrow */}
      <ScrollArrow />
    </div>
  );
}
