/* eslint-disable react-hooks/set-state-in-effect */
import React, { useContext, useEffect, useState } from "react";
import { EditModeContext } from "./StepLayout";
import { useFormContext } from "react-hook-form";
import AntdInput from "../../components/Forms/AntdInput";
import AntdSelect from "../../components/Forms/AntdSelect";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Checkbox, DatePicker } from "antd";
import dayjs from "dayjs";
import { Controller } from "react-hook-form";
import ValidatedInput from "../../components/Forms/ValidatedInput";
// import { showError } from "../../components/UI/toastUtils";

const digitsOnly = v => v.replace(/\D/g, "");
const upperAlnum = v => v.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();

const PersonalDetails = ({ setCurrentStep, steps }) => {
  const { editing, finishRef } = useContext(EditModeContext);
  const { control, handleSubmit, watch, trigger } = useFormContext();
  // Fields DigiLocker returned are locked; everything else is typed manually
  const digilocker = watch("digilocker");
  const isLocked = field => !!digilocker?.fields?.includes(field);
  const lockedCls = field => (isLocked(field) ? " bg-[#F3F4F6]!" : "");
  const DlBadge = ({ field }) =>
    isLocked(field) ? (
      <span className="ml-1.5 text-[11px] font-semibold text-[#1f6f82] bg-[#E3F1F4] rounded px-1.5 py-0.5">
        DigiLocker
      </span>
    ) : null;
  const [bloodGroups, setBloodGroups] = useState([]);
  const [bloodGroupsLoading, setBloodGroupsLoading] = useState(false);

  useEffect(() => {
    if (digilocker?.fields?.length) trigger(digilocker.fields);
  }, []);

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
    <div className="anim-fade-up px-4 md:px-[7%]">
      <div className="bg-white rounded-xl border border-[#E5E7EB] p-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-bold text-[20px] text-[#0f1b24]">
              Personal details
            </h2>
            <p className="text-[13px] font-medium text-[#5b6470] mt-1">
              {digilocker?.fields?.length
                ? "Fields marked DigiLocker were fetched and verified — they can’t be edited here."
                : "Fill in the details below"}
            </p>
          </div>
          {digilocker?.connected && (
            <span className="text-[12px] font-semibold text-[#166534] bg-[#DCFCE7] rounded-full px-3 py-1.5 whitespace-nowrap">
              DigiLocker connected
            </span>
          )}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-4">
            {/* Full Name */}
            <div>
              <label className="text-[13px] font-medium">
                Full Name (As per Aadhaar){" "}
                <span className="text-[#FB2C36]">*</span>
                <DlBadge field="fullName" />
              </label>
              <AntdInput
                name="fullName"
                maxLength={60}
                control={control}
                placeholder="Ex: Priya Sharma"
                rules={{
                  validate: v =>
                    isLocked("fullName") || !!v || "Full name is required",
                }}
                disabled={isLocked("fullName")}
                inputClassName={
                  "mt-1.5! rounded-lg! h-[46px]!" + lockedCls("fullName")
                }
              />
            </div>

            {/* Date of Birth */}
            <div>
              <label className="text-[13px] font-medium">
                Date of Birth
                <DlBadge field="dob" />
              </label>
              <AntdInput
                name="dob"
                control={control}
                type="date"
                disabled={isLocked("dob")}
                inputClassName={
                  "mt-1.5! rounded-lg! h-[46px]!" + lockedCls("dob")
                }
              />
            </div>

            {/* Gender */}
            <div>
              <label className="text-[13px] font-medium">
                Gender
                <DlBadge field="gender" />
              </label>
              <AntdSelect
                name="gender"
                control={control}
                //   label="Gender"
                placeholder="Select Gender"
                disabled={isLocked("gender")}
                options={[
                  { label: "Male", value: "male" },
                  { label: "Female", value: "female" },
                  { label: "Others", value: "others" },
                ]}
                selectClassName="mt-1.5! h-[46px]!"
              />
            </div>

            {/* Parent / Guardian Name */}
            <div>
              <label className="text-[13px] font-medium">
                Parent / Guardian Name <span className="text-[#FB2C36]">*</span>
              </label>
              <AntdInput
                name="guardianName"
                maxLength={60}
                control={control}
                placeholder="Ex: Rajesh Sharma"
                rules={{ required: "Parent / guardian name is required" }}
                inputClassName="mt-1.5! rounded-lg! h-[46px]!"
              />
            </div>

            {/* Blood Group */}
            <div>
              <label className="text-[13px] font-medium">Blood Group</label>
              <AntdSelect
                name="bloodGroup"
                control={control}
                placeholder="Select Blood Group"
                options={bloodGroups}
                inputProps={{ loading: bloodGroupsLoading, allowClear: true }}
                selectClassName="mt-1.5! h-[46px]!"
              />
            </div>

            {/* Height */}
            <div>
              <label className="text-[13px] font-medium">Height</label>
              <AntdInput
                name="height"
                maxLength={3}
                control={control}
                placeholder="Ex: 165 (cm)"
                inputClassName="mt-1.5! rounded-lg! h-[46px]!"
              />
            </div>

            {/* Weight */}
            <div>
              <label className="text-[13px] font-medium">Weight</label>
              <AntdInput
                name="weight"
                maxLength={3}
                control={control}
                placeholder="Ex: 60 (kg)"
                inputClassName="mt-1.5! rounded-lg! h-[46px]!"
              />
            </div>

            {/* Nationality */}
            <div>
              <label className="text-[13px] font-medium">Nationality</label>
              <AntdInput
                name="nationality"
                maxLength={30}
                control={control}
                placeholder="Ex: Indian"
                inputClassName="mt-1.5! rounded-lg! h-[46px]!"
              />
            </div>

            {/* Marital Status */}
            <div>
              <label className="text-[13px] font-medium">Marital Status</label>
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
                selectClassName="mt-1.5! h-[46px]!"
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
            <label className="text-[13px] font-medium font-semibold">
              {" "}
              I am a person with a disability (optional, helps us arrange
              accommodations)
            </label>
          </div>

          {/* KYC Details */}
          <div className="mt-7 pt-6 border-t border-[#E5E7EB]">
            <div className="font-bold text-[16px] text-[#0f1b24]">
              KYC details
            </div>
            <div className="text-[#5b6470] text-[14px] mt-1">
              Enter numbers exactly as printed on your documents.
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-4 mt-5">
            {/* Aadhaar */}
            <div>
              <label className="text-[13px] font-medium">
                Aadhaar Number
                <DlBadge field="aadhaar" />
              </label>
              <ValidatedInput
                name="aadhaar"
                control={control}
                placeholder="Ex: 123456789012"
                maxLength={12}
                transform={isLocked("aadhaar") ? undefined : digitsOnly}
                disabled={isLocked("aadhaar")}
                rules={{
                  validate: v =>
                    isLocked("aadhaar") ||
                    !v ||
                    /^\d{12}$/.test(v) ||
                    "Aadhaar must be exactly 12 digits",
                }}
                inputClassName={
                  "mt-1.5! rounded-lg! h-[46px]!" + lockedCls("aadhaar")
                }
              />
            </div>

            {/* PAN */}
            <div>
              <label className="text-[13px] font-medium">
                PAN Number
                <DlBadge field="pan" />
              </label>
              <ValidatedInput
                name="pan"
                control={control}
                placeholder="Ex: ABCDE1234F"
                maxLength={10}
                transform={upperAlnum}
                disabled={isLocked("pan")}
                rules={{
                  validate: v =>
                    isLocked("pan") ||
                    !v ||
                    /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(v) ||
                    "PAN format: 5 letters, 4 digits, 1 letter",
                }}
                inputClassName={
                  "mt-1.5! rounded-lg! h-[46px]!" + lockedCls("pan")
                }
              />
            </div>

            {/* UAN */}
            <div>
              <label className="text-[13px] font-medium">UAN Number</label>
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
                inputClassName="mt-1.5! rounded-lg! h-[46px]!"
              />
            </div>

            {/* ESIC */}
            <div>
              <label className="text-[13px] font-medium">ESIC Number</label>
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
                inputClassName="mt-1.5! rounded-lg! h-[46px]!"
              />
            </div>

            {/* Passport */}
            <div>
              <label className="text-[13px] font-medium">Passport Number</label>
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
                inputClassName="mt-1.5! rounded-lg! h-[46px]!"
              />
            </div>

            {/* Passport Expiry */}
            <div>
              <label className="text-[13px] font-medium">Passport Expiry</label>
              <Controller
                name="passportExpiry"
                control={control}
                rules={{
                  validate: v =>
                    !v ||
                    dayjs(v).isAfter(dayjs()) ||
                    "Passport must not be expired",
                }}
                render={({ field, fieldState: { error } }) => (
                  <>
                    <DatePicker
                      value={field.value ? dayjs(field.value) : null}
                      onChange={d =>
                        field.onChange(d ? d.format("YYYY-MM-DD") : "")
                      }
                      format="DD / MM / YYYY"
                      placeholder="DD / MM / YYYY"
                      status={error ? "error" : undefined}
                      disabledDate={d => d && d.isBefore(dayjs(), "day")}
                      className="w-full mt-1.5! h-[46px]! rounded-lg!"
                    />
                    {error && (
                      <p className="text-red-500 text-xs mt-1">
                        {error.message}
                      </p>
                    )}
                  </>
                )}
              />
            </div>
          </div>

          <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#E5E7EB]">
            <button
              type="button"
              onClick={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
              className="px-5 py-2.5 bg-white rounded-lg border border-[#D1D5DC] text-[#374151] flex items-center gap-2 text-[14px] cursor-pointer"
            >
              <ArrowLeft size={15} /> Previous
            </button>

            <div className="flex items-center gap-6">
              {editing && (
                <button
                  type="submit"
                  onClick={() => {
                    finishRef.current = true;
                  }}
                  className="px-6 py-2.5 bg-white text-[#1f6f82] border border-[#1f6f82] rounded-lg cursor-pointer text-[14px] font-semibold"
                >
                  Save & Finish
                </button>
              )}
              <button
                type="submit"
                onClick={() => {
                  finishRef.current = false;
                }}
                className="px-6 py-2.5 bg-[#1f6f82] text-white rounded-lg flex items-center gap-2 cursor-pointer text-[14px] font-semibold"
              >
                Next step <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PersonalDetails;
