import React, { useState } from "react";
import { CircleCheckBig, ChevronLeft, Pencil } from "lucide-react";
import useAppStore from "../../store/useAppStore";

const Review = ({ setCurrentStep }) => {
  const [isChecked, setIsChecked] = useState(false);
  const personalDetails = {
    name: "John doe",
    gender: "Male",
    bloodGroup: "O+",
    pan: "EG177288222",
  };

  const bankDetails = {
    accountHolder: "John doe",
    bankName: "HDFC Bank",
    ifsc: "HDFC0000121",
  };
  const handleSuccessModal = useAppStore(state => state.handleSuccessModal);

  return (
    <div className="w-[70%] m-auto bg-white rounded-2xl border  border-gray-200  p-7 mt-63!">
      <div className="flex items-start gap-3 mb-6 justify-between">
        <div className="flex gap-3">
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#E6F4F1] text-[#2C8C7C]">
            ✓
          </div>

          <div>
            <h2 className="text-lg font-semibold">Review</h2>
            <p className="text-sm text-gray-500 max-w-xl">
              Please review all the information you've entered. You can navigate
              to previous steps using the buttons below to make any changes.
            </p>
          </div>
        </div>
        <div
          className="rounded-xl border border-[#D1D5DC] p-2 text-gray-400 flex items-center gap-1 cursor-pointer text-[15px]"
          onClick={() => setCurrentStep(prev => Math.max(prev - 8, 0))}
        >
          <Pencil size={14} className="text-gray-400" />
          Edit
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-5 mb-4">
        <h3 className="font-medium mb-3">Personal Details</h3>

        <div className="grid grid-cols-2 gap-y-2 text-sm">
          <div className="text-gray-500">Name:</div>
          <div>{personalDetails.name}</div>

          <div className="text-gray-500">Gender:</div>
          <div>{personalDetails.gender}</div>

          <div className="text-gray-500">Blood Group:</div>
          <div>{personalDetails.bloodGroup}</div>

          <div className="text-gray-500">PAN:</div>
          <div>{personalDetails.pan}</div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-5 mb-6">
        <h3 className="font-medium mb-3">Bank Details</h3>

        <div className="grid grid-cols-2 gap-y-2 text-sm">
          <div className="text-gray-500">Account Holder:</div>
          <div>{bankDetails.accountHolder}</div>

          <div className="text-gray-500">Bank Name:</div>
          <div>{bankDetails.bankName}</div>

          <div className="text-gray-500">IFSC Code:</div>
          <div>{bankDetails.ifsc}</div>
        </div>
      </div>

      <div className="border border-[#F4D27A] bg-[#FFF8E6] rounded-lg p-4 mb-6">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => setIsChecked(!isChecked)}
            className="mt-1"
          />

          <div>
            <div className="font-medium text-sm mb-1">Declaration</div>
            <p className="text-sm text-gray-600">
              I hereby declare that all the information provided by me in this
              form is true, complete and correct to the best of my knowledge and
              belief. I understand that any false information or
              misrepresentation may result in the rejection of my application or
              termination of employment.
            </p>
          </div>
        </label>
      </div>

      <div className="flex justify-end mt-10">
        <button
          onClick={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
          className="px-6 py-2 bg-white rounded-xl border border-[#D1D5DC] text-[#1E899F] flex items-center text-base cursor-pointer"
        >
          <ChevronLeft size={18} className="text-[#1E899F]" /> Previous
        </button>

        <button
          onClick={() => handleSuccessModal(true)}
          className="px-6 py-2 bg-[#1E899F] text-white rounded-xl flex items-center ml-4 cursor-pointer"
        >
          Submit Application <CircleCheckBig size={18} className="ml-2" />
        </button>
      </div>
      {/* {toggleModal && <SuccessModal visible={toggleModal} />} */}
    </div>
  );
};

export default Review;
