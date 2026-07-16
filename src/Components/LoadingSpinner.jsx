import React from "react";

const LoadingSpinner = ({ message = "Loading..." }) => {
  return (
    <div className="min-h-[55vh] flex flex-col items-center justify-center gap-4 px-4">
      <div className="relative flex items-center justify-center">
        <div className="h-14 w-14 rounded-full border-4 border-teal-200 dark:border-teal-900/60" />
        <div className="absolute h-14 w-14 rounded-full border-4 border-transparent border-t-teal-600 dark:border-t-teal-400 animate-spin" />
      </div>
      <p className="text-sm font-medium text-slate-600 dark:text-slate-300 animate-pulse">
        {message}
      </p>
    </div>
  );
};

export default LoadingSpinner;
