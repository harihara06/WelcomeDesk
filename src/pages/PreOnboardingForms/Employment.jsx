import { Checkbox, Collapse, DatePicker } from "antd";
import TextArea from "antd/es/input/TextArea";
import { Trash2 } from "lucide-react";
import { useFormContext, useFieldArray, Controller } from "react-hook-form";
import AntdInput from "../../components/Forms/AntdInput";
import AntdSelect from "../../components/Forms/AntdSelect";
import { StepCard, StepFooter, AddDashed } from "./StepLayout";
import { useState } from "react";
import { phoneRules, pincodeRules } from "../../utility/validationRules";

const { Panel } = Collapse;
const MAX_COMPANIES = 15;

const defaultCompany = {
  companyName: "",
  location: "",
  designation: "",
  locationType: undefined,
  employmentType: undefined,
  currentlyWorking: false,
  joiningDate: null,
  exitDate: null,
  ctc: "",
  reason: "",
  contactName: "",
  contactEmail: "",
  contactPhone: "",
  address: "",
  pincode: "",
};

const LOCATION_TYPE_OPTIONS = ["On-site", "Hybrid", "Remote"].map(v => ({
  label: v,
  value: v,
}));
const EMPLOYMENT_TYPE_OPTIONS = [
  "Full-time",
  "Part-time",
  "Self-employed",
  "Freelance",
  "Contract",
  "Internship",
  "Apprenticeship",
  "Seasonal",
].map(v => ({ label: v, value: v }));

const YEAR_OPTIONS = Array.from({ length: 35 }, (_, i) => ({
  label: `${i + 1}`,
  value: i + 1,
}));
const MONTH_OPTIONS = Array.from({ length: 13 }, (_, i) => ({
  label: `${i}`,
  value: i,
}));

