import { Collapse, Checkbox } from "antd";
import { Trash2 } from "lucide-react";
import { useFormContext, useFieldArray, Controller } from "react-hook-form";
import AntdInput from "../../components/Forms/AntdInput";
import AntdSelect from "../../components/Forms/AntdSelect";
import { StepCard, StepFooter, AddDashed, Pill, fieldCls } from "./StepLayout";
import { useState } from "react";

import { phoneRules } from "../../utility/validationRules";
const { Panel } = Collapse;
const MAX_COMPANIES = 2;

const KNOW_OPTIONS = [
  "Former manager",
  "Current manager",
  "Colleague",
  "Client",
  "Mentor / professor",
].map(v => ({ label: v, value: v }));

const defaultReference = {
  name: "",
  relationship: undefined,
  designation: "",
  company: "",
  mobile: "",
  email: "",
};

const References = ({ setCurrentStep, steps }) => {
  const { control, trigger, getFieldState, watch } = useFormContext();
  const references = watch("references") || [];
  const added = references.filter(r => r?.name && r?.mobile).length;
  const [activeKey, setActiveKey] = useState(["0"]);
  const { fields, append, remove } = useFieldArray({
    control,
    name: "references",
  });

  const handleNext = async () => {
    const keys = ["name", "mobile"];
    const names = fields.flatMap((_, i) => keys.map(k => `references.${i}.${k}`));
    const ok = await trigger([...names, "referencesConsent"], {
      shouldFocus: true,
    });
    if (ok) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
      return;
    }
    // open the first reference that has an error
    const bad = fields.findIndex((_, i) =>
      keys.some(k => getFieldState(`references.${i}.${k}`).error)
    );
    if (bad >= 0) setActiveKey([String(bad)]);
  };

  const addReference = () => {
    if (fields.length < MAX_COMPANIES) {
      append(defaultReference);
      setActiveKey([String(fields.length)]);
    }
  };

  return (
    <StepCard
      title="References"
      subtitle="At least 1 professional reference — ideally a former manager. Not a family member."
      right={
        <Pill tone={added >= 1 ? "green" : "amber"}>
          {Math.min(added, 1)} of 1 required added
        </Pill>
      }
    >
      <Collapse
        accordion
        expandIconPosition="end"
        className="bg-transparent space-y-4"
        activeKey={activeKey}
        onChange={key => setActiveKey([key])}
      >
        {fields.map((item, index) => (
          <Panel
            header={`Reference ${index + 1}`}
            key={String(index)}
            extra={
              fields.length > 1 && (
                <Trash2
                  size={18}
                  className="text-red-500"
                  onClick={e => {
                    e.stopPropagation();
                    remove(index);
                  }}
                />
              )
            }
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-4">
              <AntdInput
                name={`references.${index}.name`}
                maxLength={60}
                control={control}
                label="Full name"
                isMandatory
                placeholder="Ex: Suresh Kumar"
                inputClassName={fieldCls}
              />
              <AntdSelect
                name={`references.${index}.relationship`}
                control={control}
                label="How do you know them?"
                placeholder="Select"
                options={KNOW_OPTIONS}
                selectClassName="mt-1.5! h-[46px]!"
              />
              <AntdInput
                name={`references.${index}.designation`}
                maxLength={80}
                control={control}
                label="Designation"
                placeholder="Ex: Project Manager"
                inputClassName={fieldCls}
              />
              <AntdInput
                name={`references.${index}.company`}
                maxLength={100}
                control={control}
                label="Company"
                placeholder="Ex: ABC Pvt Ltd"
                inputClassName={fieldCls}
              />
              <AntdInput
                name={`references.${index}.mobile`}
                control={control}
                label="Mobile number"
                isMandatory
                rules={phoneRules("Mobile Number is required")}
                inputProps={{ maxLength: 10 }}
                placeholder="Ex: 9876543210"
                inputClassName={fieldCls}
              />
              <div>
                <AntdInput
                  name={`references.${index}.email`}
                  maxLength={100}
                  control={control}
                  label="Official email"
                  placeholder="Ex: suresh.kumar@abc.com"
                  inputClassName={fieldCls}
                />
                <p className="text-[12px] text-[#5b6470] mt-1">
                  Work email helps faster verification
                </p>
              </div>
            </div>
          </Panel>
        ))}
      </Collapse>

      <AddDashed
        onClick={addReference}
        disabled={fields.length >= MAX_COMPANIES}
      >
        + Add another reference
      </AddDashed>

      <Controller
        name="referencesConsent"
        control={control}
        rules={{ validate: v => !!v || "Please confirm to continue" }}
        render={({ field, fieldState: { error } }) => (
          <div className="mt-5">
            <label className="flex items-center gap-2.5 text-[14px] text-[#374151] cursor-pointer">
              <Checkbox
                checked={!!field.value}
                onChange={e => field.onChange(e.target.checked)}
              />
              I’ve told my references that Viyani or its verification partner
              may contact them.
            </label>
            {error && (
              <p className="text-red-500 text-xs mt-1">{error.message}</p>
            )}
          </div>
        )}
      />

      <StepFooter
        onPrevious={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
        onNext={handleNext}
      />
    </StepCard>
  );
};

export default References;
