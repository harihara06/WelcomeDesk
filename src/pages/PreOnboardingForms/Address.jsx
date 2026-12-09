import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import AntdInput from "../../components/Forms/AntdInput";
import AntdSelect from "../../components/Forms/AntdSelect";
import { Checkbox } from "antd";
import { pincodeRules } from "../../utility/validationRules";
import { lookupPincode } from "../../utility/lookups";
import {
  StepCard,
  StepFooter,
  SectionTitle,
  Pill,
  fieldCls,
} from "./StepLayout";

const COUNTRIES = [
  { label: "India", value: "india" },
  { label: "USA", value: "usa" },
];
const CITIES = [
  { label: "Chennai", value: "chennai" },
  { label: "Delhi", value: "delhi" },
];

const AddressSection = ({ prefix, control, setValue, disabled, placeholders }) => {
  const [detected, setDetected] = useState("");

  // Typing a 6-digit PIN code fills state (and city when it is one of the options)
  const onPincode = async e => {
    const pin = e.target.value;
    if (!/^\d{6}$/.test(pin)) return setDetected("");
    const info = await lookupPincode(pin);
    if (!info) return setDetected("");
    setDetected(`${info.area}, ${info.district} — auto-detected`);
    setValue(`${prefix}.state`, info.state, { shouldValidate: true });
    const city = CITIES.find(
      c => c.label.toLowerCase() === info.district.toLowerCase()
    );
    if (city) setValue(`${prefix}.city`, city.value, { shouldValidate: true });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-4">
      <div>
        <AntdInput
          name={`${prefix}.pincode`}
          control={control}
          label="PIN code"
          isMandatory
          placeholder={placeholders.pincode}
          rules={pincodeRules("Pincode is required")}
          inputProps={{ maxLength: 6, onChange: onPincode }}
          inputClassName={fieldCls}
          disabled={disabled}
        />
        {detected && (
          <p className="text-[12px] text-[#5b6470] mt-1">{detected}</p>
        )}
      </div>
      <AntdInput
        name={`${prefix}.addressLine1`}
        maxLength={100}
        control={control}
        isMandatory
        label="Address line 1"
        placeholder={placeholders.line1}
        inputClassName={fieldCls}
        disabled={disabled}
      />
      <AntdInput
        name={`${prefix}.addressLine2`}
        maxLength={100}
        control={control}
        label="Address line 2"
        placeholder="Ex: T. Nagar"
        inputClassName={fieldCls}
        disabled={disabled}
      />
      <AntdSelect
        name={`${prefix}.city`}
        control={control}
        placeholder="Select City"
        isMandatory
        label="City"
        options={CITIES}
        selectClassName="mt-1.5! h-[46px]!"
        disabled={disabled}
      />
      <AntdInput
        name={`${prefix}.state`}
        maxLength={40}
        control={control}
        placeholder="Ex: Tamil Nadu"
        isMandatory
        label="State"
        inputClassName={fieldCls}
        disabled={disabled}
      />
      <AntdSelect
        name={`${prefix}.country`}
        control={control}
        placeholder="Select Country"
        label="Country"
        options={COUNTRIES}
        selectClassName="mt-1.5! h-[46px]!"
        disabled={disabled}
      />
    </div>
  );
};

const Address = ({ setCurrentStep, steps }) => {
  const { control, handleSubmit, watch, setValue, trigger } = useFormContext();
  const [sameAsPermanent, setSameAsPermanent] = useState(false);
  const permanent = watch("permanent");
  const digilocker = watch("digilocker");
  const prefilled = !!digilocker?.fields?.some(f => f.startsWith("permanent."));

  const handleNext = async () => {
    const required = ["addressLine1", "state", "city", "pincode"];
    const names = ["permanent", "temporary"].flatMap(group =>
      required.map(key => `${group}.${key}`)
    );
    if (await trigger(names, { shouldFocus: true })) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  };

  // Live sync while "same as permanent" is ticked
  useEffect(() => {
    if (sameAsPermanent) setValue("temporary", permanent);
  }, [permanent, sameAsPermanent, setValue]);

  const handleSameAddress = e => {
    const checked = e.target.checked;
    setSameAsPermanent(checked);
    if (!checked) {
      setValue("temporary", {
        addressLine1: "",
        addressLine2: "",
        country: null,
        state: null,
        city: null,
        pincode: null,
      });
    }
  };

  return (
    <StepCard
      title="Address"
      subtitle="Start with the PIN code — we fill in city and state for you."
    >
      <form onSubmit={handleSubmit(() => {})}>
        <SectionTitle
          right={prefilled && <Pill>Pre-filled from Aadhaar · you can edit</Pill>}
        >
          Permanent address
        </SectionTitle>
        <AddressSection
          prefix="permanent"
          control={control}
          setValue={setValue}
          placeholders={{ pincode: "Ex: 600001", line1: "Ex: 12, North Street" }}
        />

        <div className="border-t border-[#E5E7EB] my-7" />

        <SectionTitle
          right={
            <label className="flex items-center gap-2 text-[14px] text-[#374151] cursor-pointer">
              <Checkbox checked={sameAsPermanent} onChange={handleSameAddress} />
              Same as permanent address
            </label>
          }
        >
          Current address
        </SectionTitle>
        <AddressSection
          prefix="temporary"
          control={control}
          setValue={setValue}
          disabled={sameAsPermanent}
          placeholders={{ pincode: "Ex: 560100", line1: "Ex: 12, South Street" }}
        />

        <StepFooter
          onPrevious={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
          onNext={handleNext}
        />
      </form>
    </StepCard>
  );
};

export default Address;
