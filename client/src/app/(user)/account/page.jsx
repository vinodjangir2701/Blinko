
import { UserRound, Pencil, Mail, Phone, CalendarDays, } from "lucide-react";
import { getMe } from "@/api/server-api";
export const instant = false

export default async function AccountPage() {
  const { user } = await getMe();
  const labelClass = "mb-2.5 flex items-center gap-2 text-[17px] text-gray-500";
  const valueClass = "text-[18px] font-medium text-gray-900";

  return (
    <main className="">
       
      <div className="min-w-0 space-y-4">
        {/* Welcome Card */}
        <div className="rounded-md bg-white p-4 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-[24px] font-semibold text-gray-900">
                Hello, {user?.name.split(" ")[0]}!
              </h2>
              <p className="mt-2 text-[14px] text-gray-500">
                From your account dashboard, you can view your recent
                orders and manage your account details.
              </p>
            </div>

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#eaf9ff] text-[#29bdf2]">
              <UserRound size={30} />
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="overflow-hidden rounded-md bg-white p-4 sm:p-7">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-6">
            <div>
              <h2 className="text-[20px] font-semibold text-gray-900">
                Personal Information
              </h2>
              <p className="mt-1 text-[14px] text-gray-500">
                Your personal account details
              </p>
            </div>

            <button
              type="button"
              className="flex items-center gap-2 rounded-lg border border-[#29bdf2] px-4 py-2 text-[15px] font-semibold text-[#29bdf2] transition-colors hover:bg-[#29bdf2] hover:text-white"
            >
              <Pencil size={16} />
              Edit Profile
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 py-5 sm:grid-cols-2  not-[]:">

            {/* Full Name */}
            <div>
              <div className={labelClass}>
                <UserRound size={20} />
                Full Name
              </div>
              <p className={valueClass}>
                {user.name}
              </p>
            </div>

            {/* Email */}
            <div>
              <div className={labelClass}>
                <Mail size={16} />
                Email Address
              </div>
              <p className={valueClass}>
                {user.email}
              </p>
            </div>

            {/* Phone */}
            <div>
              <div className={labelClass}>
                <Phone size={16} />
                Phone Number
              </div>
              <p className={valueClass}>
                +91 98765 43210
              </p>
            </div>

            {/* Joined Date */}
            <div>
              <div className={labelClass}>
                <CalendarDays size={16} />
                Member Since
              </div>
              <p className={valueClass}>
                {new Date(`${user.createdAt}`).toLocaleDateString("en-US",
                  {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
              </p>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
