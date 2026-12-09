import React from "react";
import { useFormContext } from "react-hook-form";
import BankIcon from "../../assets/images/BankDetails.svg";
import AntdInput from "../../components/Forms/AntdInput";
import AntdSelect from "../../components/Forms/AntdSelect";
import ValidatedInput from "../../components/Forms/ValidatedInput";
import { ChevronRight, ChevronLeft } from "lucide-react";

const digitsOnly = v => v.replace(/\D/g, "");
const upperAlnum = v => v.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();

const BankDetails = ({ setCurrentStep, steps }) => {
  const { control, handleSubmit, getValues, trigger } = useFormContext();
  const onSubmit = () => {};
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
  return (
    <div className="anim-fade-up w-[92%] md:w-[85%] lg:w-[70%] m-auto bg-white rounded-2xl border  border-gray-200  p-4 sm:p-7  mt-8!">
      <div className="flex ">
        <img src={BankIcon} className="w-[2.6rem]" />
        <div className="ml-3">
          <div className="font-semibold text-[18px]">Bank Details</div>
          <div className="text-gray-400 font-extralight">
            Provide your bank account details for salary payment
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
          {/* Bank Name */}
          <div>
            <label className="text-[16px]">
              Bank Name <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="bankName"
              control={control}
              placeholder="Ex: Indian Overseas Bank"
              rules={{ required: "Bank name is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Account Holder Name */}
          <div>
            <label className="text-[16px]">
              Account Holder Name <span className="text-[#FB2C36]">*</span>
            </label>
            <AntdInput
              name="accountHolderName"
              control={control}
              placeholder="Ex: Priya Sharma"
              rules={{ required: "Account holder name is required" }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Account Number */}
          <div>
            <label className="text-[16px]">
              Account Number <span className="text-[#FB2C36]">*</span>
            </label>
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
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Confirm Account Number */}
          <div>
            <label className="text-[16px]">
              Confirm Account Number <span className="text-[#FB2C36]">*</span>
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
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* IFSC Code */}
          <div>
            <label className="text-[16px]">
              IFSC Code <span className="text-[#FB2C36]">*</span>
            </label>
            <ValidatedInput
              name="ifscCode"
              control={control}
              placeholder="Ex: IOBA0001375"
              maxLength={11}
              transform={upperAlnum}
              rules={{
                required: "IFSC code is required",
                pattern: {
                  value: /^[A-Z]{4}0[A-Z0-9]{6}$/,
                  message: "IFSC format: 4 letters, 0, then 6 letters/digits",
                },
              }}
              inputClassName="mt-2! rounded-[14px]"
            />
          </div>

          {/* Account Type */}
          <div>
            <label className="text-[16px]">Account Type</label>
            <AntdSelect
              name="accountType"
              control={control}
              placeholder="Select Account Type"
              options={[
                { label: "Savings", value: "savings" },
                { label: "Current", value: "current" },
                { label: "Salary", value: "salary" },
              ]}
              selectClassName="mt-2! "
            />
          </div>
        </div>

        <div className="flex justify-end mt-10">
          <button
            onClick={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
            className="px-6 py-2 bg-white rounded-xl border border-[#D1D5DC] text-[#1E899F] flex items-center text-base cursor-pointer"
          >
            <ChevronLeft size={18} className="text-[#1E899F]" /> Previous
          </button>

          <button

            type="button"

            onClick={handleNext}
            className="px-6 py-2 bg-[#1E899F] text-white rounded-xl flex items-center ml-4 cursor-pointer"
          >
            Next Step <ChevronRight size={18} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default BankDetails;
