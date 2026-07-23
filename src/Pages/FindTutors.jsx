import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Star, SlidersHorizontal, BookOpen } from "lucide-react";
import { tutorService } from "../services/tutorService";
import { LANGUAGE_CATEGORIES } from "../data/languages";
import LoadingSpinner from "../Components/LoadingSpinner";

const FindTutors = () => {
  const { category } = useParams();
  const navigate = useNavigate();

  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    let active = true;

    const timer = setTimeout(() => {
      if (active) setLoading(true);
      tutorService
        .getTutors({
          category: category || "all",
          search: searchTerm,
          sort: sortBy,
        })
        .then((data) => {
          if (active) setTutors(Array.isArray(data) ? data : []);
        })
        .catch(() => {
          if (active) setTutors([]);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 250);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [category, searchTerm, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400">
            Online Tutor Directory
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            {category ? `${category} Tutors` : "Find Your Perfect Language Tutor"}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Search by language, compare prices and reviews, and book your 1-on-1 session.
          </p>
        </div>
        {category && (
          <button
            type="button"
            onClick={() => navigate("/find-tutors")}
            className="self-start md:self-auto px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            Show All Languages
          </button>
        )}
      </div>

      {/* Search & Sort Controls */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by language (e.g. English, Spanish, Japanese)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <SlidersHorizontal className="h-4 w-4 text-slate-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort tutors"
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="">Sort: Latest</option>
            <option value="reviews">Most Reviewed</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <Link
          to="/find-tutors"
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border ${
            !category
              ? "bg-teal-600 text-white border-teal-600"
              : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-teal-400"
          }`}
        >
          All
        </Link>
        {LANGUAGE_CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={`/find-tutors/${cat.id}`}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border ${
              category?.toLowerCase() === cat.id.toLowerCase()
                ? "bg-teal-600 text-white border-teal-600"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-teal-400"
            }`}
          >
            {cat.id}
          </Link>
        ))}
      </div>

      {/* Tutors Grid */}
      {loading ? (
        <LoadingSpinner message="Finding tutors..." />
      ) : tutors.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-3">
          <BookOpen className="h-10 w-10 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            No tutors matched your criteria
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Try searching another language or clearing your category filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tutors.map((tutor, idx) => (
            <motion.article
              key={tutor._id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.3) }}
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
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white truncate">
                      {tutor.name}
                    </h2>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-500 shrink-0">
                      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                      {tutor.review ?? 0}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-3">
                    {tutor.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-lg font-extrabold text-teal-600 dark:text-teal-400">
                      ${tutor.price}
                    </span>
                    <span className="text-xs text-slate-500"> / lesson</span>
                  </div>
                  <Link
                    to={`/tutor/${tutor._id}`}
                    className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-sm"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
};

export default FindTutors;
