import React from "react";
import { useFormContext } from "react-hook-form";
import { ChevronRight, ChevronLeft, ShieldCheck } from "lucide-react";

const OPTIONS = [
  {
    value: "digilocker",
    title: "I have an Aadhaar – Continue with DigiLocker",
    description:
      "Securely fetch your details from DigiLocker. Your personal details and documents will be filled in automatically.",
  },
  {
    value: "manual",
    title: "Continue manually",
    description:
      "Enter your personal details and upload your documents yourself.",
  },
];

const VerificationMethod = ({ setCurrentStep, steps }) => {
  const { watch, setValue } = useFormContext();
  const method = watch("verificationMethod") || "";
  const setMethod = (value) => setValue("verificationMethod", value);

  const handleNext = () => {
    if (!method) return;
    // TODO: for "digilocker", trigger the DigiLocker authorization flow here
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  return (
    <div className="anim-fade-up w-[92%] md:w-[85%] lg:w-[70%] m-auto bg-white rounded-2xl border border-gray-200 p-4 sm:p-7 mt-8!">
      <div className="flex items-center">
        <div className="w-[2.6rem] h-[2.6rem] rounded-xl bg-[#E8F4F7] flex items-center justify-center">
          <ShieldCheck size={22} className="text-[#1E899F]" />
        </div>
        <div className="ml-3">
          <div className="font-semibold text-[18px]">
            Choose Your Verification Method
          </div>
          <div className="text-gray-400 font-extralight">
            Select how you would like to verify your details
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4" role="radiogroup">
        {OPTIONS.map((option) => {
          const selected = method === option.value;
          return (
            <label
              key={option.value}
              className={`flex items-start gap-3 p-4 rounded-[14px] border cursor-pointer transition-colors ${
                selected
                  ? "border-[#1E899F] bg-[#F2F9FB]"
                  : "border-[#D1D5DC] hover:border-[#1E899F]"
              }`}
            >
              <input
                type="radio"
                name="verificationMethod"
                value={option.value}
                checked={selected}
                onChange={() => setMethod(option.value)}
                className="mt-1 w-4 h-4 accent-[#1E899F] cursor-pointer"
              />
              <div>
                <div className="text-[16px] font-medium">{option.title}</div>
                <div className="text-sm text-gray-500 mt-1">
                  {option.description}
                </div>
              </div>
            </label>
          );
        })}
      </div>

      <div className="flex justify-end mt-10">
        <button
          type="button"
          className="px-6 py-2 bg-white rounded-xl border border-[#D1D5DC] text-[#1E899F] flex items-center text-base cursor-not-allowed"
          disabled
        >
          <ChevronLeft size={18} className="text-[#1E899F]" /> Previous
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={!method}
          className={`px-6 py-2 bg-[#1E899F] text-white rounded-xl flex items-center ml-4 ${
            method ? "cursor-pointer" : "opacity-50 cursor-not-allowed"
          }`}
        >
          Next Step <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default VerificationMethod;
