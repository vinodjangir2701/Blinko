import Link from "next/link";

export default function Pagination({ page, totalPage, basePath }) {
  const pages = Array.from({ length: totalPage }, (_, i) => i + 1);

  const box =
    "w-9 h-9 flex items-center justify-center text-sm rounded-lg select-none transition-colors";
  const nav =
    "px-3 h-9 flex items-center text-sm border border-gray-200 rounded-lg select-none";

  return (
    <div className="flex max-w-full items-center gap-1.5 overflow-x-auto py-1">
      {/* Prev */}
      {page > 1 ? (
        <Link href={`${basePath}?page=${page - 1}`}>
          <div className={`${nav} text-gray-700 hover:bg-gray-100`}>Prev</div>
        </Link>
      ) : (
        <div className={`${nav} text-gray-300 cursor-not-allowed`}>Prev</div>
      )}

      {/* Page numbers */}
      {pages.map((p) => (
        <Link key={p} href={`${basePath}?page=${p}`}>
          <div
            className={`${box} ${
              p === page
                ? "bg-[color:var(--prime-color)] text-white font-medium"
                : "border border-gray-200 text-gray-600 hover:bg-gray-100"
            }`}
          >
            {p}
          </div>
        </Link>
      ))}

      {/* Next */}
      {page < totalPage ? (
        <Link href={`${basePath}?page=${page + 1}`}>
          <div className={`${nav} text-gray-700 hover:bg-gray-100`}>Next</div>
        </Link>
      ) : (
        <div className={`${nav} text-gray-300 cursor-not-allowed`}>Next</div>
      )}
    </div>
  );
}