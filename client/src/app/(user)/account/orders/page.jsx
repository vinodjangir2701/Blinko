
"use client";

import Link from "next/link";
import Image from "next/image";
import { Eye, Truck, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { axiosClient } from "@/utils/helper";
import Spinner from "@/app/components/users/Spinner";

const statusConfig = {
  placed: {
    label: "Order Placed",
    style: "bg-orange-50 text-orange-600",
  },
  confirmed: {
    label: "Confirmed",
    style: "bg-blue-50 text-blue-600",
  },
  shipped: {
    label: "In Transit",
    style: "bg-indigo-50 text-indigo-600",
  },
  delivered: {
    label: "Delivered",
    style: "bg-green-50 text-green-600",
  },
  cancelled: {
    label: "Cancelled",
    style: "bg-red-50 text-red-600",
  },
};

const formatPrice = (n) =>
  `₹${Number(n || 0).toLocaleString("en-IN")}`;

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

        setOrders(
          [...list].sort(
            (a, b) =>
              new Date(b.createdAt) - new Date(a.createdAt)
          )
        );
      } catch (err) {
        console.log(err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllOrders();
  }, []);


  const deleteOrderHandel = async (orderId) => {

    console.log("Deleting order with ID:", orderId);
    
    try {
      const res = await axiosClient.delete(`api/order/delete/${orderId}`);  
      if(res.data?.success) {
        setOrders((prevOrders) =>
          prevOrders.filter((order) => order._id !== orderId)
        );
      }
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  return (

    <main>
      <div className="rounded-md bg-white p-4 sm:p-8">
        {/* Orders Header */}
        <div className="mb-5 border-b border-[#e5e7ef] pb-4 sm:mb-7 sm:pb-5">
          <h2 className="text-[21px] font-semibold sm:text-[23px]">
            Orders History
          </h2>

          <p className="mt-1 text-[13px] text-[#8b90a1] sm:text-[14px]">
            View and manage your recent orders
          </p>
        </div>

        {/* Loading */}
        {loading && <Spinner text="Loading orders..." />}

        {/* Empty Orders */}
        {!loading && orders.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center sm:py-16">

            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#f2f5ff] text-[#233A95]">
              <ShoppingBag size={28} />
            </div>

            <h3 className="text-[18px] font-semibold text-[#202435]">
              No orders yet
            </h3>

            <p className="mt-2 text-[14px] text-[#8b90a1]">
              आपने अभी तक कोई order नहीं किया
            </p>

            <Link
              href="/shop"
              className="mt-5 rounded-full bg-[#233A95] px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-[#192c78]"
            >
              Start Shopping
            </Link>

          </div>
        )}

        {/* Order List */}
        {!loading && orders.length > 0 && (
          <div className="space-y-4 sm:space-y-5">

            {orders.map((order) => {
              const status = statusConfig[order.orderStatus] ?? {
                label: order.orderStatus,
                style: "bg-gray-100 text-gray-600",
              };
              const totalQty = order.items.reduce(
                (sum, item) => sum + Number(item.quantity || 0),
                0
              );
              const addr = order.shippingAddress;

              return (
                <div
                  key={order._id}
                  className="overflow-hidden rounded-lg border border-[#e5e7ef] bg-white"
                >

                  {/* Order Header */}
                  <div className="border-b border-[#e5e7ef] bg-[#fafbfc] px-3 py-4 sm:px-5">

                    <div className="flex justify-between gap-3 ">

                      {/* Order Information */}
                      <div className="grid grid-cols-2 gap-x-3 gap-y-3 sm:grid-cols-3 sm:gap-5 lg:flex lg:flex-wrap lg:items-center lg:gap-x-10">

                        <div className="min-w-0">
                          <p className="text-[12px] text-[#8b90a1] sm:text-[13px]">
                            Order ID
                          </p>

                          <p className="mt-1 truncate text-[14px] font-semibold text-[#202435] sm:text-[15px]">
                            #{order.payment.razorpay_OrderId?.split("_").pop() || order._id}
                          </p>
                        </div>

                        <div>
                          <p className="text-[12px] text-[#8b90a1] sm:text-[13px]">
                            Order Date
                          </p>

                          <p className="mt-1 text-[14px] font-medium text-[#202435] sm:text-[15px]">
                            {formatDate(order.createdAt)}
                          </p>
                        </div>

                        <div className="col-span-2 sm:col-span-1">
                          <p className="text-[12px] text-[#8b90a1] sm:text-[13px]">
                            Payment
                          </p>

                          <p className="mt-1 text-[14px] font-medium capitalize text-[#202435] sm:text-[15px]">
                            {order.paymentMethod} · {order.paymentStatus}
                          </p>
                        </div>

                      </div>

                      {/* Status */}
                      <div className="flex items-center justify-between border-t border-[#e5e7ef] pt-3 sm:justify-end sm:border-0 sm:pt-0">

                        <span className="text-[13px] text-[#8b90a1] sm:hidden">
                          Order Status
                        </span>

                        <span
                          className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[13px] font-semibold sm:px-5 sm:py-2 sm:text-[14px] bg-white ${status.style}`}
                        >
                          {status.label}
                        </span>

                      </div>

                    </div>
                  </div>

                  {/* Products */}
                  <div className="divide-y divide-[#e5e7ef] px-3 sm:px-5">

                    {order.items.map((item, index) => (
                      <div
                        key={index}
                        className="flex min-w-0 items-center gap-3 py-4 sm:gap-4 sm:py-5"
                      >

                        {/* Product Image */}
                        {item.thumbnail ? (
                          <Image
                            src={item.thumbnail}
                            alt={item.name}
                            className="h-[72px] w-[72px] shrink-0 rounded-lg border border-[#e5e7ef] bg-[#f7f8fb] object-contain p-1.5 sm:h-[85px] sm:w-[85px]"
                            width={85}
                            height={85}
                            unoptimized
                          />
                        ) : (
                          <div className="h-[72px] w-[72px] shrink-0 rounded-lg border border-[#e5e7ef] bg-[#f7f8fb] sm:h-[85px] sm:w-[85px]" />
                        )}

                        {/* Product Details */}
                        <div className="min-w-0 flex-1">

                          <h3 className="line-clamp-2 text-[14.5px] font-medium leading-5 text-[#202435] sm:text-[16px] sm:leading-6">
                            {item.name}
                          </h3>

                          <p className="mt-1 text-[13px] text-[#8b90a1] sm:text-[14px]">
                            Qty: {item.quantity} × {formatPrice(item.finalPrice)}
                          </p>

                        </div>

                        {/* Product Price */}
                        <div className="shrink-0 text-right">

                          <p className="text-[15px] font-semibold text-[#202435] sm:text-[17px]">
                            {formatPrice(item.finalPrice * item.quantity)}
                          </p>

                          {item.originalPrice > item.finalPrice && (
                            <p className="mt-1 text-[12px] text-[#a5a9b5] line-through sm:text-[13px]">
                              {formatPrice(item.originalPrice * item.quantity)}
                            </p>
                          )}

                        </div>

                      </div>
                    ))}

                  </div>

                  {/* Order Footer */}
                  <div className="border-t border-[#e5e7ef] px-3 py-4 sm:px-5">

                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                      {/* Total & Address */}
                      <div className="min-w-0">

                        <p className="text-[13px] text-[#8b90a1] sm:text-[14px]">
                          Total ({totalQty} {totalQty === 1 ? "item" : "items"})
                        </p>

                        <p className="mt-1 text-[20px] font-bold text-[#202435] sm:text-[22px]">
                          {formatPrice(order.finalTotal)}
                        </p>

                        <p className="mt-1 break-words text-[12px] leading-5 text-[#8b90a1] sm:text-[13px]">
                          {addr?.type} · {addr?.city}, {addr?.state} - {addr?.pincode}
                        </p>

                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-end">

                        {order.orderStatus === "shipped" && (
                          <button
                            type="button"
                            className="flex items-center justify-center gap-1.5 rounded-lg bg-[#29bdf2] px-3 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#159fd1] sm:px-4 sm:text-[14px]"
                          >
                            <Truck size={16} />
                            Track Order
                          </button>
                        )}

                        {order.orderStatus === "delivered" && (
                          <button
                            type="button"
                            className="rounded-lg border border-[#e5e7ef] px-3 py-2.5 text-[13px] font-semibold text-[#202435] transition hover:border-[#29bdf2] hover:text-[#29bdf2] sm:px-4 sm:text-[14px]"
                          >
                            Buy Again
                          </button>
                        )}

                        {(order.orderStatus === "placed" ||
                          order.orderStatus === "confirmed") && (
                            <button
                              onClick = {() => deleteOrderHandel(order._id)}
                              type="button"
                              className="rounded-lg border border-red-200 px-3 py-2.5 text-[13px] font-semibold text-red-500 transition hover:bg-red-50 sm:px-4 sm:text-[14px]"
                            >
                              Cancel Order
                            </button>
                          )}

                        <button
                          type="button"
                          className="flex items-center justify-center gap-1.5 rounded-lg border border-[#e5e7ef] px-3 py-2.5 text-[13px] font-semibold text-[#202435] transition hover:border-[#29bdf2] hover:text-[#29bdf2] sm:px-4 sm:text-[14px]"
                        >
                          <Eye size={16} />
                          View Details
                        </button>

                      </div>

                    </div>
                  </div>

                </div>
              );
            })}

          </div>
        )}

        {/* Continue Shopping */}
        {!loading && (
          <div className="mt-5 flex flex-col gap-4 rounded-lg border border-[#d8f3ff] bg-[#f4fbff] p-4 sm:mt-7 sm:flex-row sm:items-center sm:justify-between sm:p-5">

            <div>
              <h3 className="text-[17px] font-semibold text-[#202435] sm:text-[18px]">
                Looking for something else?
              </h3>

              <p className="mt-1 text-[13px] text-[#8b90a1] sm:text-[13px]">
                Explore more products from our store.
              </p>
            </div>

            <Link
              href="/shop"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#29bdf2] px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#159fd1] sm:w-auto sm:py-2.5"
            >
              <ShoppingBag size={17} />
              Continue Shopping
            </Link>

          </div>
        )}
      </div>

    </main>
  );
}
