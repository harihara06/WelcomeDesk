import React from "react";
import { useForm } from "react-hook-form";
import BankIcon from "../../assets/images/BankDetails.svg";
import AntdInput from "../../components/Forms/AntdInput";
import { ChevronRight, ChevronLeft } from "lucide-react";

const BankDetails = ({ setCurrentStep, steps }) => {
  const { control, handleSubmit } = useForm();
  const onSubmit = () => {};
  return (
    <div className="w-[70%] m-auto bg-white rounded-2xl border  border-gray-200  p-7  mt-63!">
      <div className="flex ">
        <img src={BankIcon} className="w-[2.6rem]" />
        <div className="ml-3">
          <div className="font-semibold text-[18px]">Bank Details</div>
          <div className="text-gray-400 font-extralight">
            Provide your bank account details for salary payment
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6">
        <div className="grid grid-cols-2 gap-x-8 gap-y-4">
          {/* Full Name */}
          <div>
            <label className="text-[16px]">
              Account Holder Name <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="fullName"
              control={control}
              placeholder="As per bank records"
              rules={{ required: "Full name is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Gender */}

          {/* Father's Name */}
          <div>
            <label className="text-[16px]">
              Account Number <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="fatherName"
              control={control}
              placeholder="Enter Account Number"
              rules={{ required: "Father's name is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Mother's Name */}
          <div>
            <label className="text-[16px]">
              IFSC Code <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="motherName"
              control={control}
              placeholder="Enter  IFSC Code"
              rules={{ required: "Mother's name is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Blood Group */}
          <div>
            <label className="text-[16px]">
              Branch Name<span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="bloodGroup"
              control={control}
              placeholder="Enter Branch Name"
              rules={{ required: "Blood group is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>
        </div>

        <div className="flex justify-end mt-10">
          <button
            onClick={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
            className="px-6 py-2 bg-white rounded-xl border border-[#D1D5DC] text-[#1E899F] flex items-center text-base cursor-pointer"
          >
            <ChevronLeft size={18} className="text-[#1E899F]" /> Previous
          </button>

          <button
            onClick={() =>
              setCurrentStep(prev => Math.min(prev + 1, steps.length - 1))
            }
            className="px-6 py-2 bg-[#1E899F] text-white rounded-xl flex items-center ml-4 cursor-pointer"
          >
            Next Step <ChevronRight size={18} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default BankDetails;
