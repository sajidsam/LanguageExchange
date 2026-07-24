import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CalendarCheck, Globe2, Mail, Star } from "lucide-react";
import { tutorService } from "../services/tutorService";
import { useAuthUser } from "../hooks/useAuthUser";
import LoadingSpinner from "../Components/LoadingSpinner";
import { notifyError, notifySuccess } from "../utils/notify";

const TutorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthUser();

  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchTutor = async () => {
      try {
        const data = await tutorService.getTutorById(id);
        if (active) setTutor(data);
      } catch (err) {
        notifyError(err?.response?.data?.error || "Failed to load tutor details");
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchTutor();

    return () => {
      active = false;
    };
  }, [id]);

  const handleBookTutor = async () => {
    if (!tutor || !user?.email) return;
    setBooking(true);
    try {
      await tutorService.bookTutor({
        tutorId: tutor._id,
        name: tutor.name,
        image: tutor.image,
        language: tutor.language,
        price: tutor.price,
        tutorEmail: tutor.email,
        email: user.email,
      });
      notifySuccess("Tutor booked successfully!");
      navigate("/my-booked-tutors");
    } catch (err) {
      notifyError(err?.response?.data?.error || "Could not complete booking");
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading tutor profile..." />;

  if (!tutor) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Tutor not found</h2>
        <button
          type="button"
          onClick={() => navigate("/find-tutors")}
          className="px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold cursor-pointer"
        >
          Back to Find Tutors
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-teal-600 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-5">
        <div className="md:col-span-2 bg-slate-100 dark:bg-slate-800 min-h-[280px]">
          <img
            src={tutor.image}
            alt={tutor.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="md:col-span-3 p-6 sm:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 text-xs font-bold">
                <Globe2 className="h-3.5 w-3.5" />
                {tutor.language}
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-amber-500">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {tutor.review ?? 0} reviews
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {tutor.name}
            </h1>

            <p className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Mail className="h-3.5 w-3.5" />
              {tutor.email}
            </p>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
              {tutor.description}
            </p>
          </div>

          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                Lesson Fee
              </p>
              <p className="text-2xl font-extrabold text-teal-600 dark:text-teal-400">
                ${tutor.price}
                <span className="text-sm font-normal text-slate-500"> / session</span>
              </p>
            </div>

            <button
              type="button"
              disabled={booking}
              onClick={handleBookTutor}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-bold text-sm shadow-md shadow-teal-600/20 cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4" />
              {booking ? "Booking..." : "Book"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorDetails;
