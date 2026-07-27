import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarCheck, Star } from "lucide-react";
import { useAuthUser } from "../hooks/useAuthUser";
import { tutorService } from "../services/tutorService";
import LoadingSpinner from "../Components/LoadingSpinner";
import { notifyError, notifySuccess } from "../utils/notify";

const MyBookedTutors = () => {
  const { user } = useAuthUser();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewingId, setReviewingId] = useState(null);

  useEffect(() => {
    if (!user?.email) return;
    let active = true;

    const loadBookings = async () => {
      try {
        const data = await tutorService.getBookedTutors(user.email);
        if (active) setBookings(Array.isArray(data) ? data : []);
      } catch (err) {
        notifyError(err?.response?.data?.error || "Failed to fetch booked tutors");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadBookings();

    return () => {
      active = false;
    };
  }, [user?.email]);

  const handleReview = async (tutorId) => {
    setReviewingId(tutorId);
    try {
      await tutorService.incrementReview(tutorId);
      notifySuccess("Thank you! Your review has been recorded.");
    } catch (err) {
      notifyError(err?.response?.data?.error || "Failed to submit review");
    } finally {
      setReviewingId(null);
    }
  };

  if (loading) return <LoadingSpinner message="Loading your booked tutors..." />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400">
          Your Learning Schedule
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
          My Booked Tutors
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Manage your booked sessions and leave a review for your tutors.
        </p>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-4">
          <CalendarCheck className="h-10 w-10 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            No tutors booked yet
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Explore our language tutors and book your first 1-on-1 lesson.
          </p>
          <Link
            to="/find-tutors"
            className="inline-flex px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold"
          >
            Find Tutors
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookings.map((item) => (
            <div
              key={item._id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col"
            >
              <div className="h-48 bg-slate-100 dark:bg-slate-800 relative">
                <img
                  src={item.image}
                  alt={item.name || item.language}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/75 text-white text-xs font-semibold">
                  {item.language}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {item.name || "Language Tutor"}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Tutor Email: {item.tutorEmail}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-base font-extrabold text-teal-600 dark:text-teal-400">
                    ${item.price}
                    <span className="text-xs font-normal text-slate-500"> / lesson</span>
                  </span>

                  <button
                    type="button"
                    disabled={reviewingId === item.tutorId}
                    onClick={() => handleReview(item.tutorId)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
                  >
                    <Star className="h-3.5 w-3.5 fill-white" />
                    {reviewingId === item.tutorId ? "Submitting..." : "Review"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookedTutors;
