import { Collapse, DatePicker } from "antd";
import { Trash2, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import AntdInput from "../../components/Forms/AntdInput";
import AntdSelect from "../../components/Forms/AntdSelect";
import EmploymentIcon from "../../assets/images/EmploymentIcon.svg";
import { useState } from "react";

const { Panel } = Collapse;
const MAX_COMPANIES = 15;

const defaultCompany = {
  companyName: "",
  location: "",
  designation: "",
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

const Employment = ({ setCurrentStep, steps }) => {
  const { control } = useForm({
    defaultValues: {
      totalExperience: "",
      skills: [],
      companies: [defaultCompany],
    },
  });
  const [activeKey, setActiveKey] = useState(["0"]);
  const { fields, append, remove } = useFieldArray({
    control,
    name: "companies",
  });

  const addCompany = () => {
    if (fields.length < MAX_COMPANIES) {
      append(defaultCompany);

      const newIndex = fields.length; // next index
      setActiveKey([String(newIndex)]);
    }
  };

  return (
    <div className="w-[70%] m-auto bg-white rounded-2xl border border-gray-200 p-7 mt-70">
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
      <div className="mt-6 space-y-5 key-skills">
        {/* Total Experience */}
        <label>Total Experience</label>
        <span className="text-[#FB2C36] ml-1">*</span>
        <div className="flex gap-4">
          <div className="flex justify-center items-center">
            {" "}
            <AntdInput
              name="totalExperience"
              control={control}
              isMandatory
              placeholder="Year[YYYY]"
              inputClassName="mt-2! rounded-[11px]!"
            />
            {/* <div className="text-nowrap ml-2">in Years</div> */}
            <div className="text-nowrap ml-3"> -- </div>
          </div>
          <div className="flex justify-center items-center">
            <AntdInput
              name="totalExperience"
              control={control}
              isMandatory
              placeholder="Month[MM]"
              inputClassName="mt-2! rounded-[11px]!"
            />
            {/* <div className="text-nowrap ml-2">in Month</div> */}
          </div>
        </div>
        <AntdSelect
          name="skills"
          label="Key Skills"
          control={control}
          isMandatory
          placeholder="Type your skills and press enter"
          inputProps={{
            mode: "tags",
            tokenSeparators: [","],
            maxTagCount: "responsive",
            open: false,
          }}
          selectClassName="mt-2! custom-multi-select rounded-[11px]!"
        />
      </div>

      {/* Header */}
      <div className="flex justify-between items-center mt-8 mb-4">
        <h3 className="text-lg font-semibold text-[#101828]">
          Employment History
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pr-20">
              <AntdInput
                name={`companies.${index}.companyName`}
                control={control}
                label="Company Name"
                isMandatory
                placeholder="Enter Company Name"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />

              <AntdInput
                name={`companies.${index}.location`}
                control={control}
                label="Location"
                isMandatory
                placeholder="Enter Location"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />

              <AntdInput
                name={`companies.${index}.designation`}
                control={control}
                label="Designation"
                isMandatory
                placeholder="Enter Designation"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />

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
                  render={({ field }) => (
                    <DatePicker
                      {...field}
                      className="w-full h-[38px]! rounded-[10px]! mt-2"
                      placeholder="Select Date"
                      onChange={d => field.onChange(d)}
                    />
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
                placeholder="Enter Annual CTC"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />

              <div className="md:col-span-2">
                <AntdInput
                  name={`companies.${index}.reason`}
                  control={control}
                  label="Reason for Relieving"
                  placeholder="Enter reason for relieving"
                  inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
                />
              </div>

              <AntdInput
                name={`companies.${index}.contactName`}
                control={control}
                label="Employer Contact Person Name"
                placeholder="Enter contact person name"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />

              <AntdInput
                name={`companies.${index}.contactEmail`}
                control={control}
                label="Employer Contact Person Email"
                placeholder="Enter contact person email"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />

              <AntdInput
                name={`companies.${index}.contactPhone`}
                control={control}
                label="Employer Contact Person Phone"
                placeholder="Enter contact person phone"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />

              <div className="md:col-span-2">
                <AntdInput
                  name={`companies.${index}.address`}
                  control={control}
                  label="Employer Address"
                  placeholder="Enter employer address"
                  inputClassName="mt-1! rounded-[10px]! h-[55px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
                />
              </div>

              <AntdInput
                name={`companies.${index}.pincode`}
                control={control}
                label="Employer Pincode"
                placeholder="Enter employer pincode"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />
            </div>
          </Panel>
        ))}
      </Collapse>
      <div className="flex justify-end mt-10">
        <button
          onClick={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
          className="px-6 py-2 bg-white rounded-xl border border-[#D1D5DC] text-[#1E899F] flex items-center text-base cursor-pointer"
        >
          <ChevronLeft size={18} className="text-[#1E899F]" /> Previous
        </button>

        <button
          onClick={() =>
            setCurrentStep(prev => Math.min(prev + 1, steps.length - 1))
          }
          className="px-6 py-2 bg-[#1E899F] text-white rounded-xl flex items-center ml-4 cursor-pointer"
        >
          Next Step <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default Employment;
