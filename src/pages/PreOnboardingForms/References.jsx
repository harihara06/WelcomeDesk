import { Collapse } from "antd";
import { Trash2, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { useForm, useFieldArray } from "react-hook-form";
import AntdInput from "../../components/Forms/AntdInput";
import AntdSelect from "../../components/Forms/AntdSelect";
import EmploymentIcon from "../../assets/images/ReferenceIcon.svg";
import { useState } from "react";

const { Panel } = Collapse;
const MAX_COMPANIES = 2;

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

const References = ({ setCurrentStep, steps }) => {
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
          <div className="font-semibold text-[18px]">References</div>
          <div className="text-gray-400 text-sm">Fill in the details below</div>
        </div>
      </div>

      <div className="flex justify-between items-center mt-8 mb-4">
        <h3 className="text-lg font-semibold text-[#101828]">
          Minimum one reference is required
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
          <Plus size={16} /> Add Reference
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
            header={`References ${index + 1}`}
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
                label="Name"
                isMandatory
                placeholder="Enter Name"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />

              <AntdInput
                name={`companies.${index}.location`}
                control={control}
                label="Designation"
                isMandatory
                placeholder="Enter Designation"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />

              <AntdInput
                name={`companies.${index}.designation`}
                control={control}
                label="Company"
                isMandatory
                placeholder="Enter Company"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />

              <AntdInput
                name={`companies.${index}.ctc`}
                control={control}
                label="Mobile Number"
                placeholder="Enter Mobile Number"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />

              <div className="md:col-span-2">
                <AntdInput
                  name={`companies.${index}.reason`}
                  control={control}
                  label="Official Email Address"
                  placeholder="Enter Official Email Address"
                  inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
                />
              </div>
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

export default References;
