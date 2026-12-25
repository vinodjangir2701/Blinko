"use client";
import Link from "next/link";
import { CirclePlus, SquarePen, Trash2 } from "lucide-react";
import { getColor } from "@/api/apicall";
import StatusBtn from "@/app/components/admin/StatusBtn";
import DeleteBtn from "@/app/components/admin/DeleteBtn";
import ConfirmDelete from "@/app/components/admin/ConfirmDelete";
import { useCallback, useEffect, useState } from "react";
import ColorProductView from "@/app/components/admin/ColorProductView";

export default function ColorPage() {

  const [colors, setColors] = useState([]);
  const [meta, setMeta] = useState({});


  const fetchColor = useCallback(async() => {
    try {
      const { colors, meta } = await getColor();
      setColors(colors);
      setMeta(meta);
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchColor();
  }, [fetchColor]);


  return (
    <div className="min-w-0 p-2 sm:p-4 lg:p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">
            Color
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your product colors
          </p>
        </div>

        <Link
          href="/admin/color/add"
          className="flex items-center gap-2 bg-[color:var(--prime-color)] text-white px-4 py-2 rounded-lg text-sm font-medium"
        >
          <CirclePlus size={18} />
          Add Color
        </Link>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              {
                ['preview', 'color', 'slug', 'color-Code', 'products', 'status', 'action'].map((item, i) => (
                  <th key={i} className="px-5 py-4 font-medium capitalize">{item}</th>
                ))
              }
            </tr>
          </thead>

          <tbody>
            {
              colors?.map((color) => (
                <tr key={color._id} className="border-t border-gray-200 text-left text-[18px]">
                  <td className='px-4 py-2'>
                    <div className="m-1 w-8 h-4.5 rounded-lg" style={{ backgroundColor: color.colorCode }}></div>
                  </td>
                  <td className='px-4 py-2'>
                    {color.name}
                  </td>
                  <td className='px-4 py-2'>
                    {color.slug}
                  </td>
                  <td className='px-4 py-2'>
                    {color.colorCode}
                  </td>
                  <td className='px-4 py-2'>

                    {color.productIds?.length} Products · <ColorProductView color={color} productIds={color.productIds} />

                  </td>
                  <td className='px-4 py-2'>
                    <div className='flex flex-wrap gap-2'>
                      <StatusBtn value={color.status} id={color._id} field="status" statustype={'color'} onChanged={fetchColor} />
                    </div>
                  </td>
                  <td className='px-4 py-2'>
                    <Link href={`/admin/color/edit/${color.slug}`}>
                      <button className='pr-4 cursor-pointer text-gray-500 hover:text-green-500'>
                        <SquarePen size={22} strokeWidth={2} />
                      </button>
                    </Link>
                    {/* <DeleteBtn id={color._id} deletetype={'color'} /> */}
                    <ConfirmDelete id={color._id} name={color.name} deletetype="color" onDeleted={fetchColor} />
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}