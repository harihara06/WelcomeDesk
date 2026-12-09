import React from "react";
import { useForm } from "react-hook-form";
import UserIcon from "../../assets/Layouts/User.svg";
import AntdInput from "../../components/Forms/AntdInput";
import AntdSelect from "../../components/Forms/AntdSelect";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { Checkbox } from "antd";

const PersonalDetails = ({ setCurrentStep, steps }) => {
  const { control, handleSubmit } = useForm();
  const onSubmit = () => {
    // setTimeout(() => {
    //   setCookie("admin-refreshToken", "fdfsdfsdfsdfdsfsdfsdffdsf");
    //   window.location.reload();
    // }, 500);
    // navigate("/onboarding-forms");
    // console.log("Form Data:", data);
    // call login API + toast handling here
  };
  return (
    <div className="w-[70%] m-auto bg-white rounded-2xl border  border-gray-200  p-7 mt-63! ">
      <div className="flex ">
        <img src={UserIcon} className="w-[2.6rem]" />
        <div className="ml-3">
          <div className="font-semibold text-[18px]">Personal Details</div>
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
              Full Name (As per Aadhaar){" "}
              <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="fullName"
              control={control}
              placeholder="Enter your full name"
              rules={{ required: "Full name is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="text-[16px]">
              Gender <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdSelect
              name="gender"
              control={control}
              //   label="Gender"
              placeholder="Select gender"
              rules={{ required: "Gender is required" }}
              options={[
                { label: "Male", value: "male" },
                { label: "Female", value: "female" },
              ]}
              selectClassName="mt-2! "
            />
          </div>

          {/* Father's Name */}
          <div>
            <label className="text-[16px]">
              Father's Name <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="fatherName"
              control={control}
              placeholder="Enter father's name"
              rules={{ required: "Father's name is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Mother's Name */}
          <div>
            <label className="text-[16px]">
              Mother's Name <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="motherName"
              control={control}
              placeholder="Enter mother's name"
              rules={{ required: "Mother's name is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Blood Group */}
          <div>
            <label className="text-[16px]">
              Blood Group <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="bloodGroup"
              control={control}
              placeholder="Enter blood group (e.g. O+)"
              rules={{ required: "Blood group is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Height */}
          <div>
            <label className="text-[16px]">Height</label>
            <AntdInput
              name="height"
              control={control}
              placeholder="Enter height (cm)"
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Weight */}
          <div>
            <label className="text-[16px]">Weight</label>
            <AntdInput
              name="weight"
              control={control}
              placeholder="Enter weight (kg)"
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Nationality */}
          <div>
            <label className="text-[16px]">Nationality</label>
            <AntdInput
              name="nationality"
              control={control}
              placeholder="Enter nationality"
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Marital Status */}
          <div>
            <label className="text-[16px]">Marital Status</label>
            <AntdSelect
              name="maritalStatus"
              control={control}
              //   label="Gender"
              placeholder="Select marital status"
              rules={{ required: "Marital Status" }}
              options={[
                { label: "Single", value: "single" },
                { label: "Married", value: "married" },
              ]}
              selectClassName="mt-2! "
            />
          </div>

          {/* Aadhaar */}
          <div>
            <label className="text-[16px]">
              Aadhaar Number <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="aadhaar"
              control={control}
              placeholder="Enter Aadhaar number"
              rules={{ required: "Aadhaar number is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* PAN */}
          <div>
            <label className="text-[16px]">PAN Number</label>
            <AntdInput
              name="pan"
              control={control}
              placeholder="Enter PAN number"
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* UAN */}
          <div>
            <label className="text-[16px]">UAN Number</label>
            <AntdInput
              name="uan"
              control={control}
              placeholder="Enter UAN number"
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Passport */}
          <div>
            <label className="text-[16px]">Passport Number</label>
            <AntdInput
              name="passportNumber"
              control={control}
              placeholder="Enter passport number"
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Passport Expiry */}
          <div>
            <label className="text-[16px]">Passport Expiry</label>
            <AntdInput
              name="passportExpiry"
              control={control}
              placeholder="Enter Passport expiry"
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>
        </div>
        <div className="mt-5">
          <Checkbox className="mr-1!" />{" "}
          <label className="text-[14px] font-semibold">
            {" "}
            Differently Abled Type{" "}
          </label>
        </div>
        <div className="flex justify-end mt-10">
          <button
            onClick={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
            className="px-6 py-2 bg-white rounded-xl border border-[#D1D5DC] text-[#1E899F] flex items-center text-base cursor-not-allowed"
            disabled
          >
            <ChevronLeft size={18} className="text-[#1E899F]" /> Previous
          </button>

          <button
            onClick={() => {
              setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
            }}
            className="px-6 py-2 bg-[#1E899F] text-white rounded-xl flex items-center ml-4 cursor-pointer"
          >
            Next Step <ChevronRight size={18} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default PersonalDetails;
