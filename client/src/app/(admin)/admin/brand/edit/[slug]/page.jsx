"use client";
import { getBrandBySlug, getCategory } from "@/api/apicall";
import { axiosClient, notify } from "@/utils/helper";
import { ArrowLeft, CloudUpload } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useParams } from 'next/navigation';
import { use, useEffect, useRef, useState } from "react";
import Select from 'react-select';
import makeAnimated from 'react-select/animated';

export default function EditBrand({ params }) {

  const { slug } = use(params);         // const { slug } = useParams(); 

  const router = useRouter();
  const brandRef = useRef();
  const slugRef = useRef();
  const imageRef = useRef();
  const selectRef = useRef();
  const [loading, setLoading] = useState(false)
  const [imageName, setImageName] = useState("");
  const animatedComponents = makeAnimated();

  const [categories, setCategories] = useState([]);                             // get categories from getCategory API
  const [categoryIds, setCategoryIds] = useState([]);                           // choose categoriesId send to API in payload
  const [selectedCategories, setSelectedCategories] = useState([]);             // pre selected categories from getBrand API


  function createSlug() {
    let brandSlug = brandRef.current.value;
    slugRef.current.value = brandSlug.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
  }

  
  useEffect(() => {
    async function getBrand() {
      try {
        const { brands } = await getBrandBySlug(slug);

        brandRef.current.value = brands?.name;
        slugRef.current.value = brands?.slug;

        // Existing selected categories
        const selected = brands?.categoryId?.map((id) => 
        {
          const category = categories.find((item) => item._id === id);
          return category
            ? {
              value: category._id,
              label: category.name,
            }
            : null;
        }).filter(Boolean);

        setSelectedCategories(selected);
        setCategoryIds(selected.map((item) => item.value));
        setImageName(brands.image);
      } catch (error) {
        console.log(error);
      }
    }

    getBrand();
  }, [slug, categories]);


  // get categories from getCategory API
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

  // update brand 
  function submitHandeler(e) {
    e.preventDefault();

    const payload = new FormData();
    payload.append("name", brandRef.current.value);
    payload.append("slug", slugRef.current.value);
    payload.append("image", imageRef.current.files[0]);
    payload.append("categoryIds", JSON.stringify(categoryIds));

    setLoading(true)

    axiosClient.put(`api/brand/update/${slug}`, payload)
      .then((res) => {
        notify("Brand Updated", res.data.success);
        slugRef.current.value = "";
        brandRef.current.value = "";
        imageRef.current.value = "";

        router.push("/admin/brand");
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false)
      })
  }


  return (
    <div className="min-w-0 p-2 sm:p-4 lg:p-6">

      <h1 className="text-lg font-semibold flex gap-4 items-center">
        <Link href="/admin/brand" className="pt-0.5">
          <ArrowLeft size={20} />
        </Link>
        Edit Brand
      </h1>

      <form
        onSubmit={submitHandeler}
        className="mt-6 rounded-xl border border-gray-100 p-4 shadow-sm sm:p-6">

        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <label htmlFor="brandname">
              Brand Name
            </label>

            <input
              onChange={createSlug}
              ref={brandRef}
              type="text"
              id="brandname"
              name="brandname"
              placeholder="Brand name"
              className="capitalize px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-sky-400"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <label htmlFor="slug">Slug</label>

            <input
              ref={slugRef}
              type="text"
              id="slug"
              name="slug"
              placeholder="Brand slug"
              disabled
              className="px-4 py-2 rounded-xl border border-gray-200 text-gray-500 focus:outline-none bg-gray-50"
            />
          </div>
        </div>

        <div className='flex gap-4 flex-col w-full mt-6'>
          <label htmlFor="categoryId">Select Categories</label>
          <Select
            instanceId="brand-select"
            value={selectedCategories}
            onChange={(selected) => {
              const options = selected || [];
              setSelectedCategories(options);
              setCategoryIds(options.map((item) => item.value));
            }}
            isMulti
            closeMenuOnSelect={false}
            components={animatedComponents}
            name="categoryId"
            options={categories.map((category) => ({
              value: category._id,
              label: category.name,
            }))}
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

        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_API_URL}brand/${imageName}`}
          width={200}
          height={200}
          alt="brand"
          className="mt-8"
          unoptimized
        />

        <button
          type="submit"
          className="mt-8 block w-full bg-[var(--prime-color)] px-6 py-2 font-medium text-white hover:bg-[var(--sec-color)] sm:mx-auto sm:w-auto rounded-xl"
        >

          {
            loading ? "Loading..." : "Update Brand"
          }
        </button>
      </form>
    </div>
  );
}
