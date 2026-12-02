"use client";

import { useEffect, useState } from "react";

export default function HeaderAlert() {
  const [timeLeft, setTimeLeft] = useState({
    days: 22,
    hours: 1,
    minutes: 45,
    seconds: 43,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;

          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;

            if (hours > 0) {
              hours--;
            } else if (days > 0) {
              days--;
              hours = 23;
            } else {
              return prev;
            }
          }
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    
<div className="w-full border-y border-[#8067b5] bg-[#64499f] text-white">

  <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-center gap-1 px-3 py-1 sm:flex-row sm:justify-between sm:gap-4 sm:px-5 lg:min-h-[44px] lg:py-0.5">

    {/* Offer Text */}
    <div className="flex items-center justify-center gap-2 text-center">

      <span className="text-[13px] font-medium leading-5 sm:text-[14px] lg:text-[16px]">
        FREE delivery & 40% Discount for next 3 orders!

        <span className="hidden sm:inline">
          {" "}Place your 1st order in.
        </span>
      </span>

      <span className="hidden text-xl font-black text-white/20 lg:inline">
        %
      </span>

    </div>

    {/* Countdown Timer */}
    <div className="flex items-center justify-center gap-3 sm:gap-4">

      <span className="hidden text-[13px] font-semibold text-white/75 md:inline lg:text-[14px]">
        Until the end of the sale:
      </span>

      {[
        { value: timeLeft.days, label: "days" },
        { value: timeLeft.hours, label: "hours" },
        { value: timeLeft.minutes, label: "minutes" },
        { value: timeLeft.seconds, label: "sec." },
      ].map((item) => (

        <div
          key={item.label}
          className="flex items-baseline gap-1"
        >
          <span className="text-[18px] font-bold tabular-nums sm:text-[15px] lg:text-[16px]">
            {String(item.value).padStart(2, "0")}
          </span>

          <span className="text-[11px] font-medium text-white/75 sm:text-[12px]">
            {item.label}
          </span>

        </div>

      ))}

    </div>

  </div>

</div>

  );
}