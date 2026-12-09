import React from "react";
import { Check } from "lucide-react";

const PreOnboardingProgress = ({ currentStep, steps, flagged = [] }) => {
  const progressPercent = ((currentStep + 1) / steps.length) * 100;
  return (
    <div className="bg-white border-b border-[#EDEDED] mb-8 anim-fade-in sticky top-0 w-full z-[1111]">
      <div className="px-4 md:px-[7%] pt-4">
        <div className="flex items-center justify-between">
          <h1 className="text-[#101828] font-bold text-[18px]">
            Welcome Desk{" "}
          </h1>
          <p className="text-[13px] font-semibold text-[#1E899F]">
            Step {currentStep + 1} of {steps.length} · {steps[currentStep]}
          </p>
        </div>

        <div className="w-full h-1.5 bg-[#E5E7EB] rounded-full mt-3 overflow-hidden">
          <div
            className="h-1.5 rounded-full bg-[#1f6f82] transition-[width] duration-700 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex justify-between py-4">
          {steps.map((step, index) => {
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;
            const isFlagged = flagged.includes(index);
            return (
              <div
                key={step}
                className="flex-1 flex flex-col items-center anim-step"
                style={{ animationDelay: `${0.2 + index * 0.06}s` }}
              >
                <div
                  className={`w-[26px] h-[26px] flex items-center justify-center rounded-full text-[12px] font-medium border-2 ${
                    isFlagged
                      ? "bg-[#C2410C] border-[#C2410C] text-white"
                      : isCompleted
                      ? "bg-[#1f6f82] border-[#1f6f82] text-white"
                      : isActive
                      ? "bg-white border-[#1f6f82] text-[#1f6f82]"
                      : "bg-[#F3F4F6] border-[#E5E7EB] text-[#6B7280]"
                  }`}
                >
                  {isFlagged ? (
                    "!"
                  ) : isCompleted ? (
                    <Check size={13} />
                  ) : (
                    index + 1
                  )}
                </div>
                <p
                  className={`mt-1.5 text-[12px] text-center hidden md:block ${
                    isFlagged
                      ? "text-[#C2410C] font-semibold"
                      : isActive || isCompleted
                      ? "text-[#1f6f82] font-semibold"
                      : "text-[#4b5563]"
                  }`}
                >
                  {step}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PreOnboardingProgress;
