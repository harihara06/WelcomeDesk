/* eslint-disable */
import React, { useState } from "react";
import DocIcon from "../../assets/images/DocumentsIcon.svg";
import { ChevronRight, ChevronLeft, Trash2, Check } from "lucide-react";
import { useFormContext } from "react-hook-form";

const Documents = ({ setCurrentStep, steps }) => {
  const { watch, setValue } = useFormContext();
  const files = watch("documentFiles") || {};
  const setFiles = (updater) => setValue("documentFiles", updater(files));
  const education = watch("education") || [];

  const handleFileChange = (key, file) => {
    setFiles((prev) => ({
      ...prev,
      [key]: file,
    }));
  };

  const renderFileInput = (label, key) => {
    const file = files[key];
    const isUploaded = !!file;

    return (
      <div className="inline-block">
        <div className="flex items-center gap-2">
          {/* FILE INPUT BUTTON */}
          <label className="inline-block">
            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                const selectedFile = e.target.files[0];
                if (selectedFile) {
                  handleFileChange(key, selectedFile);
                  e.target.value = null; // reset input
                }
              }}
            />

            <div
              className={`px-4 py-1.5 border rounded-md text-sm cursor-pointer
              ${
                isUploaded
                  ? "bg-green-100 text-green-700 border-green-400"
                  : "bg-[#F2F2F3] border-[#D1D5DB]"
              }`}
            >
              {isUploaded ? "Change File" : label}
            </div>
          </label>

          {/* 🗑 DELETE ICON (OUTSIDE LABEL) */}
          {isUploaded && (
            <span
              onClick={() => handleDeleteFile(key)}
              className="text-red-500 hover:text-red-700 cursor-pointer"
            >
              <Trash2 size={16} />
            </span>
          )}
        </div>

        {/* 📄 FILE NAME */}
        {isUploaded && (
          <div className="text-xs text-gray-600 mt-1 max-w-[150px] truncate">
            {file.name}
          </div>
        )}
      </div>
    );
  };

  const handleDeleteFile = (key) => {
    setFiles((prev) => {
      const updated = { ...prev };
      delete updated[key];
      return updated;
    });
  };

  const documents = education.map((item, idx) => ({
    education: `Education ${idx + 1}`,
    instituteName: item?.institute,
    major: item?.degree,
    yearOfPassing: item?.yearOfPassing,
  }));

  return (
    <div className="anim-fade-up w-[92%] md:w-[85%] lg:w-[70%] m-auto bg-white rounded-2xl border  border-gray-200  p-4 sm:p-7 mt-8! ">
      <div className="flex  mb-4">
        <img src={DocIcon} className="w-[2.6rem]" />
        <div className="ml-3">
          <div className="font-semibold text-[18px]">Documents</div>
          <div className="text-gray-400 font-extralight">
            Upload required documents (Max 5MB per file, PDF/JPG/PNG)
          </div>
        </div>
      </div>

      <div className="mb-6 overflow-x-auto">
        <div className="bg-[#559CAB] text-white px-4 py-4 rounded-t-md text-sm font-medium">
          KYC Documents
        </div>

        <table className="w-full min-w-[560px] text-sm">
          <tbody>
            {[
              "PAN Card",
              "Aadhaar Card",
              "Photo",
              "Bank Proof",
              "Passport Copy",
            ].map((item, idx) => (
              <tr key={idx} className="border-t border-[#D1D5DC]">
                <td className="p-4 w-1/3 border border-[#E5E7EB]">{item}</td>

                <td className="p-4 w-1/3 border border-[#E5E7EB] ">
                  {renderFileInput("Browse", item)}
                </td>

                <td className="p-4 border border-[#E5E7EB]">
                  {files[item] ? (
                    <span className="text-green-600 font-medium flex">
                      <Check className="text-green-600 mr-2 mt-1" size={16} />
                      <label> File uploaded successfully</label>
                    </span>
                  ) : (
                    <span className="text-gray-400">
                      Based on configuration
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mb-6 overflow-x-auto">
        <div className="bg-[#559CAB] text-white px-4 py-4 rounded-t-md text-sm font-medium">
          Attach Documents
        </div>

        <table className="w-full min-w-[560px] border border-[#E5E7EB] text-sm">
          <tbody>
            {documents.map((item, idx) => (
              <tr key={idx} className="border-t border-[#D1D5DC]">
                <td className="p-4 w-1/3 border border-[#E5E7EB]">
                  {" "}
                  {item?.education}
                  <div>({item?.instituteName})</div>
                </td>
                <td className="p-4 w-1/3 border border-[#E5E7EB]">
                  {renderFileInput("Browse", `education-${idx}`)}
                </td>
                <td className="p-4 text-gray-400 border border-[#E5E7EB]">
                  {item?.major}{" "}
                  <div>Year of Passing: {item?.yearOfPassing}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end mt-10">
        <button
          onClick={() => setCurrentStep((prev) => Math.max(prev - 1, 0))}
          className="px-6 py-2 bg-white rounded-xl border border-[#D1D5DC] text-[#1E899F] flex items-center text-base cursor-pointer"
        >
          <ChevronLeft size={18} className="text-[#1E899F]" /> Previous
        </button>

        <button
          onClick={() =>
            setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1))
          }
          className="px-6 py-2 bg-[#1E899F] text-white rounded-xl flex items-center ml-4 cursor-pointer"
        >
          Next Step <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default Documents;
