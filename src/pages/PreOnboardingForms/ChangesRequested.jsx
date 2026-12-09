import React from "react";
import useAppStore from "../../store/useAppStore";

const ChangesRequested = ({ goToStep, onFixing }) => {
  const cr = useAppStore(s => s.changeRequest);
  const handleSuccessModal = useAppStore(s => s.handleSuccessModal);
  if (!cr) return null;
  const fixedCount = cr.items.filter(i => i.fixed).length;
  const allFixed = fixedCount === cr.items.length;
  const initials = cr.hr.name
    .split(" ")
    .map(w => w[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="anim-fade-up px-4 md:px-[7%] grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6 items-start">
      <div className="flex flex-col gap-5">
        <div className="rounded-xl border border-[#FDBA74] bg-[#FFF7ED] p-6">
          <span className="text-[12px] font-bold text-white bg-[#C2410C] rounded-full px-3 py-1">
            Action needed
          </span>
          <h2 className="text-[22px] font-bold text-[#0f1b24] mt-3">
            HR asked you to fix {cr.items.length} items
          </h2>
          <p className="text-[14px] text-[#9A3412] mt-2">
            Everything else is approved and locked. Fix these, then resubmit —
            no need to redo other steps.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-[12px] font-semibold flex items-center justify-center">
              {initials}
            </span>
            <div className="text-[14px]">
              <div>
                <b>{cr.hr.name}</b> · {cr.hr.role}
              </div>
              <div className="text-[12px] text-[#5b6470]">
                {cr.hr.sentAt} · also sent to your email
              </div>
            </div>
          </div>
          <div className="mt-4 bg-[#F9FAFB] rounded-lg px-4 py-3 text-[14px]">
            {cr.hr.message}
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {cr.items.map(item => (
              <div
                key={item.id}
                className={`flex items-center justify-between gap-4 rounded-lg border px-4 py-3.5 ${
                  item.fixed
                    ? "border-[#86EFAC] bg-[#F0FDF4]"
                    : "border-[#FDBA74] bg-white"
                }`}
              >
                <div>
                  <div className="text-[12px] font-semibold text-[#9A3412]">
                    Step {item.step + 1} · {item.stepName}
                  </div>
                  <div className="font-semibold text-[15px]">{item.title}</div>
                  <div className="text-[13px] text-[#4b5563]">“{item.note}”</div>
                </div>
                {item.fixed ? (
                  <span className="text-[13px] font-semibold text-[#166534]">
                    ✓ Fixed
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onFixing(item);
                      goToStep(item.step);
                    }}
                    className="px-5 py-2.5 rounded-lg bg-[#C2410C] text-white text-[14px] font-semibold cursor-pointer"
                  >
                    Fix now →
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#E5E7EB] px-6 py-4 flex items-center justify-between">
          <span className="text-[14px] text-[#374151]">
            {fixedCount} of {cr.items.length} fixed
            {allFixed ? " · Ready to resubmit" : " · Resubmit unlocks when both are done"}
          </span>
          <button
            type="button"
            disabled={!allFixed}
            onClick={() => handleSuccessModal(true)}
            className={`px-6 py-3 rounded-lg text-[14px] font-semibold ${
              allFixed
                ? "bg-[#1f6f82] text-white cursor-pointer"
                : "bg-[#CBD5E1] text-white cursor-not-allowed"
            }`}
          >
            Resubmit to HR
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
        <h3 className="font-bold text-[16px] mb-4">Your onboarding status</h3>
        <ol>
          {cr.timeline.map((t, i) => (
            <li key={t.title} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span
                  className={`w-3 h-3 rounded-full border-2 mt-1 ${
                    t.state === "done"
                      ? "bg-[#1f6f82] border-[#1f6f82]"
                      : t.state === "alert"
                      ? "bg-[#C2410C] border-[#C2410C]"
                      : "bg-white border-[#CBD5E1]"
                  }`}
                />
                {i < cr.timeline.length - 1 && (
                  <span className="w-px flex-1 bg-[#E5E7EB] my-1" />
                )}
              </div>
              <div className="pb-4 text-[14px]">
                <div className="font-semibold">{t.title}</div>
                <div className="text-[12px] text-[#5b6470]">{t.sub}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default ChangesRequested;
