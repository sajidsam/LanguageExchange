import React from "react";
import { Link } from "react-router-dom";
import { Languages, Mail, Globe, ShieldCheck } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-teal-500 to-indigo-600 flex items-center justify-center text-white">
              <Languages className="h-5 w-5" />
            </div>
            <span className="text-lg font-extrabold text-white">
              Language<span className="text-teal-400">Exchange</span>
            </span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            Learn any language in a friendly atmosphere. Connect 1-on-1 with vetted native tutors worldwide.
          </p>
        </div>

        {/* Platform */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Platform
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/" className="hover:text-teal-400 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/find-tutors" className="hover:text-teal-400 transition-colors">
                Find Tutors
              </Link>
            </li>
            <li>
              <Link to="/add-tutorials" className="hover:text-teal-400 transition-colors">
                Become a Tutor
              </Link>
            </li>
            <li>
              <Link to="/my-booked-tutors" className="hover:text-teal-400 transition-colors">
                My Booked Tutors
              </Link>
            </li>
          </ul>
        </div>

        {/* Popular Languages */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Top Languages
          </h3>
          <ul className="space-y-2.5 text-sm">
            {["English", "Spanish", "French", "German", "Japanese"].map((lang) => (
              <li key={lang}>
                <Link
                  to={`/find-tutors/${lang}`}
                  className="hover:text-teal-400 transition-colors"
                >
                  {lang} Tutors
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Trust */}
        <div className="space-y-3 text-sm">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            Support & Trust
          </h3>
          <p className="flex items-center gap-2 text-slate-400">
            <Mail className="h-4 w-4 text-teal-400 shrink-0" />
            support@languageexchange.edu
          </p>
          <p className="flex items-center gap-2 text-slate-400">
            <Globe className="h-4 w-4 text-teal-400 shrink-0" />
            9+ Global Languages Available
          </p>
          <p className="flex items-center gap-2 text-slate-400">
            <ShieldCheck className="h-4 w-4 text-teal-400 shrink-0" />
            Verified JWT-Secured Bookings
          </p>
        </div>
      </div>

      <div className="border-t border-slate-800 py-5 px-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Language Exchange. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
