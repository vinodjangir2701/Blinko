"use client"
import { Upload } from 'lucide-react';

import React, { useRef, useState } from 'react'
import { FileUpload } from 'primereact/fileupload';
import { createPortal } from 'react-dom';
import { axiosClient, notify } from '@/utils/helper';

 
        

export default function UploadFile({btntype}) {
  


  const [openModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef();


  const fileUploder = async (event) => {
    const files = event.files
    const csvFile = files.find((file) => file.name.endsWith(".csv"));
    const zipFile = files.find((file) => file.name.endsWith(".zip"));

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
      if (response) notify(`${btntype}s imported successfully`, true);


      window.location.reload();

    } catch (error) {
      notify(error.message, false);
    } finally {
      setLoading(false);
    }
  }


  return (
    <>
      <button
      onClick={() => setOpenModal(true)}
      className="inline-flex capitalize items-center gap-2 rounded-lg bg-green-500 px-4 py-2 text-sm font-medium border text-white">
        <Upload size={20} /> Upload
      </button>

      {openModal &&
        createPortal(
          <div className="fixed inset-0 z-[99] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={() => setOpenModal(false)}>
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Product details"
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-xl flex-col overflow-y-auto rounded-2xl bg-white p-3 shadow-2xl sm:p-5"
            >
              <div>
                <FileUpload
                  ref={fileRef}
                  name="demo[]"
                  url={'/api/upload'}
                  multiple
                  type="file"
                  accept=".zip, .csv"
                  maxFileSize={10000000}
                  customUpload
                  uploadHandler={fileUploder}
                  emptyTemplate={<p className="m-0">Drag and drop .csv and .zip files to here to upload.</p>} />
                  
              </div>
              
            </div>
          </div>
          ,
          document.body
        )}
    </>
  )
}
