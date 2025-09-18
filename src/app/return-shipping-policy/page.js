"use client";

import Footer from "@/components/Footer";
import ScrollArrow from "@/components/ScrollArrow";

export default function ReturnShippingPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <div className="flex items-start space-x-3 sm:space-x-4">
            <div className="w-1 h-12 sm:h-16 bg-red-500 rounded-full mt-2"></div>
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                Return & Shipping Policy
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
            information. This Return & Shipping Policy explains how we collect,
            use, and safeguard your personal information when you use our
            services.
          </p>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            Please read this Return & Shipping Policy carefully before using our
            services. By using our services, you agree to the collection and use
            of information in accordance with this policy.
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
                    Return & Shipping Policy.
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
                      Directly from you when you use our website or mobile
                      application, or contact us for our services.
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      2
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      When you create an account on any of our platforms.
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      3
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      When you send or receive goods transported by us or
                      services provided by us.
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      4
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      When you use our tracking ID to track your package.
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      5
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      When you provide us with your personal identifiable
                      information to verify your identity.
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      6
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      Indirectly from you, when you purchase products or receive
                      packages from any of our clients with whom we have a
                      legally binding contract.
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      7
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      When you contact our customer support teams or when a
                      support ticket is created by you.
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      8
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      When you provide us with your feedback.
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      9
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      Through our social media pages, web forms and surveys,
                      off-site services and events that relate to our services,
                      and APIs.
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      10
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      At the time of delivering consignments.
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-3">
                    <span className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-gray-700 flex-shrink-0">
                      11
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">
                      Through any other interactions that you have with us.
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </section>

          {/* Shipping Policy */}
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">
              Shipping Policy
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Our shipping policy covers the following terms and conditions:
              </p>
              <ul className="space-y-2 sm:space-y-2 ml-4 sm:ml-6">
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    All orders are processed within 1-2 business days
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Standard shipping takes 3-7 business days
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Express shipping takes 1-3 business days (additional charges
                    apply)
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Free shipping on orders above ₹999
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    We ship to all major cities and towns in India
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Delivery times may vary due to weather conditions or other
                    factors beyond our control
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Return Policy */}
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">
              Return Policy
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Our return policy allows you to return items under the following
                conditions:
              </p>
              <ul className="space-y-2 sm:space-y-2 ml-4 sm:ml-6">
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Returns are accepted within 30 days of delivery
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Items must be in original condition with tags and packaging
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Return shipping charges are borne by the customer unless the
                    item is defective
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Refunds will be processed within 5-7 business days after
                    receiving the returned item
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Customized or personalized items cannot be returned
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Return requests must be initiated through our customer
                    support
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Exchange Policy */}
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">
              Exchange Policy
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                We offer exchanges for the following scenarios:
              </p>
              <ul className="space-y-2 sm:space-y-2 ml-4 sm:ml-6">
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Size exchanges are allowed within 15 days of delivery
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Color exchanges are subject to availability
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Exchange shipping charges are borne by the customer
                  </span>
                </li>
                <li className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-gray-700">
                    Items must be in original condition with all tags and
                    packaging
                  </span>
                </li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">
              Contact Us
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                If you have any questions about this Return & Shipping Policy or
                our services, please contact us at:
              </p>
              <div className="bg-gray-50 p-4 sm:p-6 rounded-lg">
                <p className="text-sm sm:text-base text-gray-700">
                  <strong>My Ace Courier & Services Pvt. Ltd.</strong>
                </p>
                <p className="text-sm sm:text-base text-gray-700">
                  Email: support@myacecourier.com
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
              Changes to This Policy
            </h2>
            <div className="space-y-3 sm:space-y-4">
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                We may update this Return & Shipping Policy from time to time.
                We will notify you of any changes by posting the new policy on
                this page and updating the &quot;Last Updated&quot; date.
              </p>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                You are advised to review this Return & Shipping Policy
                periodically for any changes. Changes to this policy are
                effective when they are posted on this page.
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