const Employment = ({ setCurrentStep, steps }) => {
  const { control, setValue, watch, trigger, getFieldState } = useFormContext();
  const experienceType = watch("experienceType") ?? "experienced";
  const isExperienced = experienceType === "experienced";
  const handleExperienceTypeChange = type => {
    setValue("experienceType", type);
    if (type === "fresher") {
      // clear everything entered for experience / previous employment
      setValue("experienceYears", undefined);
      setValue("experienceMonths", undefined);
      setValue("companies", [defaultCompany]);
      setActiveKey(["0"]);
    }
  };
  const [activeKey, setActiveKey] = useState(["0"]);
  const { fields, append, remove } = useFieldArray({
    control,
    name: "companies",
  });

  const handleNext = async () => {
    const goNext = () =>
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    if (!isExperienced) return goNext();

    const keys = [
      "companyName",
      "location",
      "designation",
      "joiningDate",
      "contactPhone",
      "pincode",
    ];
    const names = fields.flatMap((_, i) =>
      keys.map(k => `companies.${i}.${k}`)
    );
    if (await trigger(names, { shouldFocus: true })) return goNext();

    // open the first company that has an error
    const bad = fields.findIndex((_, i) =>
      keys.some(k => getFieldState(`companies.${i}.${k}`).error)
    );
    if (bad >= 0) setActiveKey([String(bad)]);
  };

  const addCompany = () => {
    if (fields.length < MAX_COMPANIES) {
      append(defaultCompany);

      const newIndex = fields.length; // next index
      setActiveKey([String(newIndex)]);
    }
  };

  return (
    <StepCard
      title="Employment history"
      subtitle="List your most recent employer first."
    >
      {/* Top Fields */}
      <div className="mt-6 space-y-5">
        {/* Experience type */}
        <div className="flex flex-wrap gap-4" role="radiogroup">
          {[
            { value: "fresher", label: "I'm a fresher" },
            { value: "experienced", label: "I have work experience" },
          ].map(option => {
            const selected = experienceType === option.value;
            return (
              <label
                key={option.value}
                className={`flex items-center gap-2 px-2 py-2 rounded-[14px] border cursor-pointer transition-colors ${
                  selected
                    ? "border-[#1E899F] bg-[#F2F9FB]"
                    : "border-[#D1D5DC] hover:border-[#1E899F]"
                }`}
              >
                <input
                  type="radio"
                  name="experienceType"
                  value={option.value}
                  checked={selected}
                  onChange={() => handleExperienceTypeChange(option.value)}
                  className="w-4 h-4 accent-[#1E899F] cursor-pointer"
                />
                <span className="text-[14px]">{option.label}</span>
              </label>
            );
          })}
        </div>

        {isExperienced && (
          <div className="flex flex-col lg:flex-row gap-4 lg:items-end">
          <div>
            <label className="text-[13px] font-medium">Total experience</label>
            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <div className="w-full sm:w-48 relative">
                <AntdSelect
                  name="experienceYears"
                  control={control}
                  placeholder="Select"
                  options={YEAR_OPTIONS}
                  selectClassName="h-[46px]!"
                />
                <span className="absolute right-9 top-1/2 -translate-y-1/2 text-gray-500 text-[15px] pointer-events-none">
                  Years
                </span>
              </div>
              <div className="w-full sm:w-48 relative">
                <AntdSelect
                  name="experienceMonths"
                  control={control}
                  placeholder="Select"
                  options={MONTH_OPTIONS}
                  selectClassName="h-[46px]!"
                />
                <span className="absolute right-9 top-1/2 -translate-y-1/2 text-gray-500 text-[15px] pointer-events-none">
                  Months
                </span>
              </div>
            </div>
          </div>
          </div>
        )}
      </div>

      {isExperienced && (
        <>
          {/* Collapse */}
          <Collapse
            accordion
            expandIconPosition="end"
            className="bg-transparent space-y-4 mt-4!"
            activeKey={activeKey}
            onChange={key => setActiveKey([key])}
          >
            {fields.map((item, index) => (
              <Panel
                header={`Company ${index + 1}${
                  watch(`companies.${index}.currentlyWorking`) ? " · current" : ""
                }${
                  watch(`companies.${index}.companyName`)
                    ? " · " + watch(`companies.${index}.companyName`)
                    : ""
                }`}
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
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:pr-20">
                  <AntdInput
                    name={`companies.${index}.companyName`}
                    maxLength={100}
                    control={control}
                    label="Organization"
                    isMandatory
                    placeholder="Ex: ABC Pvt Ltd"
                    inputClassName="mt-1.5! rounded-lg! h-[46px]!"
                  />

                  <AntdInput
                    name={`companies.${index}.location`}
                    maxLength={60}
                    control={control}
                    label="Location"
                    isMandatory
                    placeholder="Ex: Chennai"
                    inputClassName="mt-1.5! rounded-lg! h-[46px]!"
                  />

                  <AntdInput
                    name={`companies.${index}.designation`}
                    maxLength={80}
                    control={control}
                    label="Designation"
                    isMandatory
                    placeholder="Ex: Software Engineer"
                    inputClassName="mt-1.5! rounded-lg! h-[46px]!"
                  />

                  <AntdSelect
                    name={`companies.${index}.locationType`}
                    control={control}
                    label="Location Type"
                    placeholder="Select Location Type"
                    options={LOCATION_TYPE_OPTIONS}
                    selectClassName="mt-1.5! h-[46px]!"
                  />

                  <div className="">
                    <AntdSelect
                      name={`companies.${index}.employmentType`}
                      control={control}
                      label="Employment Type"
                      placeholder="Select Employment Type"
                      options={EMPLOYMENT_TYPE_OPTIONS}
                      selectClassName="mt-1.5! h-[46px]!"
                    />
                  </div>

                  <div className="md:col-span-3">
                    <Controller
                      name={`companies.${index}.currentlyWorking`}
                      control={control}
                      render={({ field }) => (
                        <Checkbox
                          checked={!!field.value}
                          onChange={e => {
                            field.onChange(e.target.checked);
                            // a current role has no exit date
                            if (e.target.checked) {
                              setValue(`companies.${index}.exitDate`, null);
                            }
                          }}
                        >
                          I am currently working in this role
                        </Checkbox>
                      )}
                    />
                  </div>

                  {/* Date of Joining */}
                  <div>
                    <label className="block mb-2">
                      <span className="text-[#0F172B] text-[14px] font-normal">
                        Date of Joining
                      </span>
                      <span className="text-[#FB2C36] ml-1">*</span>
                    </label>

                    <Controller
                      name={`companies.${index}.joiningDate`}
                      control={control}
                      rules={{ required: "Date of joining is required" }}
                      render={({ field, fieldState: { error } }) => (
                        <>
                          <DatePicker
                            {...field}
                            status={error ? "error" : undefined}
                            className="w-full h-[46px]! rounded-lg! mt-1.5"
                            placeholder="Select Date"
                            onChange={d => field.onChange(d)}
                          />
                          {error && (
                            <p className="text-red-500 text-xs mt-1">
                              {error.message}
                            </p>
                          )}
                        </>
                      )}
                    />
                  </div>

                  {/* Date of Exit */}
                  <div>
                    <label className="block mb-2">
                      <span className="text-[#0F172B] text-[14px] font-normal">
                        Date of Exit
                      </span>
                      <span className="ml-1 text-gray-400">(Optional)</span>
                    </label>

                    <Controller
                      name={`companies.${index}.exitDate`}
                      control={control}
                      render={({ field }) => (
                        <DatePicker
                          {...field}
                          disabled={
                            !!watch(`companies.${index}.currentlyWorking`)
                          }
                          className="w-full h-[46px]! rounded-lg! mt-1.5"
                          placeholder="Select Date"
                          onChange={d => field.onChange(d)}
                        />
                      )}
                    />
                  </div>

                  <AntdInput
                    name={`companies.${index}.ctc`}
                    maxLength={12}
                    control={control}
                    label="Annual CTC (INR)"
                    placeholder="Ex: 600000"
                    inputClassName="mt-1.5! rounded-lg! h-[46px]!"
                  />

                  <div className="md:col-span-3">
                    <label className="text-[#0F172B] text-[14px] font-normal">
                      Reason for Relieving
                    </label>
                    <Controller
                      name={`companies.${index}.reason`}
                      control={control}
                      render={({ field }) => (
                        <TextArea
                          {...field}
                          rows={4}
                          maxLength={300}
                          showCount
                          placeholder="Ex: Better career opportunity"
                          className="rounded-lg! p-2! border border-[#D1D5DC] mt-1.5!"
                        />
                      )}
                    />
                  </div>

                  <AntdInput
                    name={`companies.${index}.contactName`}
                    maxLength={60}
                    control={control}
                    label="Employer Contact Person Name"
                    placeholder="Ex: Anita Kumar"
                    inputClassName="mt-1.5! rounded-lg! h-[46px]!"
                  />

                  <AntdInput
                    name={`companies.${index}.contactEmail`}
                    maxLength={100}
                    control={control}
                    label="Employer Contact Person Email"
                    placeholder="Ex: hr@abc.com"
                    inputClassName="mt-1.5! rounded-lg! h-[46px]!"
                  />

                  <AntdInput
                    name={`companies.${index}.contactPhone`}
                    control={control}
                    rules={phoneRules()}
                    inputProps={{ maxLength: 10 }}
                    label="Employer Contact Person Phone"
                    placeholder="Ex: 9876543210"
                    inputClassName="mt-1.5! rounded-lg! h-[46px]!"
                  />

                  <div className="md:col-span-3">
                    <label className="text-[#0F172B] text-[14px] font-normal">
                      Employer Address
                    </label>
                    <Controller
                      name={`companies.${index}.address`}
                      control={control}
                      render={({ field }) => (
                        <TextArea
                          {...field}
                          rows={4}
                          maxLength={250}
                          showCount
                          placeholder="Ex: Electronics City, Bengaluru"
                          className="rounded-lg! p-2! border border-[#D1D5DC] mt-1.5!"
                        />
                      )}
                    />
                  </div>

                  <AntdInput
                    name={`companies.${index}.pincode`}
                    control={control}
                    rules={pincodeRules()}
                    inputProps={{ maxLength: 6 }}
                    label="Employer Pincode"
                    placeholder="Ex: 560100"
                    inputClassName="mt-1.5! rounded-lg! h-[46px]!"
                  />
                </div>
              </Panel>
            ))}
          </Collapse>
          <AddDashed
            onClick={addCompany}
            disabled={fields.length >= MAX_COMPANIES}
          >
            + Add another company
          </AddDashed>
        </>
      )}
<StepFooter
        onPrevious={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
        onNext={handleNext}
      />
    </StepCard>
  );
};

export default Employment;
