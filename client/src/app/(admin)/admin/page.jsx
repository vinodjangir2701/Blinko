
"use client";

import {
  IndianRupee,
  ShoppingBag,
  Users,
  Package,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  CalendarDays,
  Ellipsis,
  Clock,
  CheckCircle2,
  Truck,
  AlertTriangle,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const stats = [
  {
    title: "Total Revenue",
    value: "₹1,24,500",
    change: "12.5%",
    positive: true,
    icon: IndianRupee,
    color: "bg-blue-50 text-blue-600",
    data: [25, 35, 28, 48, 40, 58, 72],
  },
  {
    title: "Total Orders",
    value: "1,248",
    change: "8.2%",
    positive: true,
    icon: ShoppingBag,
    color: "bg-violet-50 text-violet-600",
    data: [30, 22, 40, 35, 52, 45, 65],
  },
  {
    title: "Total Customers",
    value: "856",
    change: "5.4%",
    positive: true,
    icon: Users,
    color: "bg-emerald-50 text-emerald-600",
    data: [20, 35, 30, 45, 38, 55, 62],
  },
  {
    title: "Total Products",
    value: "320",
    change: "2.1%",
    positive: false,
    icon: Package,
    color: "bg-orange-50 text-orange-600",
    data: [55, 48, 52, 40, 45, 35, 42],
  },
];

const salesData = [
  { day: "Mon", revenue: 4200, orders: 24 },
  { day: "Tue", revenue: 6100, orders: 35 },
  { day: "Wed", revenue: 4800, orders: 28 },
  { day: "Thu", revenue: 7800, orders: 42 },
  { day: "Fri", revenue: 6500, orders: 36 },
  { day: "Sat", revenue: 9200, orders: 54 },
  { day: "Sun", revenue: 8100, orders: 46 },
];

const orders = [
  {
    id: "#ORD-1024",
    customer: "Rahul Sharma",
    initials: "RS",
    date: "20 Oct, 2026",
    amount: "₹2,499",
    status: "Delivered",
  },
  {
    id: "#ORD-1025",
    customer: "Priya Singh",
    initials: "PS",
    date: "20 Oct, 2026",
    amount: "₹1,799",
    status: "Processing",
  },
  {
    id: "#ORD-1026",
    customer: "Amit Kumar",
    initials: "AK",
    date: "19 Oct, 2026",
    amount: "₹3,299",
    status: "Pending",
  },
  {
    id: "#ORD-1027",
    customer: "Neha Verma",
    initials: "NV",
    date: "19 Oct, 2026",
    amount: "₹999",
    status: "Shipped",
  },
];

const products = [
  {
    name: "Premium Sneakers",
    category: "Footwear",
    price: "₹2,499",
    sold: 124,
    stock: 42,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop",
  },
  {
    name: "Classic Backpack",
    category: "Accessories",
    price: "₹1,299",
    sold: 98,
    stock: 8,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=100&h=100&fit=crop",
  },
  {
    name: "Smart Watch",
    category: "Electronics",
    price: "₹3,999",
    sold: 76,
    stock: 0,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&h=100&fit=crop",
  },
];

function StatusBadge({ status }) {
  const styles = {
    Delivered: "bg-emerald-50 text-emerald-700",
    Processing: "bg-blue-50 text-blue-700",
    Pending: "bg-amber-50 text-amber-700",
    Shipped: "bg-violet-50 text-violet-700",
  };

  const icons = {
    Delivered: CheckCircle2,
    Processing: Clock,
    Pending: Clock,
    Shipped: Truck,
  };

  const Icon = icons[status] || Clock;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
        styles[status] || "bg-gray-100 text-gray-600"
      }`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
}

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#f8f9fc] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Dashboard
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Welcome back! Here&apos;s what&apos;s happening with your store.
            </p>
          </div>

          <button className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50">
            <CalendarDays size={17} />
            Last 7 days
          </button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}
                  >
                    <Icon size={21} />
                  </div>

                  <button
                    aria-label={`${item.title} options`}
                    className="rounded-lg p-2 text-gray-400 hover:bg-gray-50"
                  >
                    <Ellipsis size={20} />
                  </button>
                </div>

                <p className="mt-5 text-sm font-medium text-gray-500">
                  {item.title}
                </p>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                    {item.value}
                  </h2>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
                      item.positive
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {item.positive ? (
                      <ArrowUpRight size={14} />
                    ) : (
                      <ArrowDownRight size={14} />
                    )}
                    {item.change}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-gray-400">
                    vs. last month
                  </span>

                  <div className="flex h-8 items-end gap-1">
                    {item.data.map((height, index) => (
                      <div
                        key={index}
                        className={`w-1.5 rounded-t-sm ${
                          item.positive ? "bg-blue-300" : "bg-orange-300"
                        }`}
                        style={{ height: `${height * 0.4}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sales Chart + Order Overview */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

          {/* Sales Analytics */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Sales Analytics
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Track your revenue over the last 7 days.
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                Revenue
              </div>
            </div>

            <div className="mt-7 h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={salesData}
                  margin={{ top: 10, right: 5, left: -15, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="revenueGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#5B7CFA"
                        stopOpacity={0.25}
                      />
                      <stop
                        offset="100%"
                        stopColor="#5B7CFA"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    stroke="#eef0f5"
                    strokeDasharray="4 4"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#9ca3af", fontSize: 12 }}
                    dy={10}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#9ca3af", fontSize: 12 }}
                    tickFormatter={(value) => `₹${value / 1000}k`}
                  />

                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #eee",
                      boxShadow: "0 4px 15px rgba(0,0,0,0.06)",
                    }}
                    formatter={(value) => [
                      `₹${Number(value).toLocaleString("en-IN")}`,
                      "Revenue",
                    ]}
                  />

                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#5B7CFA"
                    strokeWidth={3}
                    fill="url(#revenueGradient)"
                    activeDot={{ r: 5, fill: "#5B7CFA" }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-4 text-sm">
              <TrendingUp size={17} className="text-emerald-500" />
              <span className="font-semibold text-emerald-600">12.8%</span>
              <span className="text-gray-500">
                increase compared to last week
              </span>
            </div>
          </div>

          {/* Order Overview */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Order Overview
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Current order distribution
              </p>
            </div>

            <div className="mt-6 space-y-6">
              {[
                {
                  label: "Pending Orders",
                  count: 24,
                  percent: "19%",
                  width: "19%",
                  color: "bg-amber-400",
                  icon: Clock,
                  iconColor: "text-amber-500 bg-amber-50",
                },
                {
                  label: "Processing",
                  count: 36,
                  percent: "29%",
                  width: "29%",
                  color: "bg-blue-500",
                  icon: Package,
                  iconColor: "text-blue-500 bg-blue-50",
                },
                {
                  label: "Shipped",
                  count: 28,
                  percent: "23%",
                  width: "23%",
                  color: "bg-violet-500",
                  icon: Truck,
                  iconColor: "text-violet-500 bg-violet-50",
                },
                {
                  label: "Delivered",
                  count: 36,
                  percent: "29%",
                  width: "29%",
                  color: "bg-emerald-500",
                  icon: CheckCircle2,
                  iconColor: "text-emerald-500 bg-emerald-50",
                },
              ].map((order) => {
                const Icon = order.icon;

                return (
                  <div key={order.label}>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`rounded-lg p-2 ${order.iconColor}`}
                        >
                          <Icon size={17} />
                        </div>

                        <span className="text-sm font-medium text-gray-700">
                          {order.label}
                        </span>
                      </div>

                      <span className="text-sm font-semibold text-gray-900">
                        {order.count}
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                      <div
                        className={`h-full rounded-full ${order.color}`}
                        style={{ width: order.width }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <button className="mt-7 w-full rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50">
              View All Orders
            </button>
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Recent Orders
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Latest transactions from your store.
              </p>
            </div>

            <button className="inline-flex items-center gap-2 self-start rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 sm:self-auto">
              View All
              <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead>
                <tr className="border-y border-gray-100 bg-gray-50/70">
                  {[
                    "Order ID",
                    "Customer",
                    "Date",
                    "Amount",
                    "Status",
                    "Action",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="transition hover:bg-gray-50/70"
                  >
                    <td className="px-6 py-4 text-sm font-semibold text-blue-600">
                      {order.id}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-xs font-semibold text-blue-600">
                          {order.initials}
                        </div>
                        <span className="whitespace-nowrap text-sm font-medium text-gray-800">
                          {order.customer}
                        </span>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                      {order.date}
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-gray-900">
                      {order.amount}
                    </td>

                    <td className="px-6 py-4">
                      <StatusBadge status={order.status} />
                    </td>

                    <td className="px-6 py-4">
                      <button
                        aria-label={`View ${order.id}`}
                        className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                      >
                        <ArrowUpRight size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Best Selling Products + Inventory */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

          {/* Top Products */}
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="flex items-center justify-between p-5 sm:p-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Top Selling Products
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Your best performing products.
                </p>
              </div>

              <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">
                View All
              </button>
            </div>

            <div className="divide-y divide-gray-100 px-5 sm:px-6">
              {products.map((product, index) => (
                <div
                  key={product.name}
                  className="flex items-center gap-3 py-4"
                >
                  <span className="w-5 text-sm font-semibold text-gray-400">
                    {index + 1}.
                  </span>

                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-14 w-14 rounded-xl border border-gray-100 object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-semibold text-gray-900">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      {product.category}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">
                      {product.price}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {product.sold} sold
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Inventory Alerts */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Inventory Alerts
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Products that need your attention.
                </p>
              </div>

              <div className="rounded-xl bg-orange-50 p-2.5 text-orange-600">
                <AlertTriangle size={20} />
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {products
                .filter((product) => product.stock <= 10)
                .map((product) => (
                  <div
                    key={product.name}
                    className="flex items-center gap-3 rounded-xl border border-gray-100 p-3"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-12 w-12 rounded-lg object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-gray-800">
                        {product.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {product.stock === 0
                          ? "This product is out of stock"
                          : `Only ${product.stock} items remaining`}
                      </p>
                    </div>

                    <span
                      className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${
                        product.stock === 0
                          ? "bg-red-50 text-red-600"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {product.stock === 0 ? "Out of stock" : "Low stock"}
                    </span>
                  </div>
                ))}
            </div>

            <button className="mt-5 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
              Manage Inventory
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
