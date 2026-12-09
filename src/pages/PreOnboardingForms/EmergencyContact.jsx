import React from "react";
import { useFormContext } from "react-hook-form";
import EmergencyIcon from "../../assets/images/emergencycall-icon.svg";
import AntdInput from "../../components/Forms/AntdInput";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { phoneRules } from "../../utility/validationRules";

const EmergencyContact = ({ setCurrentStep, steps }) => {
  const { control, handleSubmit, trigger } = useFormContext();
  const onSubmit = () => {};
  const handleNext = async () => {
    const names = ["emergencyName", "emergencyPhone", "emergencyRelationship"];
    if (await trigger(names, { shouldFocus: true })) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  };
  return (
    <div className="anim-fade-up w-[92%] md:w-[85%] lg:w-[70%] m-auto bg-white rounded-2xl border  border-gray-200  p-4 sm:p-7  mt-8!">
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
          {/* Full Name */}
          <div>
            <label className="text-[16px]">
              Contact Person Name <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="emergencyName"
              control={control}
              placeholder="Ex: Rajesh Sharma"
              rules={{ required: "Contact person name is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Gender */}

          {/* Father's Name */}
          <div>
            <label className="text-[16px]">Contact Person Email</label>
            <AntdInput
              name="emergencyEmail"
              control={control}
              placeholder="Ex: rajesh.sharma@gmail.com"
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Mother's Name */}
          <div>
            <label className="text-[16px]">
              Contact Person Phone <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="emergencyPhone"
              control={control}
              placeholder="Ex: 9876543210"
              rules={phoneRules("Contact person phone is required")}
              inputProps={{ maxLength: 10 }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Blood Group */}
          <div>
            <label className="text-[16px]">
              Relationship<span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="emergencyRelationship"
              control={control}
              placeholder="Ex: Father"
              rules={{ required: "Relationship is required" }}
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

            type="button"

            onClick={handleNext}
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
