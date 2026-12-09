import React, { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import AntdInput from "../../components/Forms/AntdInput";
import AntdSelect from "../../components/Forms/AntdSelect";
import ValidatedInput from "../../components/Forms/ValidatedInput";
import { lookupIfsc, verifyBankAccount } from "../../utility/lookups";
import { Check } from "lucide-react";
import { StepCard, StepFooter, fieldCls } from "./StepLayout";

const digitsOnly = v => v.replace(/\D/g, "");
const upperAlnum = v => v.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
const IFSC_RE = /^[A-Z]{4}0[A-Z0-9]{6}$/;

const BankDetails = ({ setCurrentStep, steps }) => {
  const { control, handleSubmit, getValues, setValue, watch, trigger } =
    useFormContext();
  const ifsc = watch("ifscCode");
  const account = watch("accountNumber");
  const confirm = watch("confirmAccountNumber");
  const fullName = watch("fullName");
  const [ifscInfo, setIfscInfo] = useState(null); // { bank, branch, city }
  const holder = watch("accountHolderName");
  const bankVerified = watch("bankVerified");
  const [verifying, setVerifying] = useState(false);
  const [nameAtBank, setNameAtBank] = useState("");

  // A valid IFSC fills the bank name; if the lookup fails it stays editable
  useEffect(() => {
    if (!IFSC_RE.test(ifsc || "")) return setIfscInfo(null);
    let cancelled = false;
    lookupIfsc(ifsc).then(info => {
      if (cancelled) return;
      setIfscInfo(info);
      if (info?.bank) setValue("bankName", info.bank, { shouldValidate: true });
    });
    return () => {
      cancelled = true;
    };
  }, [ifsc, setValue]);

  // Salary account must be in the candidate's own name: start from their name
  useEffect(() => {
    if (fullName && !getValues("accountHolderName")) {
      setValue("accountHolderName", fullName);
    }
  }, [fullName, getValues, setValue]);

  // Once IFSC + matching account numbers are in, verify the account automatically
  const readyToVerify =
    IFSC_RE.test(ifsc || "") &&
    /^\d{9,18}$/.test(account || "") &&
    account === confirm &&
    !!holder;
  useEffect(() => {
    if (!readyToVerify || bankVerified) return;
    let cancelled = false;
    setVerifying(true);
    verifyBankAccount({ accountHolderName: holder }).then(res => {
      if (cancelled) return;
      setVerifying(false);
      if (res) {
        setNameAtBank(res.nameAtBank);
        setValue("bankVerified", true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [readyToVerify, holder, bankVerified, setValue]);

  const changeAccount = () => {
    setValue("accountNumber", "");
    setValue("confirmAccountNumber", "");
    setValue("bankVerified", false);
    setNameAtBank("");
  };

  const handleNext = async () => {
    const names = [
      "bankName",
      "accountHolderName",
      "accountNumber",
      "confirmAccountNumber",
      "ifscCode",
    ];
    if (await trigger(names, { shouldFocus: true })) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  };

  const match = !!confirm && confirm === account;

  return (
    <StepCard
      title="Bank details"
      subtitle="Your salary is paid into this account. It must be in your own name."
    >
      <form onSubmit={handleSubmit(() => {})}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-4">
          <div>
            <label className="text-[13px] font-medium">IFSC code <span className="text-[#FB2C36]">*</span></label>
            <ValidatedInput
              name="ifscCode"
              control={control}
              placeholder="Ex: IOBA0001375"
              maxLength={11}
              transform={upperAlnum}
              rules={{
                required: "IFSC code is required",
                pattern: {
                  value: IFSC_RE,
                  message: "IFSC format: 4 letters, 0, then 6 letters/digits",
                },
              }}
              inputClassName={fieldCls}
            />
            {ifscInfo && (
              <p className="text-[12px] text-[#5b6470] mt-1">
                {ifscInfo.bank} · {ifscInfo.branch}
              </p>
            )}
          </div>

          <div>
            <label className="text-[13px] font-medium">Bank name <span className="text-[#FB2C36]">*</span></label>
            <AntdInput
              name="bankName"
              maxLength={60}
              control={control}
              placeholder="Ex: Indian Overseas Bank"
              rules={{ required: "Bank name is required" }}
              disabled={!!ifscInfo?.bank}
              inputClassName={
                fieldCls + (ifscInfo?.bank ? " bg-[#F3F4F6]!" : "")
              }
            />
            {ifscInfo?.bank && (
              <p className="text-[12px] text-[#5b6470] mt-1">Filled from IFSC</p>
            )}
          </div>

          <div>
            <label className="text-[13px] font-medium">Account type</label>
            <AntdSelect
              name="accountType"
              control={control}
              placeholder="Select Account Type"
              options={[
                { label: "Savings", value: "savings" },
                { label: "Current", value: "current" },
                { label: "Salary", value: "salary" },
              ]}
              selectClassName="mt-1.5! h-[46px]!"
            />
          </div>

          <div>
            <label className="text-[13px] font-medium">Account number <span className="text-[#FB2C36]">*</span></label>
            <ValidatedInput
              name="accountNumber"
              control={control}
              placeholder="Ex: 137501000015637"
              maxLength={18}
              transform={digitsOnly}
              rules={{
                required: "Account number is required",
                pattern: {
                  value: /^\d{9,18}$/,
                  message: "Account number must be 9 to 18 digits",
                },
              }}
              inputClassName={fieldCls}
            />
          </div>

          <div>
            <label className="text-[13px] font-medium">
              Confirm account number <span className="text-[#FB2C36]">*</span>
            </label>
            <ValidatedInput
              name="confirmAccountNumber"
              control={control}
              placeholder="Ex: 137501000015637"
              maxLength={18}
              transform={digitsOnly}
              rules={{
                required: "Please re-enter the account number",
                validate: v =>
                  v === getValues("accountNumber") ||
                  "Account numbers do not match",
              }}
              inputClassName={fieldCls}
            />
            {match && (
              <p className="text-[12px] text-[#16A34A] mt-1">Numbers match</p>
            )}
          </div>

          <div>
            <label className="text-[13px] font-medium">
              Account holder name <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="accountHolderName"
              maxLength={60}
              control={control}
              placeholder="Ex: Priya Sharma"
              rules={{ required: "Account holder name is required" }}
              inputClassName={fieldCls}
            />
          </div>
        </div>

        {verifying && (
          <div className="mt-5 border border-[#E5E7EB] rounded-xl px-5 py-4 text-[14px] text-[#5b6470]">
            Verifying your account with a ₹1 test deposit…
          </div>
        )}
        {bankVerified && !verifying && (
          <>
            <div className="mt-5 flex items-center gap-4 border border-[#86EFAC] bg-[#F0FDF4] rounded-xl px-5 py-4">
              <span className="w-9 h-9 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                <Check size={18} />
              </span>
              <div className="flex-1 text-[14px]">
                <div className="font-semibold">Account verified</div>
                <div>
                  ₹1 test deposit succeeded · Name at bank:{" "}
                  <b>{nameAtBank || (holder || "").toUpperCase()}</b>
                  {fullName &&
                  (nameAtBank || holder || "").toUpperCase() ===
                    fullName.toUpperCase()
                    ? " · matches your Aadhaar name"
                    : ""}
                </div>
              </div>
              <button
                type="button"
                onClick={changeAccount}
                className="px-4 py-2 bg-white border border-[#D1D5DC] rounded-lg text-[13px] cursor-pointer"
              >
                Change account
              </button>
            </div>
            <p className="text-[13px] text-[#5b6470] mt-4">
              Bank proof upload is no longer required — the account was
              verified automatically.
            </p>
          </>
        )}
        <StepFooter
          onPrevious={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
          onNext={handleNext}
        />
      </form>
    </StepCard>
  );
};

export default BankDetails;
