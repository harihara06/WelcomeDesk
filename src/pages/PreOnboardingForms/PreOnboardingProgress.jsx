import React from "react";
import { Check, Mail, Phone } from "lucide-react";

// TODO: replace with the real HR contact details
const HR_CONTACT = {
  email: "hr@viyani.com",
  phone: "+91 98765 43210",
};

// Phones open the mail app via mailto:. Desktops often have no mail app set up,
// so there the click opens a Gmail compose window instead.
const handleEmailClick = (e) => {
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (isMobile) return; // let the mailto: link work
  e.preventDefault();
  window.open(
    `https://mail.google.com/mail/?view=cm&fs=1&to=${HR_CONTACT.email}`,
    "_blank",
    "noopener,noreferrer",
  );
};

const PreOnboardingProgress = ({ currentStep, steps }) => {
  const progressPercent = ((currentStep + 1) / steps.length) * 100;
  return (
    <div className="py-3 px-4 md:px-28 border border-[#EDEDED] shadow-[0_3px_15px_#0000000D] mb-8 anim-fade-in sticky top-0 w-full bg-white z-[1111]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-[#101828] font-semibold text-base">
            Employee Onboarding
          </h1>
          <p className="text-xs text-[#1E899F] mb-2 mt-1">
        Step {currentStep + 1} of {steps.length}
        <span className="md:hidden"> · {steps[currentStep]}</span>
          </p>
        </div>

        {/* HR contact for any query */}
        <div className="text-right text-xs text-gray-500">
          <div className="font-medium text-[#101828]">If Any Query? Contact HR</div>
          <div className="flex flex-col items-end sm:flex-row sm:items-center sm:justify-end gap-0.5 sm:gap-3 mt-1">
            <a
              href={`mailto:${HR_CONTACT.email}`}
              onClick={handleEmailClick}
              className="flex items-center gap-1 hover:text-[#1E899F]">
              <Mail size={12} /> {HR_CONTACT.email}
            </a>
            <a href={`tel:${HR_CONTACT.phone.replace(/\s/g, "")}`} className="flex items-center gap-1 hover:text-[#1E899F] mb-1">
              <Phone size={12} /> {HR_CONTACT.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="w-full h-1.5 bg-gray-200 rounded-full mb-3">
        <div
          className="h-1.5 rounded-full bg-[linear-gradient(to_right,#1E899F,#1D879C,#1D849A,#1C8297,#1C7F94,#1B7D91,#1B7B8F,#1A788C,#1A7689,#197387,#197184,#186F81,#186C7F,#176A7C)] transition-all duration-300"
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
                  className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-medium
                ${isCompleted ? "bg-[#1E899F] text-white" : ""}
                ${isActive ? "bg-[#1E899F] text-white" : ""}
                ${
                  !isActive && !isCompleted ? "bg-[#E5E7EB] text-[#99A1AF]" : ""
                }
                `}
                >
                  {isCompleted ? (
                    <Check className="text-white" size={13} />
                  ) : (
                    index + 1
                  )}
                </div>

                <p
                  className={`mt-1 text-[12px] text-center hidden md:block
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
                  } w-2 md:w-10 h-[1.5px] -z-10`}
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
