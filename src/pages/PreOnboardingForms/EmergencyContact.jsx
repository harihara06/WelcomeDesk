import React, { useState } from "react";
import { Trash2 } from "lucide-react";
import { useFormContext } from "react-hook-form";
import AntdInput from "../../components/Forms/AntdInput";
import { phoneRules } from "../../utility/validationRules";
import { StepCard, StepFooter, AddDashed, fieldCls } from "./StepLayout";

const EmergencyContact = ({ setCurrentStep, steps }) => {
  const { control, handleSubmit, trigger, getValues, setValue, watch } =
    useFormContext();
  // Secondary contact is optional; once added, its required fields are validated
  const [showSecondary, setShowSecondary] = useState(
    () => !!getValues("secondaryContact")?.name
  );
  const primaryPhone = watch("emergencyPhone");

  const removeSecondary = () => {
    setValue("secondaryContact", undefined);
    setShowSecondary(false);
  };
  const handleNext = async () => {
    const names = ["emergencyName", "emergencyPhone", "emergencyRelationship"];
    if (showSecondary) {
      names.push(
        "secondaryContact.name",
        "secondaryContact.relationship",
        "secondaryContact.phone"
      );
    }
    if (await trigger(names, { shouldFocus: true })) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  };
  return (
    <StepCard
      title="Emergency contact"
      subtitle="Who should we call if something happens at work?"
    >
      <form onSubmit={handleSubmit(() => {})}>
        <fieldset className="border border-[#E5E7EB] rounded-xl px-5 pb-5 pt-1">
          <legend className="px-2 font-semibold text-[14px]">
            Primary contact
          </legend>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-4">
            <AntdInput
              name="emergencyName"
              maxLength={60}
              control={control}
              label="Full name"
              isMandatory
              placeholder="Ex: Rajesh Sharma"
              rules={{ required: "Contact person name is required" }}
              inputClassName={fieldCls}
            />
            <AntdInput
              name="emergencyRelationship"
              maxLength={30}
              control={control}
              label="Relationship"
              isMandatory
              placeholder="Ex: Father"
              rules={{ required: "Relationship is required" }}
              inputClassName={fieldCls}
            />
            <div>
              <AntdInput
                name="emergencyPhone"
                control={control}
                label="Mobile number"
                isMandatory
                placeholder="Ex: 9876543210"
                rules={phoneRules("Contact person phone is required")}
                inputProps={{ maxLength: 10 }}
                inputClassName={fieldCls}
              />
              <p className="text-[12px] text-[#5b6470] mt-1">
                Must be different from your own number
              </p>
            </div>
            <AntdInput
              name="emergencyEmail"
              maxLength={100}
              control={control}
              label="Email"
              placeholder="Ex: rajesh.sharma@gmail.com"
              inputClassName={fieldCls}
            />
          </div>
        </fieldset>
        {showSecondary && (
          <fieldset className="border border-[#E5E7EB] rounded-xl px-5 pb-5 pt-1 mt-5">
            <legend className="px-2 font-semibold text-[14px]">
              Secondary contact
            </legend>
            <div className="flex justify-end -mt-3 mb-1">
              <button
                type="button"
                onClick={removeSecondary}
                aria-label="Remove secondary contact"
                className="text-red-500 cursor-pointer mt-2"
                >
                <Trash2 size={18} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-4">
              <AntdInput
                name="secondaryContact.name"
                maxLength={60}
                control={control}
                label="Full name"
                isMandatory
                placeholder="Ex: Lakshmi Sharma"
                rules={{ required: "Contact person name is required" }}
                inputClassName={fieldCls}
              />
              <AntdInput
                name="secondaryContact.relationship"
                maxLength={30}
                control={control}
                label="Relationship"
                isMandatory
                placeholder="Ex: Mother"
                rules={{ required: "Relationship is required" }}
                inputClassName={fieldCls}
              />
              <div>
                <AntdInput
                  name="secondaryContact.phone"
                  control={control}
                  label="Mobile number"
                  isMandatory
                  placeholder="Ex: 9876543210"
                  rules={{
                    ...phoneRules("Contact person phone is required"),
                    validate: v =>
                      v !== primaryPhone ||
                      "Must be different from the primary contact",
                  }}
                  inputProps={{ maxLength: 10 }}
                  inputClassName={fieldCls}
                />
              </div>
              <AntdInput
                name="secondaryContact.email"
                maxLength={100}
                control={control}
                label="Email"
                placeholder="Ex: lakshmi.sharma@gmail.com"
                inputClassName={fieldCls}
              />
            </div>
          </fieldset>
        )}
        {!showSecondary && (
          <AddDashed onClick={() => setShowSecondary(true)}>
            + Add secondary contact
          </AddDashed>
        )}
        <StepFooter
          onPrevious={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
          onNext={handleNext}
        />
      </form>
    </StepCard>
  );
};

export default EmergencyContact;
