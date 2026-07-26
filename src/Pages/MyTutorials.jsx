import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2, X, BookOpen, Plus } from "lucide-react";
import { useAuthUser } from "../hooks/useAuthUser";
import { tutorService } from "../services/tutorService";
import { LANGUAGE_CATEGORIES } from "../data/languages";
import LoadingSpinner from "../Components/LoadingSpinner";
import { confirmAction, notifyError, notifySuccess } from "../utils/notify";

const MyTutorials = () => {
  const { user } = useAuthUser();
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingTutor, setEditingTutor] = useState(null);
  const [editForm, setEditForm] = useState({
    image: "",
    language: "English",
    price: "",
    description: "",
  });
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (!user?.email) return;
    let active = true;

    const loadMyTutorials = async () => {
      try {
        const data = await tutorService.getMyTutorials(user.email);
        if (active) setTutorials(Array.isArray(data) ? data : []);
      } catch (err) {
        notifyError(err?.response?.data?.error || "Failed to load your tutorials");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadMyTutorials();

    return () => {
      active = false;
    };
  }, [user?.email]);

  const handleDelete = async (id) => {
    const confirmed = await confirmAction({
      title: "Delete this tutorial?",
      text: "This tutorial will be permanently removed from the platform.",
      confirmButtonText: "Yes, delete it",
    });
    if (!confirmed) return;

    try {
      await tutorService.deleteTutorial(id);
      setTutorials((prev) => prev.filter((item) => item._id !== id));
      notifySuccess("Tutorial deleted successfully");
    } catch (err) {
      notifyError(err?.response?.data?.error || "Failed to delete tutorial");
    }
  };

  const openUpdateModal = (item) => {
    setEditingTutor(item);
    setEditForm({
      image: item.image || "",
      language: item.language || "English",
      price: item.price ?? "",
      description: item.description || "",
    });
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!editingTutor) return;
    setUpdating(true);
    try {
      await tutorService.updateTutorial(editingTutor._id, {
        image: editForm.image.trim(),
        language: editForm.language.trim(),
        price: Number(editForm.price),
        description: editForm.description.trim(),
      });
      setTutorials((prev) =>
        prev.map((item) =>
          item._id === editingTutor._id
            ? {
                ...item,
                image: editForm.image.trim(),
                language: editForm.language.trim(),
                price: Number(editForm.price),
                description: editForm.description.trim(),
              }
            : item
        )
      );
      setEditingTutor(null);
      notifySuccess("Tutorial updated successfully");
    } catch (err) {
      notifyError(err?.response?.data?.error || "Failed to update tutorial");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading your tutorials..." />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400">
            Tutor Dashboard
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            My Tutorials
          </h1>
        </div>
        <Link
          to="/add-tutorials"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Add Tutorial
        </Link>
      </div>

      {tutorials.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-4">
          <BookOpen className="h-10 w-10 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            You haven&apos;t added any tutorials yet
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Publish your first language tutorial to start teaching students.
          </p>
          <Link
            to="/add-tutorials"
            className="inline-flex px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold"
          >
            Add Your First Tutorial
          </Link>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-xs uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4 font-bold">Image</th>
                <th className="py-3.5 px-4 font-bold">Language</th>
                <th className="py-3.5 px-4 font-bold">Price</th>
                <th className="py-3.5 px-4 font-bold">Description</th>
                <th className="py-3.5 px-4 font-bold">Review</th>
                <th className="py-3.5 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {tutorials.map((item) => (
                <tr key={item._id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                  <td className="py-3.5 px-4">
                    <img
                      src={item.image}
                      alt={item.language}
                      className="h-12 w-16 rounded-lg object-cover bg-slate-100"
                    />
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                    {item.language}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-teal-600 dark:text-teal-400">
                    ${item.price}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 max-w-xs truncate">
                    {item.description}
                  </td>
                  <td className="py-3.5 px-4 font-semibold">{item.review ?? 0}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openUpdateModal(item)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 text-xs font-semibold cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Update
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item._id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-300 text-xs font-semibold cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Update Tutorial Modal */}
      {editingTutor && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-lg w-full p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Update Tutorial
              </h2>
              <button
                type="button"
                onClick={() => setEditingTutor(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Close update modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">
                    Name (Not Editable)
                  </label>
                  <input
                    type="text"
                    value={editingTutor.name || ""}
                    readOnly
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-sm opacity-75 cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">
                    Email (Not Editable)
                  </label>
                  <input
                    type="email"
                    value={editingTutor.email || ""}
                    readOnly
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-sm opacity-75 cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">
                  Image URL
                </label>
                <input
                  type="url"
                  value={editForm.image}
                  onChange={(e) => setEditForm((p) => ({ ...p, image: e.target.value }))}
                  required
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">
                    Language
                  </label>
                  <select
                    value={editForm.language}
                    onChange={(e) => setEditForm((p) => ({ ...p, language: e.target.value }))}
                    required
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm"
                  >
                    {LANGUAGE_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.id}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">
                    Price (USD)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={editForm.price}
                    onChange={(e) => setEditForm((p) => ({ ...p, price: e.target.value }))}
                    required
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">
                    Review (Not Editable)
                  </label>
                  <input
                    type="number"
                    value={editingTutor.review ?? 0}
                    readOnly
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-sm opacity-75 cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editForm.description}
                  onChange={(e) => setEditForm((p) => ({ ...p, description: e.target.value }))}
                  required
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingTutor(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updating}
                  className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white text-sm font-bold cursor-pointer"
                >
                  {updating ? "Updating..." : "Update"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyTutorials;
