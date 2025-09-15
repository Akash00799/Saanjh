import React, { memo, useMemo } from "react";
import Image from "next/image";
import {
  HeartIcon,
  UserIcon,
  CreditCardIcon,
  BanknotesIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/outline";

// Static data for better performance
const FOOTER_DATA = {
  logo: {
    bars: [
      { color: "bg-orange-500" },
      { color: "bg-pink-500" },
      { color: "bg-blue-400" },
      { color: "bg-green-500" },
    ],
    text: "SiteLogo",
  },
  sections: {
    shop: {
      title: "SHOP",
      links: ["SAREES", "SUIT", "BLOUSE", "DRESSES", "DRAPES"],
    },
    about: {
      title: "ABOUT",
      links: [
        { text: "SHIPPING POLICY", href: "/return-shipping-policy" },
        {
          text: "CANCELLATION POLICY",
          href: "/order-cancellation-return-policy",
        },
        { text: "PRIVACY POLICY", href: "/privacy-policy" },
        { text: "TERMS & CONDITIONS", href: "/terms-conditions" },
      ],
    },
    quickLinks: {
      title: "QUICK LINKS",
      links: ["MY ACCOUNT", "LOOKBOOK", "CURRENT OFFERS", "STORES", "GIFTS"],
    },
    company: {
      title: "COMPANY",
      links: ["ABOUT US", "CAREERS", "FAQs", "TEAMS", "CONTACT US"],
    },
  },
  contact: {
    title: "CONTACT US",
    fields: [
      { placeholder: "First Name" },
      { placeholder: "Company" },
      { placeholder: "Phone" },
      { placeholder: "Email" },
    ],
    button: "Call Me",
    payments: [
      { icon: CreditCardIcon, bg: "bg-blue-600", label: "PayPal" },
      { icon: BanknotesIcon, bg: "bg-blue-500", label: "Paytm" },
      { icon: CurrencyDollarIcon, bg: "bg-orange-500", label: "UPI" },
    ],
  },
  social: {
    title: "FOLLOW",
    icons: [
      { icon: UserIcon, bg: "bg-blue-600", label: "Facebook" },
      {
        icon: HeartIcon,
        bg: "bg-gradient-to-r from-purple-500 to-pink-500",
        label: "Instagram",
      },
    ],
  },
};

// Error boundary for footer
const FooterErrorBoundary = ({ children }) => {
  try {
    return children;
  } catch (error) {
    console.error("Footer Error:", error);
    return (
      <footer className="mt-16 bg-gray-800 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>Footer temporarily unavailable</p>
        </div>
      </footer>
    );
  }
};

// Optimized Footer component with memoization
const Footer = memo(() => {
  // Memoized current year
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  return (
    <FooterErrorBoundary>
      <footer
        className="w-full mt-auto"
        style={{
          background: "linear-gradient(135deg, #578393 0%, #598494 100%)",
        }}
        role="contentinfo"
        aria-label="Website footer"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="py-4 border-b border-white/20 flex items-center justify-center text-sm font-medium">
            <div className="flex items-center justify-center">
              <div className="relative w-12 h-12 mr-3 flex items-center justify-center">
                <Image
                  src="/saanjh logo.jpg"
                  alt="Saanjh Logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-white font-semibold text-xl">Saanjh</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 py-8 text-sm">
            <div>
              <h4 className="uppercase text-xs tracking-wide font-semibold mb-3 text-white">
                SHOP
              </h4>
              <ul className="space-y-2 text-white">
                <li>SAREES</li>
                <li>SUIT</li>
                <li>BLOUSE</li>
                <li>DRESSES</li>
                <li>DRAPES</li>
              </ul>
            </div>
            <div>
              <h4 className="uppercase text-xs tracking-wide font-semibold mb-3 text-white">
                {FOOTER_DATA.sections.about.title}
              </h4>
              <ul className="space-y-2 text-white">
                {FOOTER_DATA.sections.about.links.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="hover:underline">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="uppercase text-xs tracking-wide font-semibold mb-3 text-white">
                QUICK LINKS
              </h4>
              <ul className="space-y-2 text-white">
                <li>MY ACCOUNT</li>
                <li>LOOKBOOK</li>
                <li>CURRENT OFFERS</li>
                <li>STORES</li>
                <li>GIFTS</li>
              </ul>
            </div>
            <div>
              <h4 className="uppercase text-xs tracking-wide font-semibold mb-3 text-white">
                COMPANY
              </h4>
              <ul className="space-y-2 text-white">
                <li>ABOUT US</li>
                <li>CAREERS</li>
                <li>FAQs</li>
                <li>TEAMS</li>
                <li>CONTACT US</li>
              </ul>
            </div>
            {/* CONTACT US Section */}
            <div>
              <h4 className="uppercase text-xs tracking-wide font-semibold mb-3 text-white">
                {FOOTER_DATA.contact.title}
              </h4>
              <div className="space-y-2">
                {FOOTER_DATA.contact.fields.map((field, index) => (
                  <input
                    key={index}
                    placeholder={field.placeholder}
                    className="w-full h-8 px-3 rounded border bg-white text-gray-700 placeholder-gray-500"
                    aria-label={field.placeholder}
                    type={
                      field.placeholder === "Email"
                        ? "email"
                        : field.placeholder === "Phone"
                        ? "tel"
                        : "text"
                    }
                  />
                ))}
                <button
                  className="w-full h-8 rounded bg-white text-black font-medium hover:bg-gray-100 transition-colors"
                  aria-label="Submit contact form"
                  type="button"
                >
                  {FOOTER_DATA.contact.button}
                </button>
                <div className="flex items-center gap-3 mt-2">
                  {FOOTER_DATA.contact.payments.map((payment, index) => {
                    const IconComponent = payment.icon;
                    return (
                      <div
                        key={index}
                        className={`h-6 w-10 ${payment.bg} text-white rounded flex items-center justify-center`}
                        aria-label={payment.label}
                        role="img"
                      >
                        <IconComponent className="h-4 w-4" />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          <div className="py-6 border-t border-white/20 flex items-center justify-between text-sm flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <span className="uppercase text-xs tracking-wide text-white font-semibold">
                {FOOTER_DATA.social.title}
              </span>
              {FOOTER_DATA.social.icons.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <div
                    key={index}
                    className={`h-6 w-6 rounded-full ${social.bg} text-white flex items-center justify-center`}
                    aria-label={social.label}
                    role="img"
                  >
                    <IconComponent className="h-4 w-4" />
                  </div>
                );
              })}
            </div>
            <div className="text-xs text-white/70">© {currentYear} E-Store</div>
          </div>
        </div>
      </footer>
    </FooterErrorBoundary>
  );
});

// Add display name for better debugging
Footer.displayName = "Footer";

export default Footer;
