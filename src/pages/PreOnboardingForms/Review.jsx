import React, { useState } from "react";
import { useFormContext } from "react-hook-form";
import { CircleCheckBig, ChevronLeft, Pencil } from "lucide-react";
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
  // hide labels without a value, and hide the whole card when nothing is filled
  const filledRows = rows.filter(([, value]) => !isEmpty(value));
  if (!filledRows.length) return null;
  return (
    <div className="bg-gray-50 rounded-lg p-5 mb-4">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-medium">{title}</h3>
        <div
          className="rounded-xl border border-[#D1D5DC] px-2 py-1 text-gray-400 flex items-center gap-1 cursor-pointer text-[14px] bg-white"
          onClick={() => setCurrentStep(step)}
        >
          <Pencil size={13} className="text-gray-400" />
          Edit
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-1 sm:gap-y-2 text-sm">
        {filledRows.map(([name, value]) => (
          <React.Fragment key={name}>
            <div className="text-gray-500">{name}:</div>
            <div className="break-words">{show(value)}</div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

const Review = ({ setCurrentStep }) => {
  const [isChecked, setIsChecked] = useState(false);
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
    if (!isChecked) {
      setShowError(true);
      return;
    }
    handleSuccessModal(true);
  };
  const files = v.documentFiles || {};
  const isFresher = v.experienceType === "fresher";

  return (
    <div className="anim-fade-up w-[92%] md:w-[85%] lg:w-[70%] m-auto bg-white rounded-2xl border  border-gray-200  p-4 sm:p-7 mt-8!">
      <div className="flex items-start gap-3 mb-6">
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#E6F4F1] text-[#2C8C7C]">
          ✓
        </div>
        <div>
          <h2 className="text-lg font-semibold">Review</h2>
          <p className="text-sm text-gray-500 max-w-xl">
            Please review all the information you've entered. Use the Edit
            button on a section to make any changes.
          </p>
        </div>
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
            ["Year of Passing", e?.yearOfPassing],
            ["Percentage / CGPA / Grade", e?.grade],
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

      <div
        className={`border bg-[#FFF8E6] rounded-lg p-4 mb-6 ${
          showError ? "border-red-500" : "border-[#F4D27A]"
        }`}
      >
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => {
              setIsChecked(!isChecked);
              setShowError(false);
            }}
            className="mt-1"
          />

          <div>
            <div className="font-medium text-sm mb-1">Declaration</div>
            <p className="text-sm text-gray-600">
              I hereby declare that all the information provided by me in this
              form is true, complete and correct to the best of my knowledge and
              belief. I understand that any false information or
              misrepresentation may result in the rejection of my application or
              termination of employment.
            </p>
              {showError && (
                <p className="text-red-500 text-xs mt-2">
                  Please accept the declaration before submitting
                </p>
              )}
          </div>
        </label>
      </div>

      <div className="flex justify-end mt-10">
        <button
          onClick={() => setCurrentStep((prev) => Math.max(prev - 1, 0))}
          className="px-6 py-2 bg-white rounded-xl border border-[#D1D5DC] text-[#1E899F] flex items-center text-base cursor-pointer"
        >
          <ChevronLeft size={18} className="text-[#1E899F]" /> Previous
        </button>

        <button
          onClick={handleSubmit}
          className="px-6 py-2 bg-[#1E899F] text-white rounded-xl flex items-center ml-4 cursor-pointer"
        >
          Submit Application <CircleCheckBig size={18} className="ml-2" />
        </button>
      </div>
      {/* {toggleModal && <SuccessModal visible={toggleModal} />} */}
    </div>
  );
};

export default Review;
