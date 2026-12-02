"use client";

import { axiosClient, notify } from "@/utils/helper";
import { FileSpreadsheet, FolderArchive, Upload } from "lucide-react";
import { useRef, useState } from "react";

export default function CsvBtn({ btntype }) {
  const csvRef = useRef(null);
  const zipRef = useRef(null);



  const [loading, setLoading] = useState(false);

  const apiCallFunction = async () => {
    const csvFile = csvRef.current?.files?.[0];
    const zipFile = zipRef.current?.files?.[0];


    if (!csvFile || !zipFile) {
      notify("Please select both CSV and ZIP files", false);
      return;
    }

    const payload = new FormData();
    payload.append("csvFile", csvFile);
    payload.append("zipFile", zipFile);

    try {
      setLoading(true);
      const response = await axiosClient.post(`/api/${btntype}/bulk-create`, payload);
      notify(`${btntype}s imported successfully`, true);

      if (response.data.success) {
        csvRef.current.value = "";
        zipRef.current.value = "";
      }
      window.location.reload();

    } catch (error) {
      notify(error.message, false);
    } finally {
      setLoading(false);
    }
  }


  return (
    <div className="flex items-center gap-2">
      <input
        ref={csvRef}
        type="file"
        accept=".csv"
        className="hidden"
      />

      <input
        ref={zipRef}
        type="file"
        accept=".zip"
        className="hidden"
      />

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => csvRef.current?.click()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border text-green-800 bg-green-50 border-green-600"
        >
          <FileSpreadsheet size={18} />
          Import CSV

        </button>

        <button
          type="button"
          onClick={() => zipRef.current?.click()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border text-amber-800 bg-amber-50 border-amber-600"
        >
          <FolderArchive size={18} />
          Images ZIP

        </button>

        <button
          type="button"
          onClick={apiCallFunction}
          disabled={loading}
          className="inline-flex capitalize items-center gap-2 rounded-lg bg-green-500 px-4 py-2 text-sm font-medium border text-white"
        >
          <Upload size={20} />
          {loading ? "uploading..." : `upload`}
        </button>
      </div>
    </div>
  );
}