"use client";

import Link from "next/link";
import Image from "next/image";
import { Eye, Truck, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { axiosClient } from "@/utils/helper";
import Spinner from "@/app/components/users/Spinner";

// orderStatus की value → दिखने वाला नाम और रंग
const statusConfig = {
  placed:    { label: "Order Placed", style: "bg-orange-50 text-orange-600" },
  confirmed: { label: "Confirmed",    style: "bg-blue-50 text-blue-600" },
  shipped:   { label: "In Transit",   style: "bg-indigo-50 text-indigo-600" },
  delivered: { label: "Delivered",    style: "bg-green-50 text-green-600" },
  cancelled: { label: "Cancelled",    style: "bg-red-50 text-red-600" },
};

const formatPrice = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllOrders = async () => {
      try {
        const res = await axiosClient.get("api/order/read");
        const list = res.data?.data || [];
        // सबसे नया order सबसे ऊपर
        setOrders([...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
      } catch (err) {
        console.log(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchAllOrders();
  }, []);

  return (
    <main>
      <div className="rounded-md bg-white p-8 sm:p-8">

        {/* Orders Header */}
        <div className="mb-7">
          <h2 className="text-[21px] font-semibold text-[#202435]">Orders History</h2>
        </div>

        {/* Loading */}
        {loading && <Spinner text="Loading orders..." />}

        {/* खाली */}
        {!loading && orders.length === 0 && (
          <p className="py-10 text-center text-gray-500">आपने अभी तक कोई order नहीं किया</p>
        )}

        {/* Order List */}
        <div className="space-y-4">
          {orders.map((order) => {
            const status = statusConfig[order.orderStatus] ?? {
              label: order.orderStatus,
              style: "bg-gray-100 text-gray-600",
            };
            const totalQty = order.items.reduce((sum, i) => sum + i.quantity, 0);
            const addr = order.shippingAddress;

            return (
              <div key={order._id} className="overflow-hidden rounded-md border border-gray-200">

                {/* Order Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-4 py-4 sm:px-5">
                  <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
                    <div>
                      <p className="text-[15px] text-gray-500">Order ID</p>
                      <p className="mt-1 text-[16px] font-semibold text-gray-900">
                        #{order._id.slice(-8).toUpperCase()}
                      </p>
                    </div>

                    <div>
                      <p className="text-[15px] text-gray-500">Order Date</p>
                      <p className="mt-1 text-[16px] font-medium text-gray-800">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>

                    <div>
                      <p className="text-[15px] text-gray-500">Payment</p>
                      <p className="mt-1 text-[16px] font-medium capitalize text-gray-800">
                        {order.paymentMethod} · {order.paymentStatus}
                      </p>
                    </div>
                  </div>

                  <span className={`rounded-full px-6 py-1.5 text-[16px] font-semibold ${status.style}`}>
                    {status.label}
                  </span>
                </div>

                {/* Products */}
                <div className="divide-y divide-gray-100 px-4 sm:px-5">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex flex-wrap items-center gap-6 py-4">
                      {item.thumbnail ? (
                        <Image
                          src={item.thumbnail}
                          alt={item.name}
                          className="h-[76px] w-[76px] shrink-0 rounded-lg border border-gray-100 bg-gray-50 object-cover"
                          width={76}
                          height={76}
                          unoptimized
                        />
                      ) : (
                        <div className="h-[76px] w-[76px] shrink-0 rounded-lg border border-gray-100 bg-gray-50" />
                      )}

                      <div className="min-w-0 flex-1">
                        <h3 className="text-[17.5px] font-medium text-black">{item.name}</h3>
                        <p className="mt-1 text-[16px] text-gray-500">
                          Qty: {item.quantity} × {formatPrice(item.finalPrice)}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-[18px] font-semibold text-gray-900">
                          {formatPrice(item.finalPrice * item.quantity)}
                        </p>
                        {item.originalPrice > item.finalPrice && (
                          <p className="text-[14px] text-gray-400 line-through">
                            {formatPrice(item.originalPrice * item.quantity)}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 px-4 py-4 sm:px-5">
                  <div>
                    <p className="text-[16px] text-gray-500">
                      Total ({totalQty} {totalQty === 1 ? "item" : "items"})
                    </p>
                    <p className="mt-1 text-[19px] font-bold text-gray-900">
                      {formatPrice(order.finalTotal)}
                    </p>
                    <p className="mt-1 text-[14px] text-gray-500">
                      {addr?.type} · {addr?.city}, {addr?.state} - {addr?.pincode}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {order.orderStatus === "shipped" && (
                      <button
                        type="button"
                        className="flex items-center gap-2 rounded-lg bg-[#29bdf2] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#159fd1]"
                      >
                        <Truck size={16} />
                        Track Order
                      </button>
                    )}

                    {order.orderStatus === "delivered" && (
                      <button
                        type="button"
                        className="rounded-lg border border-gray-200 px-4 py-2.5 text-[16px] font-semibold text-gray-700 transition-colors hover:border-[#29bdf2] hover:text-[#29bdf2]"
                      >
                        Buy Again
                      </button>
                    )}

                    {(order.orderStatus === "placed" || order.orderStatus === "confirmed") && (
                      <button
                        type="button"
                        className="rounded-lg border border-red-200 px-4 py-2.5 text-[16px] font-semibold text-red-500 transition-colors hover:bg-red-50"
                      >
                        Cancel Order
                      </button>
                    )}

                    <button
                      type="button"
                      className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-[16px] font-semibold text-gray-700 transition-colors hover:border-[#29bdf2] hover:text-[#29bdf2]"
                    >
                      <Eye size={16} />
                      View Details
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Continue Shopping */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-md border border-[#d8f3ff] bg-[#f4fbff] p-5">
          <div>
            <h3 className="text-[18px] font-semibold text-gray-900">Looking for something else?</h3>
            <p className="mt-1 text-[13px] text-gray-500">Explore more products from our store.</p>
          </div>

          <Link
            href="/shop"
            className="flex items-center gap-2 rounded-full bg-[#29bdf2] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#159fd1]"
          >
            <ShoppingBag size={17} />
            Continue Shopping
          </Link>
        </div>

      </div>
    </main>
  );
}