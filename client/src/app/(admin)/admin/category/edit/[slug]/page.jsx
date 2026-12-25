"use client";
import { getCategoryBySlug } from "@/api/apicall";
import { axiosClient, notify } from "@/utils/helper";
import { ArrowLeft, CloudUpload } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useParams } from 'next/navigation';
import { use, useEffect, useRef, useState } from "react";

export default function EditCategory({params}) {
  
  const { slug } = use(params);         // const { slug } = useParams();

  const router = useRouter();
  const categoryRef = useRef();
  const slugRef = useRef();
  const imageRef = useRef();
  const [loading, setLoading] = useState(false)
  const [imageName, setImageName] = useState("");

 
  function createSlug() {
    let catSlug = categoryRef.current.value;
    slugRef.current.value = catSlug.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
  }
  
  // read slug and set category name
  useEffect(() => {
    async function getCategory() {
      try {
        const { categorie } = await getCategoryBySlug(slug);
        categoryRef.current.value = categorie.name;
        slugRef.current.value = categorie.slug;
        setImageName(categorie.image);
      } catch (error) {
        console.log(error);
      }
    }
    getCategory();
  }, [slug]);

   
  
  // update category 
  function submitHandeler(e) {
    e.preventDefault();

    const payload = new FormData();
    payload.append("name", categoryRef.current.value);
    payload.append("slug", slugRef.current.value);
    payload.append("image", imageRef.current.files[0]);

    setLoading(true)
     
    axiosClient.put(`api/category/update/${slug}`, payload)
      .then((res) => {
        notify("Category Updated", res.data.success);
        slugRef.current.value = "";
        categoryRef.current.value = "";
        imageRef.current.value = "";

        router.push("/admin/category");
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
        <Link href="/admin/category" className="pt-0.5">
          <ArrowLeft size={20} />
        </Link>
        Edit Category
      </h1>

      <form
        onSubmit={submitHandeler}
        className="mt-6 rounded-xl border border-gray-100 p-4 shadow-sm sm:p-6">

        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <label htmlFor="categoryname">
              Category Name
            </label>

            <input
              onChange={createSlug}
              ref={categoryRef}
              type="text"
              id="categoryname"
              name="categoryname"
              placeholder="Category name"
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
              placeholder="Category slug"
              disabled
              className="px-4 py-2 rounded-xl border border-gray-200 text-gray-500 focus:outline-none bg-gray-50"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <label htmlFor="fileUpload"> Category Image </label>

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
          src={`${process.env.NEXT_PUBLIC_BASE_API_URL}category/${imageName}`}
          width={200}
          height={200}
          alt="category"
          className="mt-8"
          unoptimized
        />

        <button
          type="submit"
          className="mt-8 block w-full rounded-xl bg-[var(--prime-color)] px-6 py-2 font-medium text-white hover:bg-[var(--sec-color)] sm:mx-auto sm:w-auto"
        >
           
          {
            loading ? "Loading..." : "Update Category"
          }
        </button>
      </form>
    </div>
  );
}
