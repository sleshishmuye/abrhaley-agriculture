"use client";

import React, { useEffect, useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  // Hydration mismatch እንዳይፈጠር
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="py-12 bg-[#faf9f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title */}
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900">Contact Us</h1>
          <p className="text-gray-600 mt-2 max-w-2xl">
            Have questions or want to partner with Abrhaley Yideg Agricultural Development? 
            Reach out to our main office or send us a message directly.
          </p>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* LEFT COLUMN: Head Office, Action Cards & Google Map */}
          <div className="space-y-6">
            
            {/* Head Office Header Card */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-emerald-700 tracking-wider uppercase">
                  Head Office
                </span>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">
                  Addis Ababa, Ethiopia
                </h3>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-full border border-gray-200 shadow-inner">
                <MapPin className="w-5 h-5 text-emerald-600" />
                <span className="font-medium">Gorgorios Area</span>
              </div>
            </div>

            {/* Email & Phone Interactive Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Clickable Email Card */}
              <a
                href="mailto:abrhaleyydeg@gmail.com"
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all group"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center mb-4 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-gray-900">Email</h4>
                <p className="text-xs text-gray-500 mt-1 mb-3">
                  Send us an email directly.
                </p>
                <span className="text-sm font-medium text-emerald-700 underline group-hover:text-emerald-800 break-all">
                  abrhaleyydeg@gmail.com
                </span>
              </a>

              {/* Clickable Phone Card */}
              <a
                href="tel:+251911233225"
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all group"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center mb-4 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <h4 className="font-semibold text-gray-900">Phone</h4>
                <p className="text-xs text-gray-500 mt-1 mb-3">
                  Mon - Sat (8:00 AM - 5:00 PM)
                </p>
                <span className="text-sm font-medium text-emerald-700 group-hover:text-emerald-800">
                  +251 911 233 225 &rarr;
                </span>
              </a>
            </div>

            {/* Google Map Embedded inside Left Column */}
            <div className="bg-white p-2 rounded-2xl border border-gray-100 shadow-sm overflow-hidden h-[300px]">
              {isMounted && (
                <iframe
                  title="Office location map"
                  src="https://maps.google.com/maps?q=8.983066145939777,38.764880780524564&z=15&output=embed"
                  className="h-full w-full rounded-xl border-0"
                  loading="lazy"
                  allowFullScreen
                ></iframe>
              )}
            </div>

          </div>

          {/* RIGHT COLUMN: Clean Inquiry Form Card */}
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-1">Send an Inquiry</h3>
            <p className="text-sm text-gray-500 mb-6">
              Fill out the form below and our team will get back to you shortly.
            </p>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="Name"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Company / Organization
                </label>
                <input
                  type="text"
                  placeholder="Company / Organization"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  rows={6}
                  placeholder="Message"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white transition-all resize-none"
                ></textarea>
              </div>

              <div className="flex items-center justify-between pt-2 gap-4">
                <p className="text-xs text-gray-400 max-w-[280px]">
                  *We respect your privacy and will only use this information to respond.
                </p>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-medium text-sm rounded-xl shadow transition-colors flex-shrink-0"
                >
                  Send Inquiry
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}