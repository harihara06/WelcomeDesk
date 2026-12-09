import { Checkbox, Collapse, DatePicker } from "antd";
import TextArea from "antd/es/input/TextArea";
import { Trash2, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { useFormContext, useFieldArray, Controller } from "react-hook-form";
import AntdInput from "../../components/Forms/AntdInput";
import AntdSelect from "../../components/Forms/AntdSelect";
import EmploymentIcon from "../../assets/images/EmploymentIcon.svg";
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
    <div className="anim-fade-up w-[92%] md:w-[85%] lg:w-[70%] m-auto bg-white rounded-2xl border border-gray-200 p-4 sm:p-7 mt-8!">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="bg-[#E6F4F7] p-3 rounded-xl">
          <img src={EmploymentIcon} className="w-6 h-6" />
        </div>
        <div>
          <div className="font-semibold text-[18px]">Employment</div>
          <div className="text-gray-400 text-sm">Fill in the details below</div>
        </div>
      </div>

      {/* Top Fields */}
      <div className="mt-6 space-y-5">
        {/* Experience type */}
        <div className="flex flex-wrap gap-4" role="radiogroup">
          {[
            { value: "fresher", label: "I am Fresher" },
            { value: "experienced", label: "I am Experienced" },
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
          <div>
            <label>Total Years of Experience</label>
            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <div className="w-full sm:w-48 relative">
                <AntdSelect
                  name="experienceYears"
                  control={control}
                  placeholder="Select"
                  options={YEAR_OPTIONS}
                  selectClassName="rounded-[11px]!"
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
                  selectClassName="rounded-[11px]!"
                />
                <span className="absolute right-9 top-1/2 -translate-y-1/2 text-gray-500 text-[15px] pointer-events-none">
                  Months
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {isExperienced && (
        <>
          {/* Header */}
          <div className="flex justify-between items-center mt-8 mb-4">
            <h3 className="text-lg font-semibold text-[#101828]">
              Previous Employment
            </h3>

            <button
              type="button"
              onClick={addCompany}
              disabled={fields.length >= MAX_COMPANIES}
              className={`flex items-center gap-2 px-4 py-2 rounded-[11px]! text-sm
            ${
              fields.length >= MAX_COMPANIES
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-[#1E899F] text-white cursor-pointer"
            }`}
            >
              <Plus size={16} /> Add Company
            </button>
          </div>

          {/* Collapse */}
          <Collapse
            accordion
            expandIconPosition="end"
            className="bg-transparent space-y-4"
            activeKey={activeKey}
            onChange={key => setActiveKey([key])}
          >
            {fields.map((item, index) => (
              <Panel
                header={`Company ${index + 1}`}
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
                    control={control}
                    label="Organization"
                    isMandatory
                    placeholder="Ex: ABC Pvt Ltd"
                    inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
                  />

                  <AntdInput
                    name={`companies.${index}.location`}
                    control={control}
                    label="Location"
                    isMandatory
                    placeholder="Ex: Chennai"
                    inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
                  />

                  <AntdInput
                    name={`companies.${index}.designation`}
                    control={control}
                    label="Designation"
                    isMandatory
                    placeholder="Ex: Software Engineer"
                    inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
                  />

                  <AntdSelect
                    name={`companies.${index}.locationType`}
                    control={control}
                    label="Location Type"
                    placeholder="Select Location Type"
                    options={LOCATION_TYPE_OPTIONS}
                    selectClassName="mt-1! bg-[#f9fafb]!"
                  />

                  <div className="">
                    <AntdSelect
                      name={`companies.${index}.employmentType`}
                      control={control}
                      label="Employment Type"
                      placeholder="Select Employment Type"
                      options={EMPLOYMENT_TYPE_OPTIONS}
                      selectClassName="mt-1!  bg-[#f9fafb]!"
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
                      <span className="text-[#0F172B] text-[16px] font-normal">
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
                            className="w-full h-[38px]! rounded-[10px]! mt-2"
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
                      <span className="text-[#0F172B] text-[16px] font-normal">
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
                          className="w-full h-[38px]! rounded-[10px]! mt-2"
                          placeholder="Select Date"
                          onChange={d => field.onChange(d)}
                        />
                      )}
                    />
                  </div>

                  <AntdInput
                    name={`companies.${index}.ctc`}
                    control={control}
                    label="Annual CTC (INR)"
                    placeholder="Ex: 600000"
                    inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
                  />

                  <div className="md:col-span-3">
                    <label className="text-[#0F172B] text-[16px] font-normal">
                      Reason for Relieving
                    </label>
                    <Controller
                      name={`companies.${index}.reason`}
                      control={control}
                      render={({ field }) => (
                        <TextArea
                          {...field}
                          rows={4}
                          placeholder="Ex: Better career opportunity"
                          className="rounded-[10px]! p-2! border border-[#D1D5DC] mt-2! bg-[#f9fafb]!"
                        />
                      )}
                    />
                  </div>

                  <AntdInput
                    name={`companies.${index}.contactName`}
                    control={control}
                    label="Employer Contact Person Name"
                    placeholder="Ex: Anita Kumar"
                    inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
                  />

                  <AntdInput
                    name={`companies.${index}.contactEmail`}
                    control={control}
                    label="Employer Contact Person Email"
                    placeholder="Ex: hr@abc.com"
                    inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
                  />

                  <AntdInput
                    name={`companies.${index}.contactPhone`}
                    control={control}
                    rules={phoneRules()}
                    inputProps={{ maxLength: 10 }}
                    label="Employer Contact Person Phone"
                    placeholder="Ex: 9876543210"
                    inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
                  />

                  <div className="md:col-span-3">
                    <label className="text-[#0F172B] text-[16px] font-normal">
                      Employer Address
                    </label>
                    <Controller
                      name={`companies.${index}.address`}
                      control={control}
                      render={({ field }) => (
                        <TextArea
                          {...field}
                          rows={4}
                          placeholder="Ex: Electronics City, Bengaluru"
                          className="rounded-[10px]! p-2! border border-[#D1D5DC] mt-2! bg-[#f9fafb]!"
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
                    inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
                  />
                </div>
              </Panel>
            ))}
          </Collapse>
        </>
      )}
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
    </div>
  );
};

export default Employment;
