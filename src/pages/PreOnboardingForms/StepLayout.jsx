import React, { createContext, useContext } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

// true while the user is editing one section from the Review page
export const EditModeContext = createContext({ editing: false, setEditing: () => {}, finishRef: { current: false } });

// White card used by every onboarding step
export const StepCard = ({ title, subtitle, right, children }) => (
  <div className="anim-fade-up px-4 md:px-[7%]">
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-7">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-bold text-[20px] text-[#0f1b24]">{title}</h2>
          {subtitle && (
            <p className="text-[14px] text-[#5b6470] mt-1">{subtitle}</p>
          )}
        </div>
        {right}
      </div>
      <div className="mt-5">{children}</div>
    </div>
  </div>
);

export const SectionTitle = ({ children, right }) => (
  <div className="flex items-center justify-between mb-3">
    <h3 className="font-bold text-[16px] text-[#0f1b24]">{children}</h3>
    {right}
  </div>
);

export const Pill = ({ children, tone = "teal" }) => (
  <span
    className={`text-[12px] font-semibold rounded-full px-3 py-1.5 whitespace-nowrap ${
      tone === "green"
        ? "text-[#166534] bg-[#DCFCE7]"
        : tone === "amber"
        ? "text-[#92400E] bg-[#FEF3C7]"
        : "text-[#1f6f82] bg-[#E3F1F4]"
    }`}
  >
    {children}
  </span>
);

export const StepFooter = ({ onPrevious, onNext, nextLabel = "Next step" }) => {
  const { editing, finishRef } = useContext(EditModeContext);
  return (
  <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#E5E7EB]">
    <button
        type="button"
        onClick={onPrevious}
        className="px-5 py-2.5 bg-white rounded-lg border border-[#D1D5DC] text-[#374151] flex items-center gap-2 text-[14px] cursor-pointer"
      >
        <ArrowLeft size={15} /> Previous
      </button>
    <div className="flex items-center gap-6">
      {editing && (
        <button
          type="button"
          onClick={() => {
            finishRef.current = true;
            onNext();
          }}
          className="px-6 py-2.5 bg-white text-[#1f6f82] border border-[#1f6f82] rounded-lg cursor-pointer text-[14px] font-semibold"
        >
          Save & Finish
        </button>
      )}
      <button
        type="button"
        onClick={() => {
          finishRef.current = false;
          onNext();
        }}
        className="px-6 py-2.5 bg-[#1f6f82] text-white rounded-lg flex items-center gap-2 cursor-pointer text-[14px] font-semibold"
      >
        {nextLabel} <ArrowRight size={15} />
      </button>
    </div>
  </div>
  );
};

export const AddDashed = ({ children, onClick, disabled }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className={`mt-4 px-4 py-2.5 rounded-lg border border-dashed text-[14px] font-semibold ${
      disabled
        ? "border-gray-300 text-gray-400 cursor-not-allowed"
        : "border-[#1f6f82] text-[#1f6f82] cursor-pointer"
    }`}
  >
    {children}
  </button>
);

export const fieldCls = "mt-1.5! rounded-lg! h-[46px]!";
