"use client";
import Link from "next/link";
import Image from "next/image";
import { CirclePlus, SquarePen, Trash, Trash2 } from "lucide-react";
import { getCategory } from "@/api/apicall";
import StatusBtn from "@/app/components/admin/StatusBtn";
import DeleteBtn from "@/app/components/admin/DeleteBtn";
import CsvBtn from "@/app/components/admin/CsvBtn";
import ConfirmDelete from "@/app/components/admin/ConfirmDelete";
import ConfirmBox from "@/app/components/admin/ConfirmBox";
import { useCallback, useEffect, useState } from "react";
import UploadFile from "@/app/components/admin/Upload";
import { axiosClient, notify } from "@/utils/helper";



export default function Category() {

  const [categories, setCategories] = useState([]);
  const [meta, setMeta] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);
  const isAllSelected = categories?.length > 0 && categories.every((item) => selectedIds.includes(item._id));


  const limit = 20;
  const totalCategory = meta?.total;
  const totalPage = Math.ceil(totalCategory / limit);
  const pagesNumber = totalPage ? [...Array(totalPage).keys()].map((i) => i + 1) : [];


  const fetchCategory = useCallback(async () => {
    try {
      const { categories, meta } = await getCategory({ page: currentPage, limit: limit });
      setCategories(categories);
      setMeta(meta);

    } catch (error) {
      console.log(error);
    }
  }, [currentPage]);


  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCategory();
  }, [fetchCategory]);


  const handlePageChange = (page) => {
    if (page < 1 || page > totalPage) return;
    setCurrentPage(page);
  };


  const handleDeleteSelected = () => {
    if (selectedIds?.length === 0) {
      notify("Please select at least one category", false);
      return;
    }
    axiosClient.delete("api/category/delete-selected", { data: { selectedIds }, })
      .then((res) => {
        notify(res.data.message, res.data.success);
        setSelectedIds([]);
        return fetchCategory();
      })
      .catch((err) => {
        console.log(err);
        notify(err?.response?.data?.message || "Delete failed", false);
      });
  };


  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedIds(categories.map((brand) => brand._id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id, checked) => {
    setSelectedIds((prev) => checked ? [...new Set([...prev, id])] : prev.filter((item) => item !== id));
  };

 
  return (
    <div className="min-w-0 p-2 sm:p-4 lg:p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">
            Category
          </h1>
          <div className="text-sm text-gray-500 mt-1">
            <div className="text-sm text-gray-500">
              Showing <span className="font-medium text-gray-800">
                {totalCategory === 0 ? 0 : (currentPage - 1) * limit + 1}
                -
                {Math.min(currentPage * limit, totalCategory)}</span> of{' '}
              <span className="font-medium text-gray-800">{meta.total}</span> Categories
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
            <Trash size={18} /> {selectedIds?.length ? `Selected ${selectedIds?.length} ${selectedIds?.length === 1 ? 'Category' : 'Categorys'}` : 'Delete'}
          </button>

          <UploadFile btntype="category" />
          {/* <CsvBtn btntype="category" /> */}
          <Link href="/admin/category/add" className="flex items-center gap-2 bg-[color:var(--prime-color)] text-white px-4 py-2 rounded-lg text-sm font-medium">
            <CirclePlus size={18} />
            Add Category
          </Link>
        </div>
        
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-5 py-6">
                <input
                  type="checkbox"
                  checked = {isAllSelected}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="h-4 w-4"
                  aria-label="Select all brands on current page"
                />
              </th>
              <th className="px-5 py-4 font-semibold text-gray-800 font-medium">Image</th>
              <th className="px-5 py-4 font-semibold text-gray-800 font-medium">Category</th>
              <th className="px-5 py-4 font-semibold text-gray-800 font-medium">Slug</th>
              <th className="px-5 py-4 font-semibold text-gray-800 font-medium">Status</th>
              <th className="px-5 py-4 font-semibold text-gray-800 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>

            {
              categories?.map((categorie) => (
                <tr key={categorie._id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(categorie._id)}
                      onChange={(e) => handleSelectRow(categorie._id, e.target.checked)}
                      className="h-4 w-4"
                    />
                  </td>
                  <td className="px-5 py-4">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                      <Image
                        src={`${meta.CategoryImgBaseUrl}${categorie.image}`}
                        alt={categorie.name || "Category"}
                        width={100}
                        height={100}
                        unoptimized
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                  </td>


                  <td className="px-5 py-4 font-medium text-gray-800">
                    {categorie.name}
                  </td>

                  <td className="px-5 py-4 text-gray-500">
                    {categorie.slug}
                  </td>

                  <td className='px-4 py-2'>
                    <div className='flex flex-wrap gap-2'>
                      <StatusBtn value={categorie.status} id={categorie._id} field="status" statustype="category" onChanged={fetchCategory} />
                      <StatusBtn value={categorie.is_home} id={categorie._id} field="is_home" statustype="category" onChanged={fetchCategory} />
                      <StatusBtn value={categorie.is_top} id={categorie._id} field="is_top" statustype="category" onChanged={fetchCategory} />
                      <StatusBtn value={categorie.is_popular} id={categorie._id} field="is_popular" statustype="category" onChanged={fetchCategory} />
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">

                      <Link href={`/admin/category/edit/${categorie.slug}`}
                        className="text-gray-500 hover:text-green-600">
                        <SquarePen size={22} />
                      </Link>

                      <ConfirmDelete id={categorie._id} name={categorie.name} deletetype="category" onDeleted={fetchCategory} />

                    </div>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex w-full flex-col gap-3 px-2 py-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Left: info */}
        <div className="text-sm text-gray-500">
          Showing <span className="font-medium text-gray-800">
            {totalCategory === 0 ? 0 : (currentPage - 1) * limit + 1}
            -
            {Math.min(currentPage * limit, totalCategory)}</span> of{' '}
          <span className="font-medium text-gray-800">{meta.total}</span> Categories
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
