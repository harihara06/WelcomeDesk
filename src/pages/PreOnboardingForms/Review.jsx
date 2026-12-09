import React, { useState, useContext } from "react";
import { EditModeContext } from "./StepLayout";
import { useFormContext } from "react-hook-form";
import { Check, ArrowLeft } from "lucide-react";
import useAppStore from "../../store/useAppStore";

const show = (value) => {
  if (value === undefined || value === null || value === "") return "-";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value?.format === "function") return value.format("DD/MM/YYYY");
  return String(value);
};
const label = (value) =>
  value
    ? String(value).charAt(0).toUpperCase() + String(value).slice(1)
    : value;

const isEmpty = (value) =>
  value === undefined || value === null || value === "" || value === false;

const Section = ({ title, step, rows, setCurrentStep }) => {
  const { setEditing } = useContext(EditModeContext);
  // hide labels without a value, and hide the whole card when nothing is filled
  const filledRows = rows.filter(([, value]) => !isEmpty(value));
  if (!filledRows.length) return null;
  return (
    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center">
            <Check size={15} />
          </span>
          <h3 className="font-bold text-[16px] text-[#0f1b24]">{title}</h3>
        </div>
        <button
          type="button"
          className="rounded-lg border border-[#D1D5DC] px-4 py-2 text-[#1f6f82] font-semibold text-[13px] bg-white cursor-pointer"
          onClick={() => {
            setEditing(true);
            setCurrentStep(step);
          }}
        >
          Edit
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 text-[14px]">
        {filledRows.map(([name, value]) => (
          <div key={name}>
            <div className="text-[12px] text-[#5b6470]">{name}</div>
            <div className="font-medium break-words">{show(value)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Review = ({ setCurrentStep }) => {
  const [isChecked, setIsChecked] = useState(false);
  const [isChecked2, setIsChecked2] = useState(false);
  const [showError, setShowError] = useState(false);
  const { watch } = useFormContext();
  const v = watch();
  const handleSuccessModal = useAppStore((state) => state.handleSuccessModal);

  const p = v.permanent || {};
  const t = v.temporary || {};
  const addressRows = (a, prefix) => [
    [`${prefix} Address Line 1`, a.addressLine1],
    [`${prefix} Address Line 2`, a.addressLine2],
    [`${prefix} Country`, a.country],
    [`${prefix} State`, a.state],
    [`${prefix} City`, a.city],
    [`${prefix} Pincode`, a.pincode],
  ];
  const handleSubmit = () => {
    if (!isChecked || !isChecked2) {
      setShowError(true);
      return;
    }
    handleSuccessModal(true);
  };
  const files = v.documentFiles || {};
  const isFresher = v.experienceType === "fresher";

  const verifiedCount =
    (v.digilocker?.fields?.length || 0) +
    (v.digilocker?.educationFetched || 0) +
    (v.bankVerified ? 1 : 0);
  const sectionTitles = [
    v.verificationMethod,
    v.fullName || v.aadhaar || v.pan,
    p.addressLine1,
    v.emergencyName,
    isFresher || (v.companies || []).some(c => c?.companyName),
    (v.education || []).some(e => e?.institute),
    (v.references || []).some(x => x?.name),
    v.bankName,
    Object.keys(files).length,
  ];
  const sectionsDone = sectionTitles.filter(Boolean).length;
  const bothChecked = isChecked && isChecked2;

  return (
    <div className="anim-fade-up px-4 md:px-[7%] grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 items-start">
      <div className="flex flex-col gap-4">
        <div className="bg-white rounded-xl border border-[#E5E7EB] px-6 py-5">
          <h2 className="font-bold text-[20px] text-[#0f1b24]">
            Review your details
          </h2>
          <p className="text-[14px] text-[#5b6470] mt-1">
            Check everything once. After you submit, details are locked until HR
            reviews them.
          </p>
        </div>

        <Section
          title="Verification Method"
          step={0}
          setCurrentStep={setCurrentStep}
          rows={[
            [
              "Method",
              v.verificationMethod === "digilocker"
                ? "DigiLocker"
                : v.verificationMethod === "manual"
                  ? "Manual"
                  : "",
            ],
          ]}
        />

        <Section
          title="Personal Details"
          step={1}
          setCurrentStep={setCurrentStep}
          rows={[
            ["Full Name", v.fullName],
            ["Date of Birth", v.dob],
            ["Gender", label(v.gender)],
            ["Parent / Guardian Name", v.guardianName],
            ["Blood Group", v.bloodGroup],
            ["Height", v.height],
            ["Weight", v.weight],
            ["Nationality", v.nationality],
            ["Marital Status", label(v.maritalStatus)],
            ["Differently Abled", !!v.differentlyAbled],
            ["Aadhaar Number", v.aadhaar],
            ["PAN Number", v.pan],
            ["UAN Number", v.uan],
            ["ESIC Number", v.esic],
            ["Passport Number", v.passportNumber],
            ["Passport Expiry", v.passportExpiry],
          ]}
        />

        <Section
          title="Address"
          step={2}
          setCurrentStep={setCurrentStep}
          rows={[...addressRows(p, "Permanent"), ...addressRows(t, "Temporary")]}
        />

        <Section
          title="Emergency Contact"
          step={3}
          setCurrentStep={setCurrentStep}
          rows={[
            ["Contact Person Name", v.emergencyName],
            ["Email", v.emergencyEmail],
            ["Phone", v.emergencyPhone],
            ["Relationship", v.emergencyRelationship],
            ["Secondary Contact Name", v.secondaryContact?.name],
            ["Secondary Relationship", v.secondaryContact?.relationship],
            ["Secondary Phone", v.secondaryContact?.phone],
            ["Secondary Email", v.secondaryContact?.email],
          ]}
        />

        <Section
          title="Employment"
          step={4}
          setCurrentStep={setCurrentStep}
          rows={
            isFresher
              ? [["Experience", "Fresher"]]
              : [
                  ["Experience", "Experienced"],
                  [
                    "Total Experience",
                    v.experienceYears !== undefined ||
                    v.experienceMonths !== undefined
                      ? `${v.experienceYears ?? 0} years ${
                          v.experienceMonths ?? 0
                        } months`
                      : "",
                  ],
                ]
          }
        />
        {!isFresher &&
          (v.companies || []).map((c, i) => (
            <Section
              key={i}
              title={`Company ${i + 1}`}
              step={4}
              setCurrentStep={setCurrentStep}
              rows={[
                ["Company Name", c?.companyName],
                ["Location", c?.location],
                ["Designation", c?.designation],
                ["Location Type", c?.locationType],
                ["Employment Type", c?.employmentType],
                [
                  "Currently Working",
                  c?.currentlyWorking ? "Yes" : "No",
                ],
                ["Date of Joining", c?.joiningDate],
                ["Date of Exit", c?.exitDate],
                ["Annual CTC (INR)", c?.ctc],
                ["Reason for Relieving", c?.reason],
                ["Contact Person Name", c?.contactName],
                ["Contact Person Email", c?.contactEmail],
                ["Contact Person Phone", c?.contactPhone],
                ["Employer Address", c?.address],
                ["Employer Pincode", c?.pincode],
              ]}
            />
          ))}

        {(v.education || []).map((e, i) => (
          <Section
            key={i}
            title={`Education ${i + 1}`}
            step={5}
            setCurrentStep={setCurrentStep}
            rows={[
              ["Institute Name", e?.institute],
              ["Degree / Qualification", e?.degree],
              ["Specialization", e?.specialization],
              ["Mode", e?.mode],
              ["Year of Passing", e?.yearOfPassing],
              ["Percentage / CGPA / Grade", e?.grade],
              ["Institute City", e?.instituteCity],
              ["Institute Pincode", e?.pincode],
              ["Institute Address", e?.address],
            ]}
          />
        ))}

        {(v.references || []).map((ref, i) => (
          <Section
            key={i}
            title={`Reference ${i + 1}`}
            step={6}
            setCurrentStep={setCurrentStep}
            rows={[
              ["Name", ref?.name],
              ["How They Know You", ref?.relationship],
              ["Designation", ref?.designation],
              ["Company", ref?.company],
              ["Mobile Number", ref?.mobile],
              ["Official Email", ref?.email],
            ]}
          />
        ))}

        <Section
          title="Bank Details"
          step={7}
          setCurrentStep={setCurrentStep}
          rows={[
            ["Bank Name", v.bankName],
            ["Account Holder Name", v.accountHolderName],
            ["Account Number", v.accountNumber],
            ["IFSC Code", v.ifscCode],
            ["Account Type", label(v.accountType)],
            ["Branch Name", v.branchName],
          ]}
        />

        <Section
          title="Documents"
          step={8}
          setCurrentStep={setCurrentStep}
          rows={
            Object.keys(files).length
              ? Object.entries(files).map(([key, f]) => [
                  key.startsWith("education-")
                    ? `Education ${Number(key.split("-")[1]) + 1}`
                    : key,
                  f?.name,
                ])
              : [["Uploaded Files", ""]]
          }
        />

      </div>

      <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 lg:sticky lg:top-[140px]">
        <h3 className="font-bold text-[16px] text-[#0f1b24] mb-3">
          Ready to submit
        </h3>
        <div className="text-[14px] space-y-2 text-[#5b6470]">
          <div className="flex justify-between">
            <span>Sections complete</span>
            <b className="text-[#0f1b24]">
              {sectionsDone} / {sectionTitles.length}
            </b>
          </div>
          <div className="flex justify-between">
            <span>Documents uploaded</span>
            <b className="text-[#0f1b24]">{Object.keys(files).length}</b>
          </div>
          <div className="flex justify-between">
            <span>Auto-verified</span>
            <b className="text-[#0f1b24]">{verifiedCount}</b>
          </div>
        </div>

        <div className="border-t border-[#E5E7EB] mt-4 pt-4 space-y-3 text-[13px] text-[#374151]">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={() => {
                setIsChecked(!isChecked);
                setShowError(false);
              }}
              className="mt-1 accent-[#1f6f82]"
            />
            I declare that the information and documents I’ve provided are true
            and complete.
          </label>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={isChecked2}
              onChange={() => {
                setIsChecked2(!isChecked2);
                setShowError(false);
              }}
              className="mt-1 accent-[#1f6f82]"
            />
            I understand false information may lead to withdrawal of the offer.
          </label>
          {showError && !bothChecked && (
            <p className="text-red-500 text-xs">
              Please accept both declarations before submitting
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="w-full mt-4 px-6 py-3 bg-[#1f6f82] text-white rounded-lg text-[14px] font-semibold cursor-pointer"
        >
          Submit to HR
        </button>
        <button
          type="button"
          onClick={() => setCurrentStep(8)}
          className="w-full mt-3 px-6 py-3 bg-white border border-[#D1D5DC] rounded-lg text-[14px] flex items-center justify-center gap-2 cursor-pointer"
        >
          <ArrowLeft size={14} /> Back to documents
        </button>
      </div>
    </div>
  );
};

export default Review;
