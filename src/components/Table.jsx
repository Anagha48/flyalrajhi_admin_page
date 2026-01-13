import { useState } from "react";

function Table({ title, columns, data, rowsPerPage = 3, showSearch = false, searchPlaceholder }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  // Filter data based on search term (searches all string values in rows)
  const filteredData = data.filter((row) =>
    Object.values(row).some((value) =>
      typeof value === "string" && value.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + rowsPerPage);

  return (
    <div className="bg-white rounded-xl shadow-md p-5 dark:bg-slate-900 dark:text-gray-300">
      {title && (
        <h2 className="text-md font-bold text-[var(--brand-green)] mb-4">
          {title}
        </h2>
      )}

      {showSearch && (
        <input
          type="search"
          className="w-full  border border-gray-300 rounded-md p-2 mb-4 text-gray-800 bg-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400"
          placeholder={searchPlaceholder}
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1); // Reset to page 1 on search
          }}
        />
      )}

      {/* Table */}
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 bg-white dark:bg-slate-950 dark:border-slate-700">
            {columns.map((col) => (
              <th key={col} className="text-left p-3">
                {col}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {currentData.map((row, i) => (
            <tr key={i} className="border-b border-gray-200 dark:border-slate-700 dark:hover:bg-slate-800
    transition-colors" >
              {Object.values(row).map((cell, j) => (
                <td key={j} className="p-4 text-sm">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
          {currentData.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="p-4 text-center text-gray-500">
                No results found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-2 mt-6">
        <button
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
          className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50"
        >
          Prev
        </button>

        {[...Array(totalPages)].map((_, index) => {
          const page = index + 1;
          return (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-1 border border-gray-300 rounded text-sm ${
                currentPage === page
                  ? "bg-green-500 text-white border-green-500"
                  : "hover:bg-gray-100 dark:text-white hover:dark:text-gray-900" 
              }`}
            >
              {page}
            </button>
          );
        })}

        <button onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="px-3 py-1 border border-gray-300 rounded text-sm disabled:opacity-50">
          Next
        </button>
      </div>
    </div>
  );
}

export default Table;