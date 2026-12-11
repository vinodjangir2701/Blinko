
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { LuChevronRight, LuMapPin, LuPhone, LuTruck, LuShieldCheck, LuCreditCard, LuBanknote, LuShoppingBag, LuArrowRight, LuCheck, LuPackage, LuPlus, } from "react-icons/lu";
import { axiosClient, notify } from "@/utils/helper";
import { deleteCart } from "@/Redux/features/cartSlice";
import { GrSecure } from "react-icons/gr";
import Spinner from "@/app/components/users/Spinner";
import { getProduct } from "@/api/apicall";
import { useRouter } from "next/navigation";
import { useRazorpay, RazorpayOrderOptions } from "react-razorpay";



export default function CheckoutPage() {

  const { error, isLoading, Razorpay } = useRazorpay();


  const router = useRouter();
  const dispatch = useDispatch();
  const { cartItems } = useSelector((store) => store.cart);
  const { user } = useSelector((store) => store.user);
  const [loading, setLoading] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState();
  const [selectedAddressId, setSelectedAddressId] = useState();
  const selectedAddress = user?.addresses?.find((address) => address._id == selectedAddressId);
  // Calculate totals
  const originalTotal = cartItems.reduce((total, item) => total + Number(item.originalPrice) * item.quantity, 0);
  const subtotal = cartItems.reduce((total, item) => total + Number(item.finalPrice) * item.quantity, 0);
  const shipping = 0;
  const discount = originalTotal - subtotal;
  const total = subtotal + shipping;

  useEffect(() => {
    if (cartItems.length > 0) {
      // eslint-disable-next-line
      setPlacedOrder(null)
    }
  }, [cartItems])


  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    const { meta } = await getProduct({ limit: "all" });
    const form = e.currentTarget;

    const payload = {
      shippingAddress:
      {
        type: selectedAddress?.type,
        phone: selectedAddress?.phone,
        address: selectedAddress?.address,
        landmark: selectedAddress?.landmark,
        city: selectedAddress?.city,
        state: selectedAddress?.state,
        pincode: selectedAddress?.pincode,
      },
      paymentMethod,
      ProductImgBaseUrl: meta.ProductImgBaseUrl,
    };

    if (!selectedAddress) return notify("Please select address", false);
    if (!paymentMethod) return notify("Please select payment method", false);

    setLoading(true);

    axiosClient.post("api/order/create", payload).then(
      async (res) => {

        const createOrderRes = res.data?.data;
        notify(res.data?.message, res.data?.success);

        if (createOrderRes.paymentMethod == "COD") {
          if (res.data?.success) {
            setPlacedOrder(res.data.data)
            dispatch(deleteCart());
            form?.reset?.();
            router.refresh();
          }
        }
         
        else {
          // createOrderRes = res.data?.data = order
          try {
            // 1. Create Razorpay Order
            const razorpayResponse = await axiosClient.post("/api/payment/create-order",{orderId: createOrderRes._id,});
            const razorpayOrderRes = razorpayResponse.data;    //success, message, razorpayOrder(amount, id, receipt, currency), key
            
            // 2. Open Razorpay Checkout
            const options = {
              key: razorpayOrderRes.key,
              amount: razorpayOrderRes.razorpayOrder.amount,
              currency: razorpayOrderRes.razorpayOrder.currency,
              name: "Blinko Company",
              description: "Order Payment",
              order_id: razorpayOrderRes.razorpayOrder.id,

              handler: async (response) => {
                try {
                  // 3. Verify Payment
                  const verifyResponse = await axiosClient.post("/api/payment/verify-payment",
                    {
                      orderId: createOrderRes._id,
                      razorpay_payment_id: response.razorpay_payment_id,
                      razorpay_order_id: response.razorpay_order_id,
                      razorpay_signature: response.razorpay_signature,
                    }
                  );

                  
                  if (verifyResponse.data.success) {
                    setPlacedOrder(verifyResponse.data?.order);
                    dispatch(deleteCart());
                    form?.reset?.();
                    router.refresh();
                  }

                } catch (error) {
                  console.error("Payment Verification Error:", error);
                  notify(error.response?.data?.message || "Payment verification failed", false);
                }
              },

              prefill: {
                name: user.name,
                email: user.email,
                contact: user.phone || "9549448840",
              },

              theme: {
                color: "#233a95",
              },
            };

            const razorpayInstance = new window.Razorpay(options);
            razorpayInstance.on("payment.failed", (response) => {
              console.log("Payment Failed:", response.error);
              notify("Payment failed. Please try again.", false);
            });
            razorpayInstance.open();

          } catch (error) {
            console.error("Razorpay Error:", error)
            notify(
              error.response?.data?.message ||
              "Unable to initiate payment",
              false
            );
          }
        }

      }
    ).catch(
      (err) => {
        notify(err.response?.data?.message || "Something went wrong", false);
      }
    ).finally(() => {
      setLoading(false);
    });

  };

  // Order Success
  if (placedOrder) {
    return (
      <main className="min-h-screen bg-[#f7f8fb] flex items-center justify-center px-4 py-16">

        <div className="w-full max-w-[550px] rounded-xl bg-white p-8 text-center shadow-sm border border-[#e5e7ef]">

          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
            <LuCheck size={45} className="text-green-600" />
          </div>

          <span className="text-xs font-bold uppercase tracking-widest text-green-600">
            Order Confirmed
          </span>

          <h1 className="mt-3 text-[28px] font-bold text-[#202435]">
            Order placed successfully
          </h1>

          <p className="mt-3 px-8 text-[15px] text-[#8b90a1]">
            Thank you for shopping with Blinko. Your order has
            been received successfully.
          </p>

          <div className="my-7 rounded-xl border border-[#e5e7ef] bg-[#f7f8fb] p-5">

            <p className="text-[13px] text-[#8b90a1]">
              Order ID
            </p>

            <p className="mt-1 break-all font-semibold text-[#233A95]">
              {placedOrder._id}
            </p>

            <p className="mt-4 text-[13px] text-[#8b90a1]">
              {placedOrder.originalTotal}
            </p>

            <p className="text-[25px] font-bold text-[#233A95]">
              ${Number(placedOrder.data?.finalTotal).toFixed(2)}
            </p>

          </div>

          <div className="flex flex-col gap-3">

            <Link
              href="/account/orders"
              className="flex items-center justify-center gap-2 rounded-full bg-[#233A95] px-7 py-3 font-semibold text-white transition hover:bg-[#29bdf2]"
            >
              Track Order
              <LuArrowRight size={18} />
            </Link>

            <Link
              href="/shop"
              className="flex items-center justify-center gap-2 rounded-full border border-[#e5e7ef] px-7 py-3 font-semibold text-[#202435] transition hover:border-[#233A95] hover:text-[#233A95]"
            >
              <LuShoppingBag size={18} />
              Continue Shopping
            </Link>

          </div>

        </div>

      </main>
    );
  }

  // Empty Cart
  if (!cartItems.length) {
    return (
      <main className="flex min-h-[65vh] flex-col items-center justify-center bg-[#f7f8fb] px-4 text-center">

        <LuShoppingBag
          size={65}
          className="mb-5 text-[#233A95]"
        />

        <h2 className="text-[25px] font-semibold text-[#202435]">
          Your Cart is Empty
        </h2>

        <p className="mt-2 text-[15px] text-[#8b90a1]">
          Add some products before proceeding to checkout.
        </p>

        <Link
          href="/shop"
          className="mt-6 rounded-full bg-[#233A95] px-7 py-3 font-semibold text-white hover:bg-[#29bdf2]"
        >
          Continue Shopping
        </Link>

      </main>
    );
  }

  if (loading) {
    return (
      <Spinner />
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f8fb80] pb-16 text-[#202435]">
      {/* Breadcrumb */}
      <div className="my-1 bg-white py-2">
        <div className="mx-auto flex w-full max-w-[1400px] items-center gap-2 px-4 text-[14px] uppercase text-[#8b90a1]">

          <Link href="/" className="hover:text-[#29bdf2]">
            Home
          </Link>

          <LuChevronRight size={15} />

          <Link href="/cart" className="hover:text-[#29bdf2]">
            Shopping Cart
          </Link>

          <LuChevronRight size={15} />

          <span className="text-[#202435]">
            Checkout
          </span>

        </div>
      </div>

      <div className="mx-auto mt-8 w-full max-w-[1400px] px-4">
        <form>
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_390px]">

            {/* LEFT SIDE */}
            <div className="space-y-6">
              {/* Delivery Information */}
              <section className="rounded-md bg-white p-5 sm:p-7">
                <div className="mb-6 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-[20px] font-semibold">
                      Delivery Information
                    </h2>
                    <p className="mt-1 text-[14px] text-[#8b90a1]">
                      Select your delivery address
                    </p>
                  </div>

                  <Link
                    href="/account/addresses"
                    className="flex shrink-0 items-center gap-2 rounded-md bg-[#233A95] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#29bdf2]"
                  >
                    <LuPlus size={16} />
                    Add Address
                  </Link>

                </div>

                {/* Address List */}
                <div className="space-y-3">
                  {user.addresses.map((address) => {

                    const isSelected = selectedAddressId === address._id;
                    return (
                      <label key={address._id} className={`flex cursor-pointer items-start gap-3 rounded-md border p-4 transition ${isSelected
                        ? "border-[#233A95] bg-[#f8f9ff]"
                        : "border-[#e5e7ef] hover:border-[#233A95]/50"
                        }`}
                      >
                        <input
                          type="radio"
                          name="deliveryAddress"
                          value={address._id}
                          checked={isSelected}
                          onChange={() => setSelectedAddressId(address._id)}
                          className="mt-1 h-4 w-4 accent-[#233A95]"
                        />

                        <div className="min-w-0 flex-1">
                          <div className="mb-2 flex flex-wrap items-center gap-2">
                            <span className="text-[15px] font-semibold text-[#202435]">
                              {address.type}
                            </span>

                            {address.isDefault && (
                              <span className="rounded-full bg-green-50 px-2.5 py-1 text-[12px] font-semibold text-green-600">
                                DEFAULT
                              </span>
                            )}

                            {isSelected && (
                              <span className="rounded-full bg-[#233A95]/10 px-2 py-0.5 text-[10px] font-semibold text-[#233A95]">
                                SELECTED
                              </span>
                            )}
                          </div>

                          <p className="text-sm font-semibold text-[#202435]">
                            {user.name}
                          </p>

                          <p className="mt-1 flex items-center gap-2 text-[16px] leading-6 text-[#8b90a1]">
                            {address.address}, {address.city},{" "} {address.state} - {address.pincode} - {<LuPhone size={15} />}{address.phone}
                          </p>
                        </div>

                        {isSelected && (<LuCheck size={20} className="shrink-0 text-[#233A95]" />)}
                      </label>
                    );
                  })}
                </div>

                {/* Selected Address Note */}
                {selectedAddress && (
                  <div className="mt-4 flex items-center gap-3 rounded-md bg-[#f0f3ff] p-3">
                    <LuMapPin
                      size={17}
                      className="shrink-0 text-[#233A95]"
                    />

                    <p className="text-xs text-[#667085]">
                      Delivering to{" "}
                      <span className="font-semibold text-[#233A95]">
                        {selectedAddress.type}
                      </span>
                    </p>
                  </div>
                )}
              </section>

              {/* Payment Method */}
              <section className="rounded-md bg-white p-5 sm:p-7">
                <div className="mb-6 flex items-center gap-3 pb-0">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f0f3ff]">
                    <LuCreditCard size={22} className="text-[#233A95]" />
                  </div>

                  <div>
                    <h2 className="text-[20px] font-semibold">
                      Payment Method
                    </h2>

                    <p className="text-[14px] text-[#8b90a1]">
                      Select your preferred payment option
                    </p>
                  </div>
                </div>

                {/* COD */}
                <label className={`flex cursor-pointer items-center gap-3 rounded-md border ${paymentMethod === "COD" ? 'border-[#233A95] bg-[#f8f9ff]' : 'border-[#e5e7ef] hover:border-[#233A95]/50'} mb-4  p-4`}>
                  <input
                    type="radio"
                    name="payment"
                    value="COD"
                    checked={paymentMethod === "COD"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="h-4 w-4 accent-[#233A95]"
                  />

                  <div className="flex-1">
                    <p className="font-semibold">
                      Cash on Delivery
                    </p>
                    <p className="mt-1 text-[15px] text-[#8b90a1]">
                      Pay when your order arrives.
                    </p>
                  </div>

                  <LuBanknote size={25} className="text-[#233A95]" />
                </label>

                {/* Online Payment */}
                <label className={`flex cursor-pointer items-center gap-3 rounded-md border ${paymentMethod === "Online" ? 'border-[#233A95] bg-[#f8f9ff]' : 'border-[#e5e7ef] hover:border-[#233A95]/50'}   p-4`}>
                  <input
                    type="radio"
                    name="payment"
                    value="Online"
                    checked={paymentMethod === "Online"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="h-4 w-4 accent-[#233A95]"
                  />

                  <div className="flex-1">
                    <p className="font-semibold">
                      Online Payment
                    </p>
                    <p className="mt-1 text-[15px] text-[#8b90a1]">
                      (UPI, Net Banking, Credit/Debit Cards, Wallets)
                    </p>
                  </div>

                  <LuCreditCard size={25} className="text-[#233A95]" />
                </label>

              </section>
            </div>

            {/* RIGHT SIDE */}
            <aside className="space-y-5">
              {/* Order Summary */}
              <section className="rounded-md bg-white p-5 sm:p-6">

                <h2 className="border-b border-[#e5e7ef] pb-4 text-[20px] font-semibold">
                  Your Order

                  <span className="ml-2 text-[16px] font-normal text-[#8b90a1]">
                    ({cartItems.length} Items)
                  </span>
                </h2>

                {/* Products */}
                <div className="max-h-[350px] space-y-4 overflow-y-auto py-5">

                  {cartItems.map((item) => (
                    <div
                      key={item._id}
                      className="flex items-center gap-3"
                    >

                      <div className="flex h-[65px] w-[65px] shrink-0 items-center justify-center rounded-md bg-[#f7f8fb] p-2">

                        <Image
                          src={item?.thumbnail}
                          alt={item.name}
                          width={60}
                          height={60}
                          unoptimized
                          className="h-full w-full object-contain"
                        />

                      </div>

                      <div className="min-w-0 flex-1">

                        <p className="line-clamp-1 text-[16px] font-medium">
                          {item.name}
                        </p>

                        <p className="mt-1 text-[14px] text-[#8b90a1]">
                          Qty: {item.quantity} × $
                          {Number(item.finalPrice).toFixed(2)}
                        </p>

                      </div>

                      <p className="shrink-0 text-[16px] font-semibold">
                        $
                        {(
                          item.finalPrice * item.quantity
                        ).toFixed(2)}
                      </p>

                    </div>
                  ))}

                </div>

                {/* Price Details */}
                <div className="space-y-4 border-t border-[#e5e7ef] py-5 text-[16px]">

                  <div className="flex justify-between">
                    <span className="text-[#8b90a1]">
                      Original Total
                    </span>

                    <span className="font-medium">
                      ${originalTotal.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#8b90a1]">
                      Subtotal
                    </span>

                    <span className="font-medium">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#8b90a1]">
                      Shipping
                    </span>

                    <span className="font-medium text-[#00a651]">
                      Free
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-[#8b90a1]">
                      Discount
                    </span>

                    <span className="font-medium text-[#e31845]">
                      -${discount.toFixed(2)}
                    </span>
                  </div>

                </div>

                {/* Final Total */}
                <div className="flex items-center justify-between border-t border-[#e5e7ef] py-5">

                  <span className="text-[17px] font-semibold">
                    Total
                  </span>

                  <span className="text-[18px] font-bold text-[#233A95]">
                    ${total.toFixed(2)}
                  </span>

                </div>

                {/* Place Order */}
                <button
                  type="submit"
                  onClick={handlePlaceOrder}
                  disabled={loading || !true}
                  className="flex h-[54px] w-full items-center justify-center gap-2 rounded-full bg-[#233A95] px-5 text-[18px] font-semibold text-white transition hover:bg-[#29bdf2] disabled:cursor-not-allowed disabled:opacity-60"
                >

                  {loading ? "Placing order..." : (
                    <>
                      Place Order
                      <LuArrowRight size={20} />
                    </>
                  )}

                </button>

                <p className=" flex items-center gap-3 justify-center mt-4 text-center text-[13px] text-[#8b90a1]">
                  <GrSecure /> Secure checkout · Safe and encrypted
                </p>

              </section>

              {/* Benefits */}
              <section className="space-y-5 rounded-md bg-white p-5">
                <div className="flex items-center gap-3">
                  <LuTruck size={25} className="shrink-0 text-[#233A95]" />
                  <div>
                    <p className="font-semibold text-[19px]">
                      Free Shipping
                    </p>
                    <p className="text-[15px] text-[#8b90a1]">
                      On eligible orders
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <LuShieldCheck size={25} className="shrink-0 text-[#233A95]" />
                  <div>
                    <p className="font-semibold text-[19px]">
                      Secure Checkout
                    </p>
                    <p className="text-[15px] text-[#8b90a1]">
                      Your information is protected
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <LuPackage size={25} className="shrink-0 text-[#233A95]" />
                  <div>
                    <p className="font-semibold text-[19px]">
                      Order Tracking
                    </p>
                    <p className="text-[15px] text-[#8b90a1]">
                      Track your order after purchase
                    </p>
                  </div>
                </div>
              </section>
            </aside>

          </div>
        </form>
      </div>
    </main>
  );
}
