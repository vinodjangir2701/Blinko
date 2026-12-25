
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SquarePen } from "lucide-react";

import StatusBtn from "@/app/components/admin/StatusBtn";
import DeleteBtn from "@/app/components/admin/DeleteBtn";

export default function BrandTable({ brands = [], meta, }) {
  const [selectedIds, setSelectedIds] = useState([]);



  // Check whether all current-page rows are selected
  const isAllSelected =
    brands.length > 0 &&
    brands.every((brand) => selectedIds.includes(brand._id));

  // Select / deselect all rows on the current page
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedIds(brands.map((brand) => brand._id));
    } else {
      setSelectedIds([]);
    }
  };

  // Select / deselect a single row
  const handleSelectRow = (id, checked) => {
    setSelectedIds((prev) =>
      checked
        ? [...new Set([...prev, id])]
        : prev.filter((item) => item !== id)
    );
  };




  const limit = 20;
  const totalProduct = meta?.total ?? 0;
  const totalPage = Math.ceil(totalProduct / limit);       //   7 

  const pagesNumber = [...Array(totalPage).keys().map((i) => i + 1)];      // [1,2,3,4,5,6,7]
  const [currentPage, setCurrentPage] = useState(1);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPage) return;
    setCurrentPage(page);
  };


  return (
    <>

      <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto">
        {/* <div className="p-4 border-b flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Selected: {selectedIds.length}
        </p>

        <button
          type="button"
          onClick={() => console.log("Selected Brand IDs:", selectedIds)}
          disabled={selectedIds.length === 0}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm disabled:opacity-50"
        >
          Get Selected IDs
        </button>
      </div> */}

        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-5 py-6">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  className="h-4 w-4"
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  aria-label="Select all brands on current page"
                />
              </th>
              <th className="px-5 py-4 font-medium">Image</th>
              <th className="px-5 py-4 font-medium">Brand</th>
              <th className="px-5 py-4 font-medium">Slug</th>
              <th className="px-5 py-4 font-medium">Category</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>
            {brands.map((brand) => (
              <tr
                key={brand._id}
                className="border-t border-gray-100 hover:bg-gray-50"
              >
                <td className="px-5 py-4">
                  <input
                    type="checkbox"
                    className="h-4 w-4"
                    checked={selectedIds.includes(brand._id)}
                    onChange={(e) =>
                      handleSelectRow(brand._id, e.target.checked)
                    }
                    aria-label={`Select ${brand.name}`}
                  />
                </td>

                <td className="px-5 py-4">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                    <Image
                      src={`${meta.BrandImgBaseUrl}${brand.image}`}
                      alt={brand.name || "Brand"}
                      width={100}
                      height={100}
                      unoptimized
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                </td>

                <td className="px-5 py-4 font-medium text-gray-800">
                  {brand.name}
                </td>

                <td className="px-5 py-4 text-gray-500">
                  {brand.slug}
                </td>

                <td className="px-5 py-4">
                  {brand.categoryIds?.map((item) => item.name).join(", ")}
                </td>

                <td className="px-4 py-2">
                  <div className="flex flex-wrap gap-2">
                    <StatusBtn
                      value={brand.status}
                      id={brand._id}
                      field="status"
                      statustype="brand"
                    />
                    <StatusBtn
                      value={brand.is_home}
                      id={brand._id}
                      field="is_home"
                      statustype="brand"
                    />
                    <StatusBtn
                      value={brand.is_top}
                      id={brand._id}
                      field="is_top"
                      statustype="brand"
                    />
                    <StatusBtn
                      value={brand.is_popular}
                      id={brand._id}
                      field="is_popular"
                      statustype="brand"
                    />
                  </div>
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/admin/brand/edit/${brand.slug}`}
                      className="text-gray-500 hover:text-green-600"
                    >
                      <SquarePen size={22} />
                    </Link>

                    <DeleteBtn
                      id={brand._id}
                      name={brand.name}
                      deletetype="brand"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex w-full flex-col gap-3 px-2 py-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Left: info */}
        <div className="text-sm text-gray-500">
          Showing <span className="font-medium text-gray-800">
            {totalProduct === 0 ? 0 : (currentPage - 1) * limit + 1}
            -
            {Math.min(currentPage * limit, totalProduct)}</span> of{' '}
          <span className="font-medium text-gray-800">{meta.total}</span> products
        </div>

        {/* Right: pages */}
        <div className="flex max-w-full items-center gap-1.5 overflow-x-auto py-1">
          {/* Previous */}
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
            className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg disabled:text-gray-400 disabled:cursor-not-allowed"
          >
            Prev
          </button>

          {pagesNumber.map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => handlePageChange(page)}
              className={`w-9 h-9 flex items-center justify-center text-sm border border-gray-200 rounded-lg cursor-pointer select-none hover:bg-gray-100 transition-colors 
                ${currentPage === page
                  ? "bg-[color:var(--prime-color)] text-white font-bold"
                  : "text-gray-600"
                }`}
            >
              {page}
            </button>
          ))}

          {/* Next */}
          <button
            type="button"
            disabled={currentPage === totalPage || totalPage === 0}
            onClick={() => handlePageChange(currentPage + 1)}
            className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg disabled:text-gray-400 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}
