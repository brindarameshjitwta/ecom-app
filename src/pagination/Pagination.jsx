// Pagination.js
import React from "react";

const Pagination = ({ currentPage, totalPages, setCurrentPage }) => {
  const prevDisabled = totalPages === 0 || currentPage === 1;
  const nextDisabled = totalPages === 0 || currentPage === totalPages;
  const displayPage = totalPages === 0 ? 0 : currentPage;

  return (
    <div className="pagination">
      <button
        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
        disabled={prevDisabled}
        className="page-btn"
      >
        ◀ Previous
      </button>

      <span className="page-info">
        Page {displayPage} of {totalPages}
      </span>

      <button
        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
        disabled={nextDisabled}
        className="page-btn"
      >
        Next ▶
      </button>
    </div>
  );
};

export default Pagination;
