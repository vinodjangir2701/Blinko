"use client";
import Link from "next/link";
import { ArrowLeft, Palette, Plus } from "lucide-react";
import Select from 'react-select';
import makeAnimated from 'react-select/animated';
import { use, useEffect, useRef, useState } from "react";
import { getColorBySlug, getProduct } from "@/api/apicall";
import { axiosClient, notify } from "@/utils/helper";
import { useRouter } from "next/navigation";

export default function EditColor({params}) {

  const {slug} = use(params)


  const animatedComponents = makeAnimated();
  const router = useRouter();
  const colorRef = useRef();
  const slugRef = useRef();
  const colorPikRef = useRef();
  const colorCodeRef = useRef();
  const statusRef = useRef();
  const [colorPicker, setColorPicker] = useState("#000000")
  const [colorStatus, setColorStatus] = useState(true)

  const [products, setProducts] = useState([])
  const [productIds, setProductIds] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedProducts, setSelectedProducts] = useState([]);

 
   

  const createSlug = () => {
    let colorSlug = colorRef.current.value;
    slugRef.current.value = colorSlug.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
  }
  


  useEffect(() => {
  const fetchProduct = async () => {
    const [{ products }, { colors }] = await Promise.all([
      getProduct(),
      getColorBySlug(slug),
    ]);

    setProducts(products);

    colorRef.current.value = colors.name;
    slugRef.current.value = colors.slug;
    colorCodeRef.current.value = colors.colorCode;
    setColorPicker(colors.colorCode);
    setColorStatus(colors.status);

    const selectedProducts = colors?.productIds?.map((id) => {
        const product = products.find((product) => product._id === id);
        return product
          ? {
              value: product._id,
              label: product.name,
            }
          : null;
      })
      .filter(Boolean);

    setSelectedProducts(selectedProducts);
    setProductIds(selectedProducts.map((item) => item.value));
  };

  fetchProduct();
}, [slug]);

  
  
 
  function submitHandeler(e) {
    e.preventDefault();

    const payload = {
      name: colorRef.current.value,
      slug: slugRef.current.value,
      colorCode: colorCodeRef.current.value,
      status: colorStatus,
      productIds: JSON.stringify(productIds),
    };

    setLoading(true)
    axiosClient.put(`api/color/update/${slug}`, payload)     
      .then((res) => {
        notify("Color Updated", res.data.success);
        if (res.data.success) {
          router.push("/admin/color");
        }
      })
      .catch((err) => {
        const message = err.response?.data?.message || "Something went wrong";
        notify(message, false);
      })
      .finally(() => {
        setLoading(false)
      })
  }


  return (
    <div className="min-w-0 p-2 sm:p-4 lg:p-6">
      {/* Page Header */}
      <h1 className="text-lg font-semibold flex gap-4 items-center">
        <Link href="/admin/color" className="pt-0.5">
          <ArrowLeft />
        </Link>
        Edit Color
      </h1>


      {/* Form */}
      <form
        onSubmit={submitHandeler}
        className="mt-6 rounded-xl p-4 shadow-[0_15px_60px_-15px_rgba(0,0,0,0.1)] sm:p-6"
      >
        {/* Section Heading */}
        <h2 className="text-base font-semibold text-gray-800 flex items-center gap-2 mb-6">
          <Palette size={20} className="text-sky-600" />
          Color Information
        </h2>

        {/* Color Name & Slug */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-3">
            <label htmlFor="colorname">Color Name</label>
            <input
              onChange={createSlug}
              type="text"
              ref={colorRef}
              id="colorname"
              name="colorname"
              placeholder="e.g. Black"
              required
              className="px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-4 focus:outline-sky-100"
            />
          </div>

          <div className="flex flex-col gap-3">
            <label htmlFor="slug">Slug</label>
            <input
              type="text"
              ref={slugRef}
              id="slug"
              name="slug"
              placeholder="e.g. black"
              required
              disabled
              className="px-4 py-2 rounded-xl border-2 border-gray-200 bg-gray-50 focus:border-sky-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Color Code */}
        <div className="mt-6 flex flex-col gap-3">
          <label htmlFor="colorCode">Color Code</label>

          <div className="flex items-center gap-4">
            <input
              ref={colorPikRef}
              type="color"
              id="colorPicker"
              name="colorPicker"
              value={colorPicker}
              onChange={(e) => setColorPicker(e.target.value)}
              aria-label="Choose a color"
              className="h-12 w-16 cursor-pointer rounded-lg border border-gray-200 bg-white p-1"
            />

            <input
              ref={colorCodeRef}
              value={colorPicker}
              onChange={(e) => setColorPicker(e.target.value)}
              type="text"
              id="colorCode"
              name="colorCode"
              placeholder="#000000"
              required
              className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none"
            />
          </div>

          <p className="text-xs text-gray-400">
            Enter a HEX color code, for example #000000 or #FF5733.
          </p>
        </div>

        <div className="col-span-2 flex flex-col gap-3 mt-6 border-t border-gray-100 pt-5">
          <label htmlFor="colorIds">Available Products</label>
          <Select
            instanceId="product-select"
            value={selectedProducts}
            onChange={(e) => {
              setProductIds(e.map((item) => item.value));
              setSelectedProducts(e);
            }}
            closeMenuOnSelect={false}
            components={animatedComponents}
            name='productIds'
            isMulti
            options={
              products?.map((product) => (
                { value: product._id, label: product.name }
              ))
            }
          />

        </div>

        {/* Settings */}
        <div className="mt-8 border-t border-gray-100 pt-6">
          <h2 className="text-base font-semibold text-gray-800 mb-5">
            Color Settings
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Status */}
            <label className="flex items-center justify-between gap-4 border border-gray-200 rounded-xl p-4 cursor-pointer">
              <div>
                <p className="font-medium text-gray-700">
                  Color Status
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  Enable or disable this color
                </p>
              </div>

              <input
                ref={statusRef}
                onChange={(e) => setColorStatus(e.target.checked)}
                type="checkbox"
                name="status"
                checked = {colorStatus}
                className="h-4 w-4 accent-sky-600"
              />
            </label>


          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:gap-4">
          <Link
            href="/admin/color"
            className="rounded-xl border border-gray-300 px-6 py-2 text-center text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-[color:var(--prime-color)] px-6 py-2 text-md font-medium text-white transition hover:bg-[color:var(--sec-color)]"
          >
            <Plus size={18} />
            {
              loading ? "Updating..." : "Update Color"
            }

          </button>
        </div>
      </form>
    </div>
  );
}