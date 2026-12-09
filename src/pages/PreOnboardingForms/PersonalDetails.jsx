/* eslint-disable react-hooks/set-state-in-effect */
import React, { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import UserIcon from "../../assets/Layouts/User.svg";
import KycIcon from "../../assets/Layouts/Kyc.svg";
import AntdInput from "../../components/Forms/AntdInput";
import AntdSelect from "../../components/Forms/AntdSelect";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { Checkbox } from "antd";
import { Controller } from "react-hook-form";
import ValidatedInput from "../../components/Forms/ValidatedInput";
import ApiCall from "../../utility/ApiCall";
// import { showError } from "../../components/UI/toastUtils";

const digitsOnly = v => v.replace(/\D/g, "");
const upperAlnum = v => v.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();

const PersonalDetails = ({ setCurrentStep, steps }) => {
  const { control, handleSubmit } = useFormContext();
  const [bloodGroups, setBloodGroups] = useState([]);
  const [bloodGroupsLoading, setBloodGroupsLoading] = useState(false);

  useEffect(() => {
    setBloodGroups([
      { label: "A+ve", value: "A+" },
      { label: "A-ve", value: "A-" },
    ]);
    setBloodGroupsLoading(false);
    // TODO: confirm the endpoint and response shape with the backend
    // ApiCall.get("master/blood-groups", response => {
    //   setBloodGroupsLoading(false);
    //   if (response?.success) {
    //     const list = Array.isArray(response?.data) ? response.data : [];
    //     setBloodGroups(
    //       list.map(item =>
    //         typeof item === "string"
    //           ? { label: item, value: item }
    //           : {
    //               label: item.name ?? item.label,
    //               value: item.id ?? item.value,
    //             }
    //       )
    //     );
    //   } else {
    //     showError(response?.message || "Unable to load blood groups");
    //   }
    // });
  }, []);
  const onSubmit = () => {
    setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    // setTimeout(() => {
    //   setCookie("admin-refreshToken", "fdfsdfsdfsdfdsfsdfsdffdsf");
    //   window.location.reload();
    // }, 500);
    // navigate("/onboarding-forms");
    // console.log("Form Data:", data);
    // call login API + toast handling here
  };
  return (
    <div className="anim-fade-up w-[92%] md:w-[85%] lg:w-[70%] m-auto bg-white rounded-2xl border  border-gray-200  p-4 sm:p-7 mt-8! ">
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
          {/* Full Name */}
          <div>
            <label className="text-[16px]">
              Full Name (As per Aadhaar){" "}
              <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="fullName"
              control={control}
              placeholder="Ex: Priya Sharma"
              rules={{ required: "Full name is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="text-[16px]">Gender</label>
            <AntdSelect
              name="gender"
              control={control}
              //   label="Gender"
              placeholder="Select Gender"
              options={[
                { label: "Male", value: "male" },
                { label: "Female", value: "female" },
                { label: "Others", value: "others" },
              ]}
              selectClassName="mt-2! "
            />
          </div>

          {/* Parent / Guardian Name */}
          <div>
            <label className="text-[16px]">
              Parent / Guardian Name <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="guardianName"
              control={control}
              placeholder="Ex: Rajesh Sharma"
              rules={{ required: "Parent / guardian name is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Blood Group */}
          <div>
            <label className="text-[16px]">Blood Group</label>
            <AntdSelect
              name="bloodGroup"
              control={control}
              placeholder="Select Blood Group"
              options={bloodGroups}
              inputProps={{ loading: bloodGroupsLoading, allowClear: true }}
              selectClassName="mt-2! "
            />
          </div>

          {/* Height */}
          <div>
            <label className="text-[16px]">Height</label>
            <AntdInput
              name="height"
              control={control}
              placeholder="Ex: 165 (cm)"
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Weight */}
          <div>
            <label className="text-[16px]">Weight</label>
            <AntdInput
              name="weight"
              control={control}
              placeholder="Ex: 60 (kg)"
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Nationality */}
          <div>
            <label className="text-[16px]">Nationality</label>
            <AntdInput
              name="nationality"
              control={control}
              placeholder="Ex: Indian"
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
              placeholder="Select Marital Status"
              options={[
                { label: "Single", value: "single" },
                { label: "Married", value: "married" },
                { label: "Widowed", value: "widowed" },
                { label: "Divorced", value: "divorced" },
              ]}
              selectClassName="mt-2! "
            />
          </div>
        </div>

        {/* Differently abled */}
        <div className="mt-5">
          <Controller
            name="differentlyAbled"
            control={control}
            render={({ field }) => (
              <Checkbox
                className="mr-1!"
                checked={!!field.value}
                onChange={e => field.onChange(e.target.checked)}
              />
            )}
          />{" "}
          <label className="text-[14px] font-semibold">
            {" "}
            Differently Abled Type{" "}
          </label>
        </div>

        {/* KYC Details */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex">
            <img src={KycIcon} className="w-[2.6rem]" />
            <div className="ml-3">
              <div className="font-semibold text-[18px]">KYC Details</div>
              <div className="text-gray-400 font-extralight">
                Enter your identity details exactly as they appear on your
                documents
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 mt-5">
          {/* Aadhaar */}
          <div>
            <label className="text-[16px]">Aadhaar Number</label>
            <ValidatedInput
              name="aadhaar"
              control={control}
              placeholder="Ex: 123456789012"
              maxLength={12}
              transform={digitsOnly}
              rules={{
                pattern: {
                  value: /^\d{12}$/,
                  message: "Aadhaar must be exactly 12 digits",
                },
              }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* PAN */}
          <div>
            <label className="text-[16px]">PAN Number</label>
            <ValidatedInput
              name="pan"
              control={control}
              placeholder="Ex: ABCDE1234F"
              maxLength={10}
              transform={upperAlnum}
              rules={{
                pattern: {
                  value: /^[A-Z]{5}[0-9]{4}[A-Z]$/,
                  message: "PAN format: 5 letters, 4 digits, 1 letter",
                },
              }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* UAN */}
          <div>
            <label className="text-[16px]">UAN Number</label>
            <ValidatedInput
              name="uan"
              control={control}
              placeholder="Ex: 100123456789"
              maxLength={12}
              transform={digitsOnly}
              rules={{
                pattern: {
                  value: /^\d{12}$/,
                  message: "UAN must be exactly 12 digits",
                },
              }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* ESIC */}
          <div>
            <label className="text-[16px]">ESIC Number</label>
            <ValidatedInput
              name="esic"
              control={control}
              placeholder="Ex: 31001234560000001"
              maxLength={17}
              transform={digitsOnly}
              rules={{
                pattern: {
                  value: /^\d{17}$/,
                  message: "ESIC number must be exactly 17 digits",
                },
              }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Passport */}
          <div>
            <label className="text-[16px]">Passport Number</label>
            <ValidatedInput
              name="passportNumber"
              control={control}
              placeholder="Ex: A1234567"
              maxLength={8}
              transform={upperAlnum}
              rules={{
                pattern: {
                  value: /^[A-PR-WY][1-9]\d{6}$/,
                  message: "Passport format: 1 letter followed by 7 digits",
                },
              }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Passport Expiry */}
          <div>
            <label className="text-[16px]">Passport Expiry</label>
            <ValidatedInput
              name="passportExpiry"
              control={control}
              type="date"
              rules={{
                validate: v =>
                  !v ||
                  new Date(v) > new Date() ||
                  "Passport must not be expired",
              }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>
        </div>

        <div className="flex justify-end mt-10">
          <button
            type="button"
            onClick={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
            className="px-6 py-2 bg-white rounded-xl border border-[#D1D5DC] text-[#1E899F] flex items-center text-base cursor-pointer"
          >
            <ChevronLeft size={18} className="text-[#1E899F]" /> Previous
          </button>

          <button
            type="submit"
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
