import React from "react";
import { Check } from "lucide-react";
const PreOnboardingProgress = ({ currentStep, steps }) => {
  const progressPercent = ((currentStep + 1) / steps.length) * 100;
  return (
    <div className="py-6 px-28 border border-[#EDEDED] shadow-[0_3px_15px_#0000000D] mb-8 fixed w-full bg-[#F6F6F6] z-[1111] top-[8%]">
      <h1 className="text-[#101828] font-semibold text-xl">
        Pre-Onboarding Form
      </h1>
      <p className="text-sm text-[#1E899F] mb-3 mt-2">
        Step {currentStep + 1} of {steps.length}
      </p>

      <div className="w-full h-2 bg-gray-200 rounded-full mb-6">
        <div
          className="h-2 rounded-full bg-[linear-gradient(to_right,#1E899F,#1D879C,#1D849A,#1C8297,#1C7F94,#1B7D91,#1B7B8F,#1A788C,#1A7689,#197387,#197184,#186F81,#186C7F,#176A7C)] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;

          return (
            <>
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium
                ${isCompleted ? "bg-[#1E899F] text-white" : ""}
                ${isActive ? "bg-[#1E899F] text-white" : ""}
                ${
                  !isActive && !isCompleted ? "bg-[#E5E7EB] text-[#99A1AF]" : ""
                }
                `}
                >
                  {isCompleted ? (
                    <Check className="text-white" size={16} />
                  ) : (
                    index + 1
                  )}
                </div>

                <p
                  className={`mt-2 text-[13px] text-center
                ${
                  isActive || isCompleted
                    ? "text-[#1E899F] font-medium"
                    : "text-[#99A1AF]"
                }
                `}
                >
                  {step}
                </p>
              </div>
              {index !== steps.length - 1 && (
                <div
                  className={`${
                    isCompleted ? " bg-[#1E899F]!" : "bg-[#E5E7EB]!"
                  } w-10 h-[1.5px] -z-10`}
                ></div>
              )}
            </>
          );
        })}
      </div>
    </div>
  );
};

export default PreOnboardingProgress;
