import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PlusCircle } from "lucide-react";
import { useAuthUser } from "../hooks/useAuthUser";
import { tutorService } from "../services/tutorService";
import { LANGUAGE_CATEGORIES } from "../data/languages";
import { notifyError, notifySuccess } from "../utils/notify";

const AddTutorials = () => {
  const { user } = useAuthUser();
  const navigate = useNavigate();

  const userName = user?.displayName || user?.email?.split("@")[0] || "";
  const userEmail = user?.email || "";

  const [formData, setFormData] = useState({
    image: "",
    language: "English",
    price: "",
    description: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.image.trim() || !formData.language.trim() || !formData.price || !formData.description.trim()) {
      notifyError("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);
    try {
      await tutorService.addTutorial({
        name: userName,
        email: userEmail,
        image: formData.image.trim(),
        language: formData.language.trim(),
        price: Number(formData.price),
        description: formData.description.trim(),
        review: 0,
      });
      notifySuccess("Tutorial added successfully!");
      navigate("/my-tutorials");
    } catch (err) {
      notifyError(err?.response?.data?.error || "Failed to add tutorial");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg p-6 sm:p-10 space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400">
            Share Your Expertise
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Add a New Tutorial
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Create your tutor profile so learners can discover and book your lessons.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                User Name
              </label>
              <input
                type="text"
                value={userName}
                readOnly
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-sm font-medium opacity-80 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={userEmail}
                readOnly
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-sm font-medium opacity-80 cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Tutorial Image URL
            </label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://images.unsplash.com/..."
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Language
              </label>
              <select
                name="language"
                value={formData.language}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                {LANGUAGE_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.id}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Price (USD)
              </label>
              <input
                type="number"
                name="price"
                min="1"
                step="1"
                value={formData.price}
                onChange={handleChange}
                placeholder="25"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Review (Default)
              </label>
              <input
                type="number"
                value={0}
                readOnly
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-sm font-medium opacity-80 cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Description
            </label>
            <textarea
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your teaching style, experience, and what students will learn..."
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-bold text-sm shadow-md shadow-teal-600/20 cursor-pointer"
          >
            <PlusCircle className="h-4 w-4" />
            {submitting ? "Submitting..." : "Submit Tutorial"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTutorials;
