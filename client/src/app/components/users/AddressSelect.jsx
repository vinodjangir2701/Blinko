
"use client";

import { Search, X, MapPin, LocateFixed } from "lucide-react";
import { useEffect } from "react";
import { useState } from "react";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';


// const dummyLocations = [
//   {
//     name: "Nadi Ka Phatak",
//     address:
//       "Nadi Ka Phatak, Shankar Vihar Extension, Jamna Puri, Jaipur, Rajasthan, India",
//   },
//   {
//     name: "Nadi Katho Restaurant - Ring Road",
//     address:
//       "Nadi Katho Restaurant - Ring Road, Outer Ring Road, Surat, Gujarat, India",
//   },
//   {
//     name: "Nadi ka Phatak Benar Road",
//     address:
//       "Nadi ka Phatak Benar Road, Shankar Vihar Extension, Jaipur, Rajasthan, India",
//   },
//   {
//     name: "Nadi ka Fatak",
//     address:
//       "Nadi ka Fatak, Nadi Ka Phatak Road, Jaipur, Rajasthan, India",
//   },
//   {
//     name: "Nadi Ka Phatak Market",
//     address:
//       "Nadi Ka Phatak Market, Jaipur, Rajasthan, India",
//   },
// ];

export default function AddressSelect({ isOpen, onClose, onSelectLocation }) {

  console.log("onSelectLocation prop:", onSelectLocation);
  // (location)=> {setSelectedLocation(location)


  const [search, setSearch] = useState("");
  const handleClose = () => { setSearch(""); onClose?.(); };
  const [locations, setLocations] = useState([]);   // ye to yha list dikhane wali location h 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  useEffect(() => {

    if (!search.trim() || search.trim().length < 2) return;
    const controller = new AbortController();

    const timer = setTimeout(async () => {

      setLoading(true);
      try {
        setError("");

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_API_URL}api/location/search?q=${encodeURIComponent(search)}`,
          { signal: controller.signal }
        );
        const data = await response.json();
        if (!response.ok) { throw new Error(data.message || "Search failed"); }
        setLocations(data.locations || []);

      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unable to search locations");
          setLocations([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search]);

  const handleCurrentLocation = () => {

    if (!navigator.geolocation) {
      setLoading(false);
      setError("Geolocation is not supported.");
      return;
    }


    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          setLoading(true);
          const { latitude, longitude } = position.coords;
          const response = await fetch(
            `${process.env.NEXT_PUBLIC_BASE_API_URL}api/location/reverse-geocode?lat=${latitude}&lng=${longitude}`
          );

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.message);
          }

          console.log("Current Address:", data.location);

          const location = data.location;
          onSelectLocation(location);
          onClose?.()

        } catch (error) {
          setError(error.message || "Unable to get address");
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        setError(
          error.code === 1
            ? "Please allow location permission."
            : "Unable to detect your location."
        );
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/65 p-3 sm:p-5 **:"
      onClick={(e) => { if (e.target === e.currentTarget) handleClose() }}
    >
      

      <div className="flex max-h-[min(650px,90vh)] w-full max-w-[625px] flex-col overflow-hidden rounded-lg bg-white shadow-[0_20px_70px_rgba(0,0,0,0.25)]">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-6 py-5 sm:px-8">
          <h2 className="text-[22px] font-bold tracking-tight text-[#171717] sm:text-[25px]">
            Your Location
          </h2>

          <button
            onClick={handleClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-gray-800"
          >
            <X size={21} strokeWidth={2.5} />
          </button>
        </div>

        {/* Search Box */}
        <div className="shrink-0 border-b border-gray-100 px-5 py-5 sm:px-6">
          <div className="flex h-[62px] items-center gap-3 rounded-[9px] border border-sky-100 bg-[#f7f6fa] focus-within:bg-white px-5 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-sky-100 outline-4 outline-offset-2 outline-sky-100">
            <Search
              size={22}
              className="shrink-0 text-gray-500"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search a new address"
              className="h-full w-full bg-transparent text-[16px] font-medium text-gray-800 outline-none placeholder:font-normal placeholder:text-gray-400"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="shrink-0 text-gray-400 hover:text-gray-700"
              >
                <X size={19} />
              </button>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="min-h-[350px] flex-1 overflow-y-auto bg-white p-4 sm:p-5">

          {/* Default State */}
          {!search.trim() && (
            <>
              <div className="flex min-h-[85px] items-center justify-between gap-3 rounded-2xl border border-[#e4e5e9] bg-white px-4 py-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)] sm:px-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center text-[#64499f]">
                    <LocateFixed size={25} strokeWidth={2} />
                  </div>

                  <div>
                    <h3 className="text-[15px] font-bold text-[#64499f] sm:text-base">
                      Use My Current Location
                    </h3>
                    <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
                      Enable your current location for better services
                    </p>
                  </div>
                </div>

                <button className="shrink-0 rounded-lg border border-[#64499f] px-3 py-2 text-sm font-semibold text-[#64499f] transition hover:bg-[#f0fbff]"
                  onClick={handleCurrentLocation}
                >
                  {
                    loading ? " Loading..." : "Enable"
                  }

                </button>
              </div>

              {/* Location Illustration */}
              {
                loading

                  ?
                  <DotLottieReact
                    src="Loading 40 _ Paperplane.lottie"
                    loop
                    autoplay
                  />
                  :

                  <DotLottieReact
                    src="GPS Location Animation.lottie"
                    loop
                    autoplay
                  />

              }
            </>
          )}

          {/* Search Results */}
          {
            search.trim() &&
            (
              <div className="overflow-hidden rounded-2xl border border-[#e3e4e8] bg-white px-4 sm:px-5">
                {
                  locations.length > 0
                    ?
                    (
                      locations.map((location, index) => (
                        <button
                          key={location.id}
                          onClick={() => {
                            onSelectLocation(location);
                            onClose?.();
                          }}
                          className="flex w-full items-center gap-4 border-b border-dashed border-gray-200 py-5 text-left"
                        >
                          <MapPin size={24} className="shrink-0 text-gray-500" />

                          <div className="min-w-0">
                            <h3 className="font-bold text-gray-900">
                              {location.name}
                            </h3>

                            <p className="text-sm text-gray-500">
                              {location.address}
                            </p>
                          </div>
                        </button>

                      ))
                    )
                    :
                    (
                      <div className="py-12 text-center">
                        <MapPin
                          size={30}
                          className="mx-auto mb-3 text-gray-300"
                        />
                        <p className="text-sm font-medium text-gray-600">
                          No locations found
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          Try searching another area or pincode
                        </p>
                      </div>
                    )}
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
