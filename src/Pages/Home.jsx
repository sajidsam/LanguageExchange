import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Globe2,
  MessageSquareHeart,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import Carousel from "../Components/Carousel";
import { LANGUAGE_CATEGORIES } from "../data/languages";
import { tutorService } from "../services/tutorService";

const Home = () => {
  const [stats, setStats] = useState({
    tutorsCount: 9,
    reviewsCount: 257,
    languagesCount: 9,
    usersCount: 120,
  });
  const [featuredTutors, setFeaturedTutors] = useState([]);

  useEffect(() => {
    let active = true;
    tutorService
      .getStats()
      .then((data) => {
        if (active && data) setStats(data);
      })
      .catch(() => {});

    tutorService
      .getTutors({ sort: "reviews" })
      .then((data) => {
        if (active && Array.isArray(data)) {
          setFeaturedTutors(data.slice(0, 3));
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const statItems = [
    {
      label: "Experienced Tutors",
      value: stats.tutorsCount,
      icon: Users,
      color: "text-teal-600 dark:text-teal-400",
      bg: "bg-teal-50 dark:bg-teal-900/30",
    },
    {
      label: "5-Star Tutor Reviews",
      value: stats.reviewsCount,
      icon: Star,
      color: "text-amber-500 dark:text-amber-400",
      bg: "bg-amber-50 dark:bg-amber-900/30",
    },
    {
      label: "Languages Taught",
      value: stats.languagesCount,
      icon: Globe2,
      color: "text-indigo-600 dark:text-indigo-400",
      bg: "bg-indigo-50 dark:bg-indigo-900/30",
    },
    {
      label: "Active Learners",
      value: stats.usersCount,
      icon: MessageSquareHeart,
      color: "text-rose-600 dark:text-rose-400",
      bg: "bg-rose-50 dark:bg-rose-900/30",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-20">
      {/* 1. Banner / Carousel Section */}
      <Carousel />

      {/* 2. Stats Section (4 Columns) */}
      <section aria-label="Platform statistics">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {statItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4"
              >
                <div className={`h-12 w-12 rounded-xl ${item.bg} flex items-center justify-center shrink-0`}>
                  <Icon className={`h-6 w-6 ${item.color}`} />
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    {item.value.toLocaleString()}+
                  </p>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. Language Category Section (9 Cards) */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400">
              Explore Languages
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Choose a Language Category
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Click any language card to browse specialized tutors ready to guide your journey.
            </p>
          </div>
          <Link
            to="/find-tutors"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 dark:text-teal-400 hover:underline"
          >
            View all tutors
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {LANGUAGE_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              whileHover={{ y: -3 }}
            >
              <Link
                to={`/find-tutors/${cat.id}`}
                className="group flex items-center justify-between p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-500 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`h-12 w-12 rounded-xl bg-gradient-to-br ${cat.accent} text-white font-extrabold text-sm flex items-center justify-center shadow-sm`}
                  >
                    {cat.badge}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {cat.subtitle}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-teal-600 dark:group-hover:text-teal-400 group-hover:translate-x-1 transition-all" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Extra Section 1: How Language Exchange Works */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-sm">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            Simple 3-Step Process
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-3">
            How Language Exchange Works
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Start speaking naturally in days with personalized 1-on-1 sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              title: "Find Your Ideal Tutor",
              desc: "Filter by language, compare hourly rates, and read verified student reviews.",
              icon: BookOpen,
            },
            {
              step: "02",
              title: "Book a Session Securely",
              desc: "Reserve your 1-on-1 lesson in one click and manage all your bookings in one place.",
              icon: CalendarCheck,
            },
            {
              step: "03",
              title: "Learn & Leave a Review",
              desc: "Practice real-world conversations and support great tutors with your feedback.",
              icon: CheckCircle2,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-xl bg-teal-600 text-white flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-3xl font-black text-slate-200 dark:text-slate-700">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Extra Section 2: Top-Rated Tutors & Community CTA */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Top Rated Mentors
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Featured Language Tutors
            </h2>
          </div>
          <Link
            to="/find-tutors"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-600 dark:text-teal-400 hover:underline"
          >
            Explore all mentors
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {featuredTutors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredTutors.map((tutor) => (
              <div
                key={tutor._id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col"
              >
                <div className="h-52 overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                  <img
                    src={tutor.image}
                    alt={tutor.name}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/75 text-white text-xs font-semibold backdrop-blur-xs">
                    {tutor.language}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {tutor.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-500">
                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                        {tutor.review ?? 0} reviews
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-2">
                      {tutor.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-base font-extrabold text-teal-600 dark:text-teal-400">
                      ${tutor.price}
                      <span className="text-xs font-normal text-slate-500"> / lesson</span>
                    </span>
                    <Link
                      to={`/tutor/${tutor._id}`}
                      className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-gradient-to-r from-teal-600 to-indigo-600 p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-2xl font-extrabold">Ready to start your language journey?</h3>
              <p className="text-sm text-teal-50">
                Browse native tutors across 9+ languages or publish your own tutorial to teach learners globally.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/find-tutors"
                className="px-5 py-3 rounded-xl bg-white text-teal-700 font-bold text-sm hover:bg-teal-50"
              >
                Find Tutors
              </Link>
              <Link
                to="/add-tutorials"
                className="px-5 py-3 rounded-xl bg-teal-800/60 border border-white/25 text-white font-bold text-sm hover:bg-teal-800"
              >
                Add Tutorial
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
