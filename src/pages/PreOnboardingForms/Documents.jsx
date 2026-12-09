/* eslint-disable */
import React, { useState } from "react";
import { Modal, Checkbox } from "antd";
import { Trash2 } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { StepCard, StepFooter } from "./StepLayout";

const MAX_MB = 5;
const OK_TYPES = ["application/pdf", "image/jpeg", "image/png"];

const Tag = ({ tone, children }) => {
  const tones = {
    green: "text-[#166534] bg-[#DCFCE7]",
    red: "text-[#B91C1C] bg-[#FEE2E2]",
    grey: "text-[#4b5563] bg-[#F3F4F6]",
    purple: "text-[#6D28D9] bg-[#EDE9FE]",
    teal: "text-[#1f6f82] bg-[#E3F1F4]",
  };
  return (
    <span
      className={`text-[12px] font-semibold rounded-full px-3 py-1 whitespace-nowrap ${tones[tone]}`}
    >
      {children}
    </span>
  );
};

const Btn = ({ children, onClick, danger }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-4 py-2 bg-white border rounded-lg text-[13px] cursor-pointer ${
      danger ? "border-[#FCA5A5] text-red-600" : "border-[#D1D5DC] text-[#111827]"
    }`}
  >
    {children}
  </button>
);

const Documents = ({ setCurrentStep, steps }) => {
  const { watch, setValue } = useFormContext();
  const files = watch("documentFiles") || {};
  const signatures = watch("signatures") || {};
  const education = watch("education") || [];
  const companies = watch("companies") || [];
  const isFresher = watch("experienceType") === "fresher";
  const digilocker = watch("digilocker");
  const bankVerified = watch("bankVerified");
  const [errors, setErrors] = useState({}); // key -> message
  const [info, setInfo] = useState(null); // verified document being viewed
  const [signing, setSigning] = useState(null); // consent being signed
  const [agree, setAgree] = useState(false);

  const setFiles = updater => setValue("documentFiles", updater(files));
  const locked = f => !!digilocker?.fields?.includes(f);
  const fetchedCount = digilocker?.educationFetched ?? 0;

  const pick = (key, file) => {
    if (!file) return;
    if (!OK_TYPES.includes(file.type)) {
      return setErrors(e => ({ ...e, [key]: "Only PDF, JPG or PNG" }));
    }
    const mb = file.size / 1024 / 1024;
    if (mb > MAX_MB) {
      return setErrors(e => ({
        ...e,
        [key]: `File is ${mb.toFixed(1)} MB — max ${MAX_MB} MB`,
      }));
    }
    setErrors(e => {
      const n = { ...e };
      delete n[key];
      return n;
    });
    setFiles(prev => ({ ...prev, [key]: file }));
  };

  const remove = key => {
    setFiles(prev => {
      const n = { ...prev };
      delete n[key];
      return n;
    });
  };

  const preview = file => {
    const url = URL.createObjectURL(file);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // ---- document list (keys of the existing ones are unchanged) ----
  const kyc = [
    {
      key: "Aadhaar Card",
      title: "Aadhaar card",
      sub: "eAadhaar fetched with your consent",
      required: true,
      verified: locked("aadhaar") && "Verified · DigiLocker",
    },
    {
      key: "PAN Card",
      title: "PAN card",
      sub: "Front side, clearly readable",
      required: true,
      verified: locked("pan") && "Verified · DigiLocker",
    },
    {
      key: "Photo",
      title: "Passport-size photo",
      sub: "Plain light background, face clearly visible",
      required: true,
    },
    {
      key: "Bank Proof",
      title: "Bank proof",
      sub: bankVerified
        ? "Not needed — account verified by ₹1 deposit"
        : "Cancelled cheque or passbook",
      required: true,
      verified: bankVerified && "Verified · bank API",
    },
    {
      key: "Passport Copy",
      title: "Passport copy",
      sub: "Only if you hold a passport",
      required: false,
    },
  ];
  const edu = education.map((e, i) => ({
    key: `education-${i}`,
    title: e?.degree ? `${e.degree} certificate` : `Education ${i + 1}`,
    sub: [e?.institute, e?.yearOfPassing].filter(Boolean).join(" · "),
    required: true,
    verified: i < fetchedCount && "Verified · DigiLocker",
  }));
  const emp = isFresher
    ? []
    : companies
        .map((c, i) =>
          !c?.companyName
            ? null
            : c.currentlyWorking
            ? {
                key: `payslips-${i}`,
                title: `Last 3 payslips · ${c.companyName}`,
                sub: "One PDF or 3 files",
                required: true,
              }
            : {
                key: `relieving-${i}`,
                title: `Relieving letter · ${c.companyName}`,
                sub: "Previous employer",
                required: true,
              }
        )
        .filter(Boolean);
  const sign = [
    { key: "offer", title: "Offer letter", sub: "Viyani Technology Solutions" },
    { key: "bgv", title: "Background verification consent", sub: "Aadhaar OTP e-sign" },
    { key: "nda", title: "Non-disclosure agreement", sub: "Aadhaar OTP e-sign" },
  ].map(s => ({ ...s, required: true, isSign: true }));

  const all = [...kyc, ...edu, ...emp, ...sign];
  const requiredItems = all.filter(d => d.required);
  const isDone = d =>
    d.isSign ? !!signatures[d.key] : !!d.verified || !!files[d.key];
  const doneCount = requiredItems.filter(isDone).length;

  const doSign = () => {
    // TODO: replace with the real Aadhaar OTP e-sign flow
    setValue("signatures", {
      ...signatures,
      [signing.key]: new Date().toISOString(),
    });
    setSigning(null);
    setAgree(false);
  };

  const Row = ({ d }) => {
    const file = files[d.key];
    const err = errors[d.key];
    const signedAt = signatures[d.key];
    return (
      <div
        className={`flex items-center justify-between gap-4 rounded-xl border px-4 py-3.5 mb-3 ${
          err ? "border-[#FCA5A5] bg-[#FEF2F2]" : "border-[#E5E7EB] bg-white"
        }`}
      >
        <div>
          <div className="text-[14px]">
            <span className="font-semibold">{d.title}</span>
            <span
              className={`ml-2 text-[11px] font-semibold ${
                d.required ? "text-[#B45309]" : "text-[#6B7280]"
              }`}
            >
              {d.required ? "Required" : "Optional"}
            </span>
          </div>
          <div className="text-[13px] text-[#5b6470] mt-0.5">{d.sub}</div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap justify-end">
          {d.isSign ? (
            signedAt ? (
              <>
                <Tag tone="green">
                  ✓ Signed{" "}
                  {new Date(signedAt).toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </Tag>
                <Btn onClick={() => setInfo({ title: d.title, text: "You have signed this document." })}>
                  View
                </Btn>
              </>
            ) : (
              <>
                <Tag tone="purple">Awaiting your signature</Tag>
                <Btn onClick={() => setSigning(d)}>Review & sign</Btn>
              </>
            )
          ) : d.verified ? (
            <>
              <Tag tone="green">✓ {d.verified}</Tag>
              {!bankVerified || d.key !== "Bank Proof" ? (
                <Btn
                  onClick={() =>
                    setInfo({
                      title: d.title,
                      text: "This document was fetched and verified with your consent. No upload needed.",
                    })
                  }
                >
                  View
                </Btn>
              ) : null}
            </>
          ) : err ? (
            <>
              <Tag tone="red">{err}</Tag>
              <label>
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={e => {
                    pick(d.key, e.target.files[0]);
                    e.target.value = null;
                  }}
                />
                <span className="inline-block px-4 py-2 bg-white border border-[#D1D5DC] rounded-lg text-[13px] cursor-pointer">
                  Choose another file
                </span>
              </label>
            </>
          ) : file ? (
            <>
              <span className="text-[13px] bg-[#F3F4F6] rounded-md px-3 py-1.5 max-w-[220px] truncate">
                {file.name} · {(file.size / 1024 / 1024).toFixed(1)} MB
              </span>
              <Btn onClick={() => preview(file)}>Preview</Btn>
              <label>
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={e => {
                    pick(d.key, e.target.files[0]);
                    e.target.value = null;
                  }}
                />
                <span className="inline-block px-4 py-2 bg-white border border-[#D1D5DC] rounded-lg text-[13px] cursor-pointer">
                  Replace
                </span>
              </label>
              <span
                onClick={() => remove(d.key)}
                className="text-red-500 cursor-pointer"
              >
                <Trash2 size={16} />
              </span>
            </>
          ) : (
            <>
              <Tag tone="grey">Not uploaded</Tag>
              <label>
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={e => {
                    pick(d.key, e.target.files[0]);
                    e.target.value = null;
                  }}
                />
                <span className="inline-block px-4 py-2 bg-white border border-[#D1D5DC] rounded-lg text-[13px] cursor-pointer">
                  Upload files
                </span>
              </label>
            </>
          )}
        </div>
      </div>
    );
  };

  const Group = ({ title, items }) =>
    items.length ? (
      <div className="mt-6">
        <div className="text-[12px] font-bold tracking-wider text-[#4b5563] mb-3">
          {title}
        </div>
        {items.map(d => (
          <Row key={d.key} d={d} />
        ))}
      </div>
    ) : null;

  return (
    <StepCard
      title="Documents"
      subtitle={`PDF, JPG or PNG · max ${MAX_MB} MB each. Items verified by DigiLocker or bank need no upload.`}
      right={
        <div className="w-[200px]">
          <div className="text-[13px] font-semibold">
            {doneCount} of {requiredItems.length} complete
          </div>
          <div className="h-1.5 bg-[#E5E7EB] rounded-full mt-1.5 overflow-hidden">
            <div
              className="h-1.5 bg-[#1f6f82] rounded-full transition-[width]"
              style={{
                width: `${(doneCount / Math.max(requiredItems.length, 1)) * 100}%`,
              }}
            />
          </div>
        </div>
      }
    >
      <Group title="KYC DOCUMENTS" items={kyc} />
      <Group title="EDUCATION" items={edu} />
      <Group title="EMPLOYMENT" items={emp} />
      <Group title="SIGN & CONSENT" items={sign} />

      <StepFooter
        nextLabel="Review all details"
        onPrevious={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
        onNext={() =>
          setCurrentStep(prev => Math.min(prev + 1, steps.length - 1))
        }
      />

      <Modal
        open={!!info}
        title={info?.title}
        footer={null}
        onCancel={() => setInfo(null)}
        centered
      >
        <p>{info?.text}</p>
      </Modal>
      <Modal
        open={!!signing}
        title={signing?.title}
        okText="Sign"
        okButtonProps={{ disabled: !agree }}
        onOk={doSign}
        onCancel={() => {
          setSigning(null);
          setAgree(false);
        }}
        centered
      >
        <p className="text-[14px] text-[#4b5563]">
          Please read the document carefully. Signing is done with an OTP sent
          to your Aadhaar-linked mobile.
        </p>
        <Checkbox checked={agree} onChange={e => setAgree(e.target.checked)}>
          I have read and agree to sign this document.
        </Checkbox>
      </Modal>
    </StepCard>
  );
};

export default Documents;
