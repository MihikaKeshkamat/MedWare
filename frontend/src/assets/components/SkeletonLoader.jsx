import React from "react";

const SkeletonLoader = () => {
  const skeletonItems = Array(5).fill(null); // render 5 skeleton cards

  return (
    <article className="flex flex-wrap gap-10 w-screen justify-center py-5">
      {skeletonItems.map((_, index) => (
        <div
          key={index}
          role="status"
          className="space-y-4 animate-pulse flex flex-col items-center bg-white shadow-lg rounded-xl p-6 w-72 h-96"
        >
          {/* Avatar placeholder */}
          <div className="flex items-center justify-center w-24 h-24 bg-gray-200 rounded-full">
            <svg
              className="w-12 h-12 text-gray-300"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              fill="currentColor"
              viewBox="0 0 640 512"
            >
              <path d="M480 80C480 35.82 515.8 0 560 0C604.2 0 640 35.82 640 80V432C640 476.2 604.2 512 560 512H80C35.82 512 0 476.2 0 432V80C0 35.82 35.82 0 80 0H480zM560 48H80C62.33 48 48 62.33 48 80V432C48 449.7 62.33 464 80 464H560C577.7 464 592 449.7 592 432V80C592 62.33 577.7 48 560 48z" />
            </svg>
          </div>

          {/* Text placeholders */}
          <div className="w-3/4 h-6 bg-gray-200 rounded-full mb-3"></div>
          <div className="flex w-full justify-between mb-2.5">
            <div className="h-10 bg-gray-200 rounded-full w-1/2 mr-1"></div>
            <div className="h-10 bg-gray-200 rounded-full w-1/2"></div>
          </div>

          {/* Paragraph placeholder lines */}
          <div className="h-2.5 w-full bg-gray-200 rounded-full mb-2"></div>
          <div className="h-2.5 w-full bg-gray-200 rounded-full mb-2"></div>
          <div className="h-2.5 w-full bg-gray-200 rounded-full mb-2"></div>
          <div className="h-2.5 bg-gray-200 rounded-full max-w-[250px]"></div>

          <span className="sr-only">Loading...</span>
        </div>
      ))}
    </article>
  );
};

export default SkeletonLoader;
