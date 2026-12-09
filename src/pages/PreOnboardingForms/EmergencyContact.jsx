import React from "react";
import { useForm } from "react-hook-form";
import EmergencyIcon from "../../assets/images/emergencycall-icon.svg";
import AntdInput from "../../components/Forms/AntdInput";
import { ChevronRight, ChevronLeft } from "lucide-react";

const EmergencyContact = ({ setCurrentStep, steps }) => {
  const { control, handleSubmit } = useForm();
  const onSubmit = () => {};
  return (
    <div className="w-[70%] m-auto bg-white rounded-2xl border  border-gray-200  p-7  mt-63!">
      <div className="flex ">
        <img src={EmergencyIcon} className="w-[2.6rem]" />
        <div className="ml-3">
          <div className="font-semibold text-[18px]">Emergency Contact</div>
          <div className="text-gray-400 font-extralight">
            Fill in the details below
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6">
        <div className="grid grid-cols-2 gap-x-8 gap-y-4">
          {/* Full Name */}
          <div>
            <label className="text-[16px]">
              Contact Person Name <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="fullName"
              control={control}
              placeholder="Enter Contact Person Name"
              rules={{ required: "Full name is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Gender */}

          {/* Father's Name */}
          <div>
            <label className="text-[16px]">
              Contact Person Email <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="fatherName"
              control={control}
              placeholder="Enter Contact Person Email"
              rules={{ required: "Father's name is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Mother's Name */}
          <div>
            <label className="text-[16px]">
              Contact Person Phone <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="motherName"
              control={control}
              placeholder="Enter  Contact Person Phone"
              rules={{ required: "Mother's name is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Blood Group */}
          <div>
            <label className="text-[16px]">
              Relationship<span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="bloodGroup"
              control={control}
              placeholder="Enter Relationship"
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

export default EmergencyContact;
