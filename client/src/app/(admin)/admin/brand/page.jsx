"use client";
import Link from "next/link";
import { CirclePlus, SquarePen, Trash } from "lucide-react";
import { getBrand, deleteSelectedBrand } from "@/api/apicall";
import UploadFile from "@/app/components/admin/Upload";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import StatusBtn from "@/app/components/admin/StatusBtn";
import DeleteBtn from "@/app/components/admin/DeleteBtn";
import { axiosClient, notify } from "@/utils/helper";
import ConfirmBox from "@/app/components/admin/ConfirmBox";
import ConfirmDelete from "@/app/components/admin/ConfirmDelete";


export default function Brand() {


  const [brands, setBrands] = useState([]);
  const [meta, setMeta] = useState({});
  const [currentPage, setCurrentPage] = useState(1);

  const limit = 20;
  const totalBrand = meta?.total ?? 0;
  const totalPage = Math.ceil(totalBrand / limit);
  const pagesNumber = totalPage ? [...Array(totalPage).keys()].map((i) => i + 1) : [];



  

  const fetchBrand = useCallback(async () => {
    try {
      const { brands, meta } = await getBrand({ page: currentPage, limit });
      setBrands(brands);
      setMeta(meta);
    } catch (err) {
      console.log(err);
    }
  }, [currentPage]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchBrand();
  }, [fetchBrand]);








  const [selectedIds, setSelectedIds] = useState([]);
  const isAllSelected = brands.length > 0 && brands.every((brand) => selectedIds.includes(brand._id));

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedIds(brands.map((brand) => brand._id));
    } else {
      setSelectedIds([]);
    }
  };
  const handleSelectRow = (id, checked) => {
    setSelectedIds((prev) => checked ? [...new Set([...prev, id])] : prev.filter((item) => item !== id));
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPage) return;
    setCurrentPage(page);
  };








  const handleDeleteSelected = () => {
    if (selectedIds.length === 0) {
      notify("Please select at least one brand", false);
      return;
    }
    axiosClient.delete("api/brand/delete-selected", { data: { selectedIds }, })
      .then((res) => {
        notify(res.data.message, res.data.success);
        setSelectedIds([]);

        return fetchBrand();
      })

      .catch((err) => {
        console.log(err);
        notify(err?.response?.data?.message || "Delete failed", false);
      });
  };




  return (
    <div className="min-w-0 p-2 sm:p-4 lg:p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">
            Brand
          </h1>
          <div className="text-sm text-gray-500 mt-1">
            <div className="text-sm text-gray-500">
              Showing <span className="font-medium text-gray-800">
                {totalBrand === 0 ? 0 : (currentPage - 1) * limit + 1}
                -
                {Math.min(currentPage * limit, totalBrand)}</span> of{' '}
              <span className="font-medium text-gray-800">{meta.total}</span> Brands
            </div>
          </div>
        </div>


        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={handleDeleteSelected}
            disabled={selectedIds.length === 0}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#cd3b3b] text-white text-sm   disabled:bg-gray-50 disabled:text-gray-400 "
          >
            <Trash size={18} /> {
              selectedIds.length ? `Selected ${selectedIds.length} ${selectedIds.length === 1 ? 'Brand' : 'Brands'}` : 'Delete'
            }
          </button>

          <UploadFile btntype="brand" />
          <Link href="/admin/brand/add" className="flex items-center gap-2 bg-[color:var(--prime-color)] text-white px-4 py-2 rounded-lg text-sm font-medium">
            <CirclePlus size={18} />
            Add Brand
          </Link>
        </div>

      </div>




      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-5 py-6">
                <input
                  type="checkbox"
                  checked={isAllSelected}                                   // {isAllSelected}
                  className="h-4 w-4"
                  onChange={(e) => handleSelectAll(e.target.checked)}            //(e) => handleSelectAll(e.target.checked
                  aria-label="Select all brands on current page"
                />
              </th>
              <th className="px-5 py-4 font-semibold text-gray-800">Image</th>
              <th className="px-5 py-4 font-semibold text-gray-800">Brand</th>
              <th className="px-5 py-4 font-semibold text-gray-800">Slug</th>
              <th className="px-5 py-4 font-semibold text-gray-800">Category</th>
              <th className="px-5 py-4 font-semibold text-gray-800">Status</th>
              <th className="px-5 py-4 font-semibold text-gray-800">Actions</th>
            </tr>
          </thead>

          <tbody>
            {brands?.map((brand) => (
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
                      value={brand?.status}
                      id={brand?._id}
                      field="status"
                      statustype="brand"
                      onChanged={fetchBrand}
                    />
                    <StatusBtn
                      value={brand?.is_home}
                      id={brand?._id}
                      field="is_home"
                      statustype="brand"
                      onChanged={fetchBrand}
                    />
                    <StatusBtn
                      value={brand?.is_top}
                      id={brand?._id}
                      field="is_top"
                      statustype="brand"
                      onChanged={fetchBrand}
                    />
                    <StatusBtn
                      value={brand?.is_popular}
                      id={brand?._id}
                      field="is_popular"
                      statustype="brand"
                      onChanged={fetchBrand}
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

                    <ConfirmDelete
                      id={brand._id}
                      name={brand.name}
                      deletetype="brand"
                      onDeleted={fetchBrand}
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
            {totalBrand === 0 ? 0 : (currentPage - 1) * limit + 1}
            -
            {Math.min(currentPage * limit, totalBrand)}</span> of{' '}
          <span className="font-medium text-gray-800">{meta.total}</span> Brands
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
    </div>
  );
}
