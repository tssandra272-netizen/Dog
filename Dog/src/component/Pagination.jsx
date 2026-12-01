import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ page, totalPages, onPageChange }) {

  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-2 mt-10">

      {/* Previous Button */}
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="flex items-center gap-1 px-4 py-2 rounded-lg border border-gray-300 text-white disabled:text-gray-500 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-yellow-400 hover:text-black transition"
      >
        <ChevronLeft size={18} />
        Previous
      </button>

      {/* Page Numbers */}
      {Array.from({ length: totalPages }, (_, index) => (
        <button
          key={index}
          onClick={() => onPageChange(index + 1)}
          className={`w-10 h-10 rounded-lg font-semibold transition ${
            page === index + 1
              ? "bg-yellow-400 text-black"
              : "bg-white text-gray-700 hover:bg-yellow-200"
          }`}
        >
          {index + 1}
        </button>
      ))}

      {/* Next Button */}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="flex items-center gap-1 px-4 py-2 rounded-lg border border-gray-300 text-white disabled:text-gray-500 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-yellow-400 hover:text-black transition"
      >
        Next
        <ChevronRight size={18} />
      </button>

    </div>
  );
}