"use client";
import Spinner from "@/app/components/users/Spinner";
import { axiosClient, notify } from "@/utils/helper";
import { Plus, Pencil, Trash2, Home, Phone, MapPinned, Pin, } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CgSpinner } from "react-icons/cg";
import { useSelector } from "react-redux";



export default function AddressesPage() {

  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const { user } = useSelector((store) => store.user);

  const addressHandeler = (e) => {
    e.preventDefault();

    const payload = {
      name: e.target.name.value,
      phone: e.target.phone.value,
      address: e.target.address.value,
      landmark: e.target.landmark.value,
      city: e.target.city.value,
      state: e.target.state.value,
      pincode: e.target.pincode.value,
      addressType: e.target.addressType.value,
    };

    setLoading(true);
    axiosClient.post("api/auth/address", payload).then(
      (res) => {
        notify(res.data?.message, res.data?.success);
        if (res.data?.success) {
          e.target.reset();
        }
        router.refresh();
      }
    ).catch(
      (err) => {
        notify(err.response?.data?.message || "Something went wrong", false);
      }
    ).finally(() => {
      setLoading(false);
    })
  };

  const handleDelete = (id) => {
    axiosClient.delete(`api/auth/address/${id}`).then(
      (res) => {
        notify(res.data?.message, res.data?.success);
        router.refresh();
      }
    ).catch(
      (err) => {
        notify(err.response?.data?.message || "Something went wrong", false);
      }
    )
  }

  if (!user) {
    return (
      <Spinner />
    );
  }

  return (
    <main className="">

      <div className="rounded-md bg-white p-4 sm:p-10">
        {/* Add Address Form */}
        <div className="  bg-white">

          {/* Form Heading */}
          <div className="mb-7 border-b border-[#e5e7ef] pb-5">
            <h2 className="text-[21px] font-semibold text-[#202435]">
              Add New Address
            </h2>
          </div>

          <form onSubmit={addressHandeler}>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              {/* Phone Number */}
              <div>
                <label className="mb-2 block text-[17px] font-medium text-[#202435]">
                  Phone Number <span className="text-[#e31845]">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  required
                  className="w-full rounded-lg border border-[#e5e7ef] px-4 py-3 text-[18px] text-[#202435] placeholder:text-[#8b90a1] outline-none transition focus:border-[#29bdf2] focus:ring-2 focus:ring-[#29bdf2]/10"
                />
              </div>

              {/* Address */}
              <div>
                <label className="mb-2 block text-[17px] font-medium text-[#202435]">
                  Address <span className="text-[#e31845]">*</span>
                </label>
                <input
                  type="text"
                  name="address"
                  placeholder="Enter your full address"
                  required
                  className="w-full rounded-lg border border-[#e5e7ef] px-4 py-3 text-[18px] text-[#202435] placeholder:text-[#8b90a1] outline-none transition focus:border-[#29bdf2] focus:ring-2 focus:ring-[#29bdf2]/10"
                />
              </div>

              {/* Landmark */}
              <div>
                <label className="mb-2 block text-[17px] font-medium text-[#202435]">
                  Landmark
                </label>
                <input
                  type="text"
                  name="landmark"
                  required
                  placeholder="Enter nearby landmark"
                  className="w-full rounded-lg border border-[#e5e7ef] px-4 py-3 text-[18px] text-[#202435] placeholder:text-[#8b90a1] outline-none transition focus:border-[#29bdf2] focus:ring-2 focus:ring-[#29bdf2]/10"
                />
              </div>

              {/* City */}
              <div>
                <label className="mb-2 block text-[17px] font-medium text-[#202435]">
                  City <span className="text-[#e31845]">*</span>
                </label>
                <input
                  type="text"
                  name="city"
                  required
                  placeholder="Enter your city"
                  className="w-full rounded-lg border border-[#e5e7ef] px-4 py-3 text-[18px] text-[#202435] placeholder:text-[#8b90a1] outline-none transition focus:border-[#29bdf2] focus:ring-2 focus:ring-[#29bdf2]/10"
                />
              </div>

              {/* State */}
              <div>
                <label className="mb-2 block text-[17px] font-medium text-[#202435]">
                  State <span className="text-[#e31845]">*</span>
                </label>
                <input
                  type="text"
                  name="state"
                  required
                  placeholder="Enter your state"
                  className="w-full rounded-lg border border-[#e5e7ef] px-4 py-3 text-[18px] text-[#202435] placeholder:text-[#8b90a1] outline-none transition focus:border-[#29bdf2] focus:ring-2 focus:ring-[#29bdf2]/10"
                />
              </div>

              {/* Pincode */}
              <div>
                <label className="mb-2 block text-[17px] font-medium text-[#202435]">
                  Pincode <span className="text-[#e31845]">*</span>
                </label>
                <input
                  type="text"
                  name="pincode"
                  required
                  placeholder="Enter your pincode"
                  className="w-full rounded-lg border border-[#e5e7ef] px-4 py-3 text-[18px] text-[#202435] placeholder:text-[#8b90a1] outline-none transition focus:border-[#29bdf2] focus:ring-2 focus:ring-[#29bdf2]/10"
                />
              </div>

              {/* Address Type */}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-[17px] font-medium text-[#202435]">
                  Save Address As
                </label>

                <div className="flex flex-wrap gap-3">
                  {["Home", "Office", "Other"].map((type) => (
                    <label
                      key={type}
                      className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#e5e7ef] px-4 py-2.5 text-[18px] font-medium text-[#202435] transition hover:border-[#29bdf2] hover:bg-[#eaf9ff]"
                    >
                      <input
                        type="radio"
                        name="addressType"
                        value={type}
                        defaultChecked={type === "Home"}
                        className="accent-[#29bdf2] h-3.5 w-3.5"
                      />
                      {type}
                    </label>
                  ))}
                </div>
              </div>


            </div>



            {/* Form Buttons */}
            <div className="mt-12 flex flex-wrap justify-start gap-3">
              <button
                type="submit"
                className="flex items-center gap-2 rounded-full bg-[#29bdf2] px-6 py-2 text-[20px] font-medium text-white transition hover:bg-[#159fd1]"
              >
                {
                  loading ? <CgSpinner /> : <span className="flex items-center gap-2"><Plus size={17} /> Save Address</span>
                }
              </button>
            </div>

          </form>
        </div>
      </div>

      {/* Saved Addresses Below Form */}
      <div className="rounded-md bg-white mt-5 p-4 sm:p-10">

        {/* Section Heading */}
        <div className="mb-2 pb-5">
          <h2 className="text-[21px] font-semibold text-[#202435]">
            Save Address
          </h2>
        </div>

        {/* Address Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {
            user?.addresses?.map((address) => (

              <div key={address._id} className={`rounded-xl border bg-white p-5 transition  ${address.isDefault ? 'border-[#29bdf2]' : 'border-[#e6ebed]'}`}>

                <div className="mb-5 flex items-center justify-between">

                  <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center rounded-lg text-[#29bdf2]">
                      <MapPinned size={22} />
                    </div>
                    <h3 className="text-[16px] font-medium bg-[#effbff] py-0.5 px-2 rounded-lg text-[#29bdf2]">
                      {address.type}
                    </h3>
                  </div>

                  <span className={` ${address.isDefault ? "rounded-full bg-green-50 px-3 py-1 text-[15px] font-medium text-[#00a651]" : ""}`}>
                    {
                      address.isDefault && 'Default'
                    }
                  </span>

                </div>

                <div className="space-y-3.5">

                  <h4 className="text-[20px] font-semibold text-[#202435]">
                    {user.name}
                  </h4>

                  <div className="flex items-start gap-4 text-[18px] leading-6 text-[#8b90a1]">
                    <MapPinned size={22} className="mt-1 shrink-0 text-[#8b90a1]" />
                    <p>
                      {
                        address.address + ', ' + address.city + ', ' + address.state + ' - ' + address.pincode + ', ' + address.country
                      }
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-[18px] text-[#8b90a1]">
                    <Phone size={22} className="text-[#8b90a1]" />
                    {address.phone}
                  </div>

                </div>

                <div className="mt-5 flex items-center gap-8 border-t border-[#e5e7ef] pt-4">

                  {/* <button className="flex items-center gap-2.5 text-[17px] font-medium text-[#29bdf2]">
                      <Pencil size={20} />
                      Edit
                    </button> */}

                  <button className="flex items-center gap-2.5 text-[17px] font-medium text-[#e31845]"
                    onClick={() => handleDelete(address._id)}>
                    <Trash2 size={20} />
                    Delete
                  </button>

                </div>

              </div>

            ))
          }






        </div>
      </div>
    </main>
  );
}
