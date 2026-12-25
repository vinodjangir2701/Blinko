"use client";
import { ArrowLeft, CloudUpload } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react';
import { notify } from '@/utils/helper';
import { useRouter } from 'next/navigation';
import { axiosClient } from '@/utils/helper';
import Select from 'react-select';
import makeAnimated from 'react-select/animated';
import { getCategory } from '@/api/apicall';


export default function AddBrand() {

  const router = useRouter();
  const brandRef = useRef();
  const slugRef = useRef();
  const imageRef = useRef();
  const [loading, setLoading] = useState(false)
  const animatedComponents = makeAnimated();

  const [categories, setCategories] = useState([]);
  const [categoryIds, setCategoryIds] = useState([]);

  function submitHandeler(e) {
    e.preventDefault();

    const payload = new FormData();
    payload.append("name", brandRef.current.value);
    payload.append("slug", slugRef.current.value);
    payload.append("image", imageRef.current.files[0]);
    payload.append("categoryIds", JSON.stringify(categoryIds));


    setLoading(true)

    axiosClient.post("api/brand/create", payload)
      .then((res) => {
        notify("Brand Created", res.data.success);
        if (res.data.success) {
          brandRef.current.value = "";
          slugRef.current.value = "";
          imageRef.current.value = "";
          router.push("/admin/brand");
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

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const { categories } = await getCategory();
        setCategories(categories);
      } catch (error) {
        console.log(error.message);
        setCategories([]);
      }
    }
    fetchCategory();
  }, [])
  
  function getCatgeoryIds(e) {
     const catIds = e.map((item) => item.value);
     setCategoryIds(catIds);
  }

  function createSlug() {
    let brandSlug = brandRef.current.value;
    slugRef.current.value = brandSlug.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
  }

  return (
    <div className="min-w-0 p-2 sm:p-4 lg:p-6">
      <h1 className="text-lg font-semibold flex gap-4 items-center">
        <Link href="/admin/brand" className="pt-0.5">
          <ArrowLeft />
        </Link>
        Add New Brand
      </h1>

      <form
        onSubmit={submitHandeler}
        action=""
        method="post"
        className="mt-6 rounded-xl p-4 shadow-[0_15px_60px_-15px_rgba(0,0,0,0.1)] sm:p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <label htmlFor="brandname">
              Brand Name
            </label>
            <input
              onChange={createSlug}
              ref={brandRef}
              type="text"
              id="brandname"
              name="brandname"
              placeholder="e.g. mobile phone"
              required
              className="capitalize px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-4 focus:outline-sky-100"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <label htmlFor="slug">Slug</label>
            <input
              ref={slugRef}
              type="text"
              id="slug"
              name="slug"
              placeholder="Brand slug"
              required
              disabled
              className="px-4 py-2 rounded-xl border border-gray-200 text-gray-500 focus:outline-none bg-gray-50"
            />
          </div>
        </div>

        <div className='flex gap-4 flex-col w-full mt-6'>
          <label htmlFor="categoryIds">Select Categories</label>
          <Select
            onChange={getCatgeoryIds}
            isMulti
            closeMenuOnSelect={false}
            components={animatedComponents}
            name='categoryIds'
            options={
              categories?.map((category) => (
                { value: category._id, label: category.name }
              ))
            }
          />
        </div>


        <div className="mt-8 flex flex-col gap-3">
          <label htmlFor="fileUpload"> Brand Image </label>

          <label
            htmlFor="fileUpload"
            className="cursor-pointer border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-sky-400"
          >
            <CloudUpload
              size={32}
              className="mx-auto mb-3 text-gray-400"
            />

            <p className="text-gray-600">
              Click to upload an image
            </p>

            <p className="text-sm text-gray-400 mt-2">
              Choose File
            </p>
          </label>

          <input
            type="file"
            ref={imageRef}
            id="fileUpload"
            name="image"
            accept="image/*"
          // className="hidden"
          />
        </div>


        <button
          type="submit"
          className="mt-12 mb-8 block mx-auto bg-[color:var(--prime-color)] hover:bg-[color:var(--sec-color)] text-white px-6 py-2 rounded-xl text-md font-medium"
        >

          {
            loading ? "Loading..." : "Add Brand"
          }

        </button>
      </form>
    </div>
  )
}
