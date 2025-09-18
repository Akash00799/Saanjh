"use client";

import Footer from "@/components/Footer";
import ScrollArrow from "@/components/ScrollArrow";

export default function OrderCancellationReturnPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Main Title */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 underline">
            Order cancellation & Return Policy
          </h1>
        </div>

        {/* Cancellation Policy Section */}
        <section className="mb-8 sm:mb-12 lg:mb-16">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 underline">
              Cancellation Policy
            </h2>
          </div>

          <div className="space-y-4 sm:space-y-6 text-justify">
            <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum. Sed
              ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
              quae ab illo inventore veritatis et quasi architecto beatae vitae
              dicta sunt explicabo.
            </p>

            <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed">
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit
              aut fugit, sed quia consequuntur magni dolores eos qui ratione
              voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem
              ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia
              non numquam eius modi tempora incidunt ut labore et dolore magnam
              aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum
              exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid
              ex ea commodi consequatur? Quis autem vel eum iure reprehenderit
              qui in ea voluptate velit esse quam nihil molestiae consequatur,
              vel illum qui dolorem eum fugiat quo voluptas nulla pariatur.
            </p>

            <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed">
              At vero eos et accusamus et iusto odio dignissimos ducimus qui
              blanditiis praesentium voluptatum deleniti atque corrupti quos
              dolores et quas molestias excepturi sint occaecati cupiditate non
              provident, similique sunt in culpa qui officia deserunt mollitia
              animi, id est laborum et dolorum fuga. Et harum quidem rerum
              facilis est et expedita distinctio. Nam libero tempore, cum soluta
              nobis est eligendi optio cumque nihil impedit quo minus id quod
              maxime placeat facere possimus, omnis voluptas assumenda est,
              omnis dolor repellendus. Temporibus autem quibusdam et aut
              officiis debitis aut rerum necessitatibus saepe eveniet ut et
              voluptates repudiandae sint et molestiae non recusandae.
            </p>
          </div>
        </section>

        {/* Return Policy Section */}
        <section className="mb-8 sm:mb-12 lg:mb-16">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 underline">
              Return Policy
            </h2>
          </div>

          <div className="space-y-4 sm:space-y-6 text-justify">
            <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum. Sed
              ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
              quae ab illo inventore veritatis et quasi architecto beatae vitae
              dicta sunt explicabo.
            </p>

            <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed">
              Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit
              aut fugit, sed quia consequuntur magni dolores eos qui ratione
              voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem
              ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia
              non numquam eius modi tempora incidunt ut labore et dolore magnam
              aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum
              exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid
              ex ea commodi consequatur? Quis autem vel eum iure reprehenderit
              qui in ea voluptate velit esse quam nihil molestiae consequatur,
              vel illum qui dolorem eum fugiat quo voluptas nulla pariatur.
            </p>
          </div>
        </section>

        {/* Additional Policy Information */}
        <section className="mb-8 sm:mb-12 lg:mb-16">
          <div className="bg-gray-50 p-4 sm:p-6 lg:p-8 rounded-lg">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 text-center">
              Important Information
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              <div>
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">
                  Cancellation Guidelines
                </h4>
                <ul className="space-y-2 sm:space-y-2 text-gray-700">
                  <li className="flex items-start space-x-2 sm:space-x-2">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-sm sm:text-base">
                      Orders can be cancelled within 24 hours of placement
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-2">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-sm sm:text-base">
                      Custom orders cannot be cancelled once production starts
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-2">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-sm sm:text-base">
                      Refunds processed within 5-7 business days
                    </span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">
                  Return Guidelines
                </h4>
                <ul className="space-y-2 sm:space-y-2 text-gray-700">
                  <li className="flex items-start space-x-2 sm:space-x-2">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-sm sm:text-base">
                      Returns accepted within 30 days of delivery
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-2">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-sm sm:text-base">
                      Items must be in original condition with tags
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 sm:space-x-2">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-sm sm:text-base">
                      Return shipping charges borne by customer
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="mb-8 sm:mb-12 lg:mb-16">
          <div className="text-center">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
              Need Help?
            </h3>
            <p className="text-sm sm:text-base text-gray-700 mb-4 sm:mb-6">
              For any questions regarding order cancellation or returns, please
              contact our customer support team.
            </p>
            <div className="bg-gray-50 p-4 sm:p-6 rounded-lg max-w-sm sm:max-w-md mx-auto">
              <p className="text-sm sm:text-base text-gray-700 mb-2">
                <strong>Customer Support</strong>
              </p>
              <p className="text-sm sm:text-base text-gray-700 mb-2">
                Email: support@myacecourier.com
              </p>
              <p className="text-sm sm:text-base text-gray-700 mb-2">
                Phone: +91-XXXXXXXXXX
              </p>
              <p className="text-sm sm:text-base text-gray-700">
                Available: 9 AM - 6 PM (Mon-Sat)
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Footer Component */}
      <Footer />

      {/* Scroll Arrow */}
      <ScrollArrow />
    </div>
  );
}
