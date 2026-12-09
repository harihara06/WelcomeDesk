import { Collapse } from "antd";
import { Trash2, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { useForm, useFieldArray } from "react-hook-form";
import AntdInput from "../../components/Forms/AntdInput";
import EmploymentIcon from "../../assets/images/EducationIcon.svg";
import { useState } from "react";
import TextArea from "antd/es/input/TextArea";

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

const Education = ({ setCurrentStep, steps }) => {
  const { control } = useForm({
    defaultValues: {
      totalExperience: "3 years 6 months",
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
          <div className="font-semibold text-[18px]">Education</div>
          <div className="text-gray-400 text-sm">Fill in the details below</div>
        </div>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center mt-8 mb-4">
        <h3 className="text-lg font-semibold text-[#101828]">
          Add your educational qualifications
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
          <Plus size={16} /> Add Education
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
            header={`Qualification ${index + 1}`}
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
                label="Degree/Qualification"
                isMandatory
                placeholder="Enter Degree/Qualification"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />

              <AntdInput
                name={`companies.${index}.location`}
                control={control}
                label="Institute Name"
                isMandatory
                placeholder="Enter Institute Name"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />

              <AntdInput
                name={`companies.${index}.designation`}
                control={control}
                label="Year Passed(YYYY)"
                isMandatory
                placeholder="Enter Year Passed(YYYY)"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />

              <AntdInput
                name={`companies.${index}.ctc`}
                control={control}
                label="Percentage % / CGPA / Grade"
                placeholder="Enter Percentage % / CGPA / Grade"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />
              <div className="md:col-span-2">
                <label className="text-[#0F172B] text-[16px] font-normal">
                  Institue Address
                </label>

                <TextArea
                  rows={4}
                  placeholder="Enter Institue Address"
                  className="rounded-[10px]! p-2! border border-[#D1D5DC] mt-2! bg-[#f9fafb]!"
                />
              </div>

              <AntdInput
                name={`companies.${index}.contactName`}
                control={control}
                label="Institue Pincode"
                placeholder="Enter Institue Pincode"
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

export default Education;
