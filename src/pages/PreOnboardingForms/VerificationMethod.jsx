import React, { useState } from "react";
import { useFormContext } from "react-hook-form";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Checkbox } from "antd";
import { HANDY_DOCUMENTS, fetchDigiLockerData } from "../../utility/digilocker";
import { showError } from "../../components/UI/toastUtils";

const VerificationMethod = ({ setCurrentStep, steps }) => {
  const { watch, setValue } = useFormContext();
  const [loading, setLoading] = useState(false);
  const method = watch("verificationMethod") || "digilocker";
  const selectedDocs = watch("handyDocuments") || [];

  const toggleDoc = id =>
    setValue(
      "handyDocuments",
      selectedDocs.includes(id)
        ? selectedDocs.filter(d => d !== id)
        : [...selectedDocs, id]
    );

  const tags = HANDY_DOCUMENTS.filter(
    d => d.digilocker && selectedDocs.includes(d.id)
  );

  const goNext = () =>
    setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));

  const handleContinue = async () => {
    setValue("verificationMethod", method);
    if (method === "manual") {
      setValue("digilocker", { connected: false, fields: [] });
      return goNext();
    }
    setLoading(true);
    try {
      const data = await fetchDigiLockerData(selectedDocs);
      const fields = [];
      Object.entries(data || {}).forEach(([key, value]) => {
        if (value) {
          setValue(key, value, { shouldValidate: true });
          fields.push(key);
        }
      });
      // Class 10/12 come from DigiLocker; leave a blank entry for the highest degree
      if (Array.isArray(data?.education)) {
        setValue("education", [
          ...data.education,
          { institute: "", degree: "", yearOfPassing: "", grade: "", pincode: "", address: "" },
        ]);
      }
      const educationFetched = Array.isArray(data?.education)
        ? data.education.length
        : 0;
      setValue("digilocker", {
        connected: true,
        fields: fields.filter(f => f !== "education"),
        educationFetched,
        certificates: selectedDocs.includes("certificates"),
      });
      goNext();
    } catch (e) {
      // Nothing was fetched: the candidate fills the form in manually
      showError("Could not reach DigiLocker. Please enter your details manually.");
      setValue("digilocker", { connected: false, fields: [] });
    } finally {
      setLoading(false);
    }
  };

  const card = selected =>
    `block p-5 rounded-xl border cursor-pointer transition-colors ${
      selected
        ? "border-2 border-[#1f6f82] bg-[#F2F9FB]"
        : "border-[#E5E7EB] bg-white hover:border-[#1f6f82]"
    }`;

  return (
    <div className="anim-fade-up px-4 md:px-[7%] grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6 items-start">
      <div className="bg-white rounded-xl border border-[#E5E7EB] p-7">
        <h2 className="text-[20px] font-bold text-[#0f1b24]">
          How would you like to verify your details?
        </h2>
        <p className="text-[14px] text-[#5b6470] mt-1">
          You can switch to manual entry at any time.
        </p>

        <div className="mt-5 flex flex-col gap-4" role="radiogroup">
          <label className={card(method === "digilocker")}>
            <div className="flex items-start gap-3">
              <input
                type="radio"
                name="verificationMethod"
                checked={method === "digilocker"}
                onChange={() => setValue("verificationMethod", "digilocker")}
                className="mt-1.5 w-4 h-4 accent-[#1f6f82]"
              />
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-[16px]">
                    Continue with DigiLocker
                  </span>
                  <span className="text-[11px] font-semibold text-[#166534] bg-[#DCFCE7] rounded-full px-2 py-0.5">
                    Recommended · ~8 min
                  </span>
                </div>
                <p className="text-[14px] text-[#4b5563] mt-1.5">
                  Sign in with your Aadhaar-linked mobile. We fetch verified
                  copies, so you type and upload less.
                </p>
                <div className="flex flex-wrap gap-2 mt-3 min-h-[26px]">
                  {tags.length ? (
                    tags.map(t => (
                      <span
                        key={t.id}
                        className="text-[12px] text-[#1f6f82] bg-[#E3F1F4] rounded px-2.5 py-1"
                      >
                        {t.tag}
                      </span>
                    ))
                  ) : (
                    <span className="text-[12px] text-[#6B7280]">
                      Tick the documents you have on the right to see what we
                      will fetch.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </label>

          <label className={card(method === "manual")}>
            <div className="flex items-start gap-3">
              <input
                type="radio"
                name="verificationMethod"
                checked={method === "manual"}
                onChange={() => setValue("verificationMethod", "manual")}
                className="mt-1.5 w-4 h-4 accent-[#1f6f82]"
              />
              <div>
                <div className="font-semibold text-[16px]">
                  Enter details manually
                </div>
                <p className="text-[14px] text-[#4b5563] mt-1.5">
                  Type your details and upload scanned documents yourself. HR
                  verifies them during review (~20 min).
                </p>
              </div>
            </div>
          </label>
        </div>

        <div className="flex items-center gap-2.5 mt-5 border border-[#E5E7EB] rounded-lg px-4 py-3 text-[13px] text-[#4b5563] bg-[#FAFAFB]">
          <ShieldCheck size={16} className="text-[#1f6f82] shrink-0" />
          Viyani only reads the documents listed above, with your consent.
          Aadhaar is stored masked (last 4 digits).
        </div>

        <div className="border-t border-[#E5E7EB] mt-6 pt-5 flex justify-end">
          <button
            type="button"
            onClick={handleContinue}
            disabled={loading}
            className={`px-6 py-3 bg-[#1f6f82] text-white rounded-lg flex items-center gap-2 text-[14px] font-semibold ${
              loading ? "opacity-60 cursor-wait" : "cursor-pointer"
            }`}
          >
            {loading
              ? "Connecting…"
              : method === "digilocker"
              ? "Connect DigiLocker"
              : "Continue"}
            {!loading && <ArrowRight size={16} />}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
        <h3 className="font-bold text-[16px] text-[#0f1b24]">
          Keep these handy
        </h3>
        <p className="text-[13px] text-[#5b6470] mt-1.5 mb-4">
          Requested by HR for your role. PDF, JPG or PNG, up to 5 MB each.
        </p>
        <div className="flex flex-col gap-3">
          {HANDY_DOCUMENTS.map(d => (
            <label
              key={d.id}
              className="flex items-center gap-3 cursor-pointer text-[14px]"
            >
              <Checkbox
                checked={selectedDocs.includes(d.id)}
                onChange={() => toggleDoc(d.id)}
              />
              <span className="flex-1 leading-5">{d.label}</span>
              <span
                className={`text-[11px] font-semibold rounded px-2 py-0.5 ${
                  d.digilocker
                    ? "text-[#1f6f82] bg-[#E3F1F4]"
                    : "text-[#4b5563] bg-[#F3F4F6]"
                }`}
              >
                {d.digilocker ? "DigiLocker" : "Upload"}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VerificationMethod;
