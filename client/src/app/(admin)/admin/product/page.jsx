"use client";
import Link from "next/link";
import { CirclePlus, SquarePen, Trash, Trash2 } from "lucide-react";
import Image from "next/image";
import { getProduct } from "@/api/apicall";
import StatusBtn from "@/app/components/admin/StatusBtn";
import ProductViewModal from "@/app/components/admin/ProductView";
import ConfirmDelete from "@/app/components/admin/ConfirmDelete";
import UploadFile from "@/app/components/admin/Upload";
import { useCallback, useEffect, useState } from "react";
import { axiosClient, notify } from "@/utils/helper";

export default function Product() {

  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);
  const isAllSelected = products?.length > 0 && products?.every((item) => selectedIds.includes(item._id));


  const limit = 20;
  const totalProduct = meta?.total;
  const totalPage = Math.ceil(totalProduct / limit);
  const pagesNumber = totalPage ? [...Array(totalPage).keys()].map((i) => i + 1) : [];



  const fetchProduct = useCallback(async () => {
    const { products, meta } = await getProduct({ page: currentPage, limit: limit });
    setProducts(products);
    setMeta(meta);
  }, [currentPage]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProduct();
  }, [fetchProduct]);



  function handlePageChange(page) {
    if (page < 1 || page > totalPage) return;
    setCurrentPage(page);
  }



  function handleSelectAll(checked) {
    if (checked) {
      setSelectedIds(products.map((product) => product._id));
    } else {
      setSelectedIds([]);
    }
  }

  

 const handleSelectRow = (id, checked) => {
    setSelectedIds((prev) =>
      checked
        ? [...new Set([...prev, id])]
        : prev.filter((item) => item !== id)
    );
  }


  const handleDeleteSelected = () => {
    if (selectedIds?.length === 0) {
      notify("Please select at least one product", false);
      return;
    }
    axiosClient.delete("api/product/delete-selected", { data: { selectedIds }, })
      .then((res) => {
        notify(res.data.message, res.data.success);
        setSelectedIds([]);
        return fetchProduct();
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
            Product
          </h1>
          <div className="text-sm text-gray-500">
            Showing <span className="font-medium text-gray-800">
              {totalProduct === 0 ? 0 : (currentPage - 1) * limit + 1}
              -
              {Math.min(currentPage * limit, totalProduct)}</span> of{' '}
            <span className="font-medium text-gray-800">{meta.total}</span> Products
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={handleDeleteSelected}
            disabled={selectedIds.length === 0}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#cd3b3b] text-white text-sm   disabled:bg-gray-50 disabled:text-gray-400 "
          >
            <Trash size={18} /> {selectedIds?.length ? `Selected ${selectedIds?.length} ${selectedIds?.length === 1 ? 'Product' : 'Products'}` : 'Delete'}
          </button>

          <UploadFile btntype="product" />

          <Link href="/admin/product/add" className="flex items-center gap-2 bg-[color:var(--prime-color)] text-white px-4 py-2 rounded-lg text-sm font-medium">
            <CirclePlus size={18} />
            Add Products
          </Link>
        </div>



      </div>


      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto">

        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-800">
            <tr>
              <th className="px-4 py-6">
                <input
                  type="checkbox"
                  checked = {isAllSelected}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="h-4 w-4"
                  aria-label="Select all products on current page"
                />
              </th>
              <th className="px-4 py-4 font-semibold text-gray-800 font-medium">Image</th>
              <th className="px-4 py-4 font-semibold text-gray-800 font-medium">Product</th>
              <th className="px-4 py-4 font-semibold text-gray-800 font-medium">Price</th>
              <th className="px-4 py-4 font-semibold text-gray-800 font-medium">Brand</th>
              <th className="px-4 py-4 font-semibold text-gray-800 font-medium">Stock</th>
              <th className="px-4 py-4 font-semibold text-gray-800 font-medium">Action</th>
               
            </tr>
          </thead>

          <tbody>

            {
              products?.map((product) => (
                <tr key={product._id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-4">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(product._id)}
                      onChange={(e) => handleSelectRow(product._id, e.target.checked)}
                      className="h-4 w-4"
                    />
                  </td>

                  <td className='px-4 py-2'>
                    <div className="w-10 h-10 relative rounded-lg">
                      <Image
                        src={`${meta.ProductImgBaseUrl}${product?.thumbnail}`}
                        alt="thumbnail"
                        fill
                        unoptimized
                        className='p-1.5 object-contain border-0 bg-gray-50 rounded-md'
                      />
                    </div>
                  </td>

                  <td className='px-4 py-4 font-medium text-gray-800'>
                    {product.name.split(" ").slice(0, 3).join(" ")}...
                  </td>

                  <td className='px-4 py-4 text-gray-500'>
                    ₹ {product.originalPrice || 'N/A'}
                  </td>

                  <td className='px-4 py-2'>
                    {product.brandId?.name || 'N/A'}
                  </td>

                  <td className='px-4 py-2 '>
                    <div className='flex flex-wrap gap-2'>
                      <StatusBtn value={product.top_Selling} id={product._id} field="top_Selling" statustype="product" onChanged={fetchProduct} />
                      <StatusBtn value={product.status} id={product._id} field="status" statustype="product" onChanged={fetchProduct} />
                    </div>
                  </td>


                  {/* ============================== Buttons Action ============================== */}

                  <td className='px-4 py-2'>
                    <Link href={`/admin/product/edit/${product._id}`}>
                      <button className='pr-4 cursor-pointer text-gray-500 hover:text-green-500'>
                        <SquarePen size={22} strokeWidth={2} />
                      </button>
                    </Link>
                    <ProductViewModal id={product._id} product={product} imageBaseUrl={meta?.ProductImgBaseUrl} />
                    <ConfirmDelete id={product._id} deletetype={'product'} name={product.name} onDeleted={fetchProduct} />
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
          <span className="font-medium text-gray-800">{meta.total}</span> Products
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