"use client";
import Link from "next/link";
import {
  ArrowLeft,
  CloudUpload,
  Package,
  IndianRupee,
  Tags,
  ImagePlus,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { use, useEffect, useRef, useState } from "react";
import Select from 'react-select';
import makeAnimated from 'react-select/animated';
import { getCategory, getBrand, getColor, getProductById } from "@/api/apicall";
import { notify, axiosClient } from "@/utils/helper";
import Image from "next/image";
import { Editor } from 'primereact/editor';

export default function EditProduct({ params }) {

  const { id } = use(params);

  const router = useRouter();
  const animatedComponents = makeAnimated();
  const productRef = useRef();
  const slugRef = useRef();
  const finalPriceRef = useRef();
  const shortDescriptionRef = useRef();
  const longDescriptionRef = useRef();
  const originalPriceRef = useRef();
  const discountPercentageRef = useRef();
  const [loading, setLoading] = useState(false)

  const [brands, setBrands] = useState([])                         // get brand data from api 
  const [brandId, setBrandId] = useState([])                    // get brand data from api 
  const [categorys, setCategorys] = useState([])                 // get brand data from api 
  const [categoryIds, setCategoryIds] = useState([])            // get brand data from api 
  const [colors, setColors] = useState([])                        //  for send to payload
  const [colorIds, setColorIds] = useState([])                   // get brand data from api 
  const [topSelling, SetTopSelling] = useState(false)
  const [productStatus, SetProductStatus] = useState(true)
  const [images, setImages] = useState([]);
  const [dbimages, setDbImages] = useState([]);
  const imageRef = useRef(null);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedCategorys, setSelectedCategorys] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [thumbnail, setThumbnail] = useState({ file: null, preview: "" });  // objecrt for thumbnail
  const [text, setText] = useState('');


  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));
    setImages((prev) => [...prev, ...newImages]);
    e.target.value = "";
  }

  const handlethumbnailImage = (e) => {
    const files = e.target.files[0];
    if (!files) return;
    const thumbImg = {
      file: files,
      preview: URL.createObjectURL(files),
    };
    setThumbnail(thumbImg);
    e.target.value = "";
  }

  // submit form and create product 
  function submitHandeler(e) {
    e.preventDefault();

    const payload = new FormData();
    payload.append("name", productRef.current.value);
    payload.append("slug", slugRef.current.value);
    payload.append("shortDescription", shortDescriptionRef.current.value);
    payload.append("longDescription", text);
    payload.append("originalPrice", originalPriceRef.current.value);
    payload.append("discountPercentage", discountPercentageRef.current.value);
    payload.append("finalPrice", finalPriceRef.current.value);
    payload.append("brandId", JSON.stringify(brandId));
    payload.append("categoryIds", JSON.stringify(categoryIds));
    payload.append("colorIds", JSON.stringify(colorIds));
    payload.append("top_Selling", topSelling);
    payload.append("status", productStatus);

    // if (thumbnail?.file instanceof File) {
    //   payload.append("thumbnail", thumbnail.file);
    // }

    payload.append("thumbnail", thumbnail.file);
    images.forEach((image) => payload.append("images", image.file));



    setLoading(true);
    axiosClient.put(`api/product/update/${id}`, payload)
      .then((res) => {
        notify("Product Updated", res.data.success);
        if (res.data.success) {
          productRef.current.value = "";
          slugRef.current.value = "";
          shortDescriptionRef.current.value = "";
          setText("");
          originalPriceRef.current.value = "";
          discountPercentageRef.current.value = "";
          finalPriceRef.current.value = "";
          setBrandId([]);
          setCategoryIds([]);
          setColorIds([]);
          setImages([]);
          setThumbnail({});
          SetTopSelling(false);
          SetProductStatus(true);
          router.push("/admin/product");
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

  function createSlug() {
    let productSlug = productRef.current.value;
    slugRef.current.value = productSlug.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
  }

  useEffect(() => {
    const fetchSelectDataOption = async () => {
      const [{ categories }, { brands }, { colors }, { products }] = await Promise?.all([
        getCategory({ limit: "all" }),
        getBrand({ limit: "all" }),
        getColor({ limit: "all" }),
        getProductById(id)
      ]);

      setCategorys(categories);
      setBrands(brands);
      setColors(colors);

      if (productRef.current) {
        productRef.current.value = products?.name ?? "";
      }

      if (slugRef.current) {
        slugRef.current.value = products?.slug ?? "";
      }

      if (shortDescriptionRef.current) {
        shortDescriptionRef.current.value = products?.shortDescription ?? "";
      }

      setText(products?.longDescription ?? "");

      if (originalPriceRef.current) {
        originalPriceRef.current.value = products?.originalPrice ?? "";
      }

      if (discountPercentageRef.current) {
        discountPercentageRef.current.value = products?.discountPercentage ?? "";
      }

      if (finalPriceRef.current) {
        finalPriceRef.current.value = products?.finalPrice ?? "";
      }



      setBrandId(products?.brandId || []);
      setCategoryIds(products?.categoryIds || []);
      setColorIds(products?.colorIds || []);
      SetTopSelling(products?.top_Selling);
      SetProductStatus(products?.status);
      setDbImages(products?.images || []);
      setThumbnail({ file: products?.thumbnail, preview: products?.thumbnail ? `${process.env.NEXT_PUBLIC_BASE_API_URL}product/${products?.thumbnail}` : " " });


      const selectCategory = (products?.categoryIds || [])
        .map((item) => {
          const categoryId = typeof item === "object" ? item._id : item;
          const category = categories?.find((cat) => cat._id === categoryId);
          return category ? { value: category._id, label: category.name, image: `${process.env.NEXT_PUBLIC_BASE_API_URL}category/${category?.image}`, } : null;
        }).filter(Boolean);
      setSelectedCategorys(selectCategory);
      setCategoryIds(selectCategory.map((item) => item.value));


      const brand = brands?.find((brand) => brand._id === products?.brandId?._id);
      const selectBrand = brand ? [{ value: brand._id, label: brand.name, image: `${process.env.NEXT_PUBLIC_BASE_API_URL}brand/${brand?.image}`, }] : [];
      setSelectedBrands(selectBrand);
      setBrandId(selectBrand.map((item) => item.value));


      // IT CAN HANDEL BOTH STRING OBJECT AND POPOLATE DATA
      const selectColor = (products?.colorIds || []).map((item) => {
        const colorId = typeof item === "object" ? item._id : item;
        const color = colors?.find((color) => color._id === colorId);
        return color ? { value: color._id, label: color.name, colorcode: color.colorCode, } : null
      }).filter(Boolean);
      setSelectedColors(selectColor);
      setColorIds(selectColor.map((item) => item.value));
    }
    fetchSelectDataOption();
  }, [id]);


  function priceCalculation() {
    let Op = parseInt(originalPriceRef.current.value);
    let Fp = parseInt(finalPriceRef.current.value);
    let Ds = Math.floor(((Op - Fp) / Op) * 100);

    if (Op <= 0 || Fp < 0 || Fp > Op) {
      finalPriceRef.current.value = "";
      Ds = ""
    }
    discountPercentageRef.current.value = Ds;
  }


  function deleteImage(imagename) {

    console.log(imagename);


    const payload = {
      imagename: imagename
    };
    axiosClient.delete(`api/product/delete-image/${id}`, { data: payload })
      .then((res) => {
        notify(res.data.message, res.data.success);
        if (res.data.success) {
          const image = res.data?.data?.images.filter((item) => item !== imagename);
          setDbImages(image);
          router.refresh();
        }

      })
      .catch((err) => {
        const message =
          err.response?.data?.message || "Something went wrong";
        notify(message, false);
      });
  }





  return (
    <div className="min-w-0 p-2 sm:p-4 lg:p-6">
      {/* Page Header */}
      <h1 className="text-lg font-semibold flex gap-4 items-center">
        <Link href="/admin/product" className="pt-0.5">
          <ArrowLeft />
        </Link>
        Edit Product
      </h1>

      <form
        onSubmit={submitHandeler}
        action=""
        method="post"
        className="mt-6 rounded-xl p-4 shadow-[0_15px_60px_-15px_rgba(0,0,0,0.1)] sm:p-6"
      >
        {/* Basic Information */}
        <div className="mb-8">
          <h2 className="text-base font-semibold text-gray-800 flex items-center gap-2 mb-5">
            <Package size={19} className="text-sky-600" />
            Basic Information
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-3">
              <label htmlFor="name">Product Name</label>
              <input
                onChange={createSlug}
                type="text"
                ref={productRef}
                id="name"
                name="name"
                placeholder="e.g. Samsung Galaxy A36 5G"
                maxLength={50}
                className="px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-4 focus:outline-sky-100"
              />
            </div>

            <div className="flex flex-col gap-3">
              <label htmlFor="slug">Slug</label>
              <input
                type="text"
                id="slug"
                ref={slugRef}
                name="slug"
                disabled
                placeholder="samsung-galaxy-a36-5g"
                className="px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div className="col-span-1 flex flex-col gap-3 sm:col-span-2">
              <label htmlFor="shortDescription">
                Short Description
              </label>
              <input
                type="text"
                ref={shortDescriptionRef}
                id="shortDescription"
                name="shortDescription"
                placeholder="Enter a short product description"
                className="px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div className="col-span-1 flex flex-col gap-3 sm:col-span-2">
              <label htmlFor="longDescription">
                Long Description
              </label>

              <Editor value={text} ref={longDescriptionRef} onTextChange={(e) => setText(e.htmlValue)} style={{ height: '200px', rounded: '40px' }} />
              {/* <textarea
                id="longDescription"
                ref={longDescriptionRef}
                name="longDescription"
                rows={5}
                placeholder="Enter complete product details..."
                className="px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none resize-y"
              /> */}
            </div>
          </div>
        </div>

        {/* Pricing Information */}
        <div className="mb-8 border-t border-gray-100 pt-6">
          <h2 className="text-base font-semibold text-gray-800 flex items-center gap-2 mb-5">
            <IndianRupee size={19} className="text-sky-600" />
            Pricing Information
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col gap-3">
              <label htmlFor="originalPrice">Original Price (₹)</label>
              <input
                type="number"
                id="originalPrice"
                onChange={priceCalculation}
                ref={originalPriceRef}
                name="originalPrice"
                placeholder="41999"
                min="0"
                className="px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-3">
              <label htmlFor="discountPercentage">
                Discount (%)
              </label>
              <input
                type="number"

                id="discountPercentage"
                ref={discountPercentageRef}
                name="discountPercentage"
                placeholder="16"
                min="0"
                max="100"
                className="px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-3">
              <label htmlFor="finalPrice">Final Price (₹)</label>
              <input
                type="number"
                onChange={priceCalculation}
                ref={finalPriceRef}
                id="finalPrice"
                name="finalPrice"
                placeholder="35208"
                min="0"
                className="px-4 py-2 rounded-xl border-2 border-gray-200 focus:border-sky-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Product Classification */}
        <div className="mb-8 border-t border-gray-100 pt-6">
          <h2 className="text-base font-semibold text-gray-800 flex items-center gap-2 mb-5">
            <Tags size={19} className="text-sky-600" />
            Product Classification
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-3">
              <label htmlFor="brandId">Brand</label>
              <Select
                value={selectedBrands[0] || null}
                onChange={(e) => {
                  setBrandId(e ? [e.value] : []);
                  setSelectedBrands(e ? [e] : []);
                }}
                instanceId='brand-select'
                closeMenuOnSelect={true}
                components={animatedComponents}
                name='brandId'
                options={
                  brands?.map((brand) => (
                    {
                      value: brand._id,
                      label: brand.name,
                      image: `${process.env.NEXT_PUBLIC_BASE_API_URL}brand/${brand.image}`,
                    }
                  ))
                }
                formatOptionLabel={(option) => (
                  <div className="flex items-center gap-4">
                    <img
                      src={option.image}
                      alt={option.label}
                      width={30}
                      height={30}
                      className="object-cover rounded"

                    />
                    <span>{option.label}</span>
                  </div>
                )}
              />


            </div>

            <div className="flex flex-col gap-3">
              <label htmlFor="categoryIds">Categories</label>
              <Select
                value={selectedCategorys}
                onChange={(e) => {
                  setCategoryIds(e.map((item) => item.value));
                  setSelectedCategorys(e);
                }}
                instanceId='categroy-select'
                closeMenuOnSelect={true}
                components={animatedComponents}
                isMulti
                name='categoryIds'
                options={
                  (categorys)?.map((category) => (
                    {
                      value: category._id,
                      label: category.name,
                      image: `${process.env.NEXT_PUBLIC_BASE_API_URL}category/${category.image}`,
                    }
                  ))
                }
                formatOptionLabel={(option) => (
                  <div className="flex items-center gap-4">
                    <img
                      src={option.image}
                      alt={option.label}
                      width={30}
                      height={30}
                      className="object-cover rounded"

                    />
                    <span>{option.label}</span>
                  </div>
                )}
              />
            </div>

            <div className="col-span-1 flex flex-col gap-3 sm:col-span-2">
              <label htmlFor="colorIds">Available Colors</label>
              <Select
                value={selectedColors}
                onChange={(e) => {
                  setColorIds(e.map((item) => item.value));
                  setSelectedColors(e);
                }}
                instanceId='color-select'
                closeMenuOnSelect={true}
                components={animatedComponents}
                isMulti
                name='colorIds'
                options={
                  colors?.map((color) => (
                    {
                      value: color._id,
                      label: color.name,
                      colorcode: color.colorCode,
                    }
                  ))
                }
                formatOptionLabel={(option) => (
                  <div className="flex items-center gap-2">
                    <div className="w-4.5 h-4.5 mr-2">
                      <div
                        className="w-full h-full rounded-full"
                        style={{ backgroundColor: option.colorcode }}
                      ></div>
                    </div>

                    <span>{option.label}</span>
                  </div>
                )}
              />

            </div>
          </div>
        </div>

        {/* Thumbnail Image */}
        <div className="mb-8 border-t border-gray-100 pt-6 ">
          <h2 className="text-base font-semibold text-gray-800 flex items-center gap-2 mb-5">
            <ImagePlus size={19} className="text-sky-600" />
            Product Thumbnail Image
          </h2>

          <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:gap-8">
            {/* Upload Box */}
            <div className="h-[240px] w-full sm:h-[300px] sm:w-1/2">
              <label
                htmlFor="thumbnailImage"
                className="cursor-pointer border-2 border-dashed border-gray-300 rounded-xl p-10 text-center hover:border-sky-400 transition
                 h-full flex flex-col items-center justify-center"
              >
                <CloudUpload size={36} className="mb-3 text-gray-400" />

                <p className="text-gray-600 font-medium">
                  Click to upload thumbnail images
                </p>

                <p className="text-sm text-gray-400 mt-2">
                  PNG, JPG or WEBP
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  Upload thumbnail images for your product
                </p>
              </label>

              <input
                type="file"
                id="thumbnailImage"
                name="thumbnailImage"
                accept="image/*"
                className="hidden"
                onChange={handlethumbnailImage}
              />
            </div>

            {/* Image Preview */}
            <div className="flex h-[240px] w-full items-center justify-center rounded-xl border border-gray-200 p-2 sm:h-[300px] sm:w-1/2">
              {thumbnail.preview && (
                <Image
                  src={thumbnail.preview}
                  alt={thumbnail.file?.name || "Product thumbnail"}
                  width={220}
                  height={220}
                  unoptimized
                  className="w-full h-full object-contain"
                />
              )}
            </div>
          </div>
        </div>

        {/* Product Images New */}
        <div className="mb-8 border-t border-gray-100 pt-6">
          <h2 className="text-base font-semibold text-gray-800 flex items-center gap-2 mb-5">
            <ImagePlus size={19} className="text-sky-600" />
            Product Images
          </h2>

          <label htmlFor="images" className="cursor-pointer border-2 border-dashed border-gray-300 rounded-xl p-10 text-center hover:border-sky-400 transition block">
            <CloudUpload size={36} className="mx-auto mb-3 text-gray-400" />

            <p className="text-gray-600 font-medium">
              Click to upload product images
            </p>

            <p className="text-sm text-gray-400 mt-2">
              PNG, JPG or WEBP
            </p>

            <p className="text-xs text-gray-400 mt-1">
              Upload multiple images for your product
            </p>
          </label>

          <input
            type="file"
            ref={imageRef}
            id="images"
            name="images"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleImageChange}
          />

          {
            images.length > 0 &&
            <p className="text-sm mt-6 ">Uploded New Images Preview ({images?.length})</p>
          }
          {/* Image Preview */}
          {images.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-3 mb-10">
              {images.map((image, index) => (
                <div key={index} className="relative group">
                  <Image
                    src={image.preview}
                    alt={`Product preview ${index + 1}`}
                    className="w-full h-36 object-cover rounded-lg border border-gray-200"
                    unoptimized
                    width={100}
                    height={100}
                  />

                  <button
                    type="button"
                    onClick={() => {
                      URL.revokeObjectURL(image.preview);
                      setImages((prev) =>
                        prev.filter((_, i) => i !== index)
                      );
                    }}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-100 hover:bg-red-600"
                    aria-label="Remove image"
                  >
                    <X size={16} />
                  </button>

                  <p className="text-xs text-gray-500 mt-1 truncate">
                    {image?.file?.name}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="text-sm">Product Saved Images Preview ({dbimages?.length}) </p>


        {/* Saved Images Preview in DB */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-3 mb-10">
          {
            dbimages && dbimages?.map((image, index) => (
              <div key={index} className="relative group">
                <Image
                  src={`${process.env.NEXT_PUBLIC_BASE_API_URL}product/${image}`}
                  alt="image-preview"
                  className="w-full h-36 object-cover rounded-lg border border-gray-200"
                  unoptimized
                  width={100}
                  height={100}
                />

                <button
                  type="button"
                  onClick={() => {deleteImage(image)}}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-100 hover:bg-red-600"
                >
                  <X size={16} />
                </button>

                {/* <p className="text-xs text-gray-500 mt-1 truncate">
                  {image}
                </p> */}
              </div>
            ))
          }

        </div>

        {/* Product Settings */}
        <div className="mb-8 border-t border-gray-100 pt-6">
          <h2 className="text-base font-semibold text-gray-800 mb-5">
            Product Settings
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="flex items-center justify-between gap-4 border border-gray-200 rounded-xl p-4 cursor-pointer">
              <div>
                <p className="font-medium text-gray-700">
                  Top Selling Product
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  Feature this product as a bestseller
                </p>
              </div>
              <input
                type="checkbox"
                checked={topSelling}
                name="top_Selling"
                onChange={(e) => SetTopSelling(e.target.checked)}
                className="h-4 w-4 accent-sky-600"
              />
            </label>

            <label className="flex items-center justify-between gap-4 border border-gray-200 rounded-xl p-4 cursor-pointer">
              <div>
                <p className="font-medium text-gray-700">
                  Product Status
                </p>
                <p className="text-sm text-gray-400 mt-1">
                  Enable or disable this product
                </p>
              </div>
              <input
                type="checkbox"
                name="status"
                onChange={(e) => SetProductStatus(e.target.checked)}
                checked={productStatus}
                className="h-4 w-4 accent-sky-600"
              />
            </label>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:gap-4">
          <Link
            href="/admin/product"
            className="rounded-xl border border-gray-300 px-6 py-2 text-center text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="rounded-xl bg-[color:var(--prime-color)] px-6 py-2 text-md font-medium text-white transition hover:bg-[color:var(--sec-color)]"
          >
            {
              loading ? "Updating..." : "Update Product"
            }
          </button>
        </div>
      </form>
    </div>
  );
}
