import { Collapse } from "antd";
import { Trash2, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { useFormContext, useFieldArray, Controller } from "react-hook-form";
import AntdInput from "../../components/Forms/AntdInput";
import EmploymentIcon from "../../assets/images/EducationIcon.svg";
import { useState } from "react";
import TextArea from "antd/es/input/TextArea";

import { pincodeRules } from "../../utility/validationRules";
const { Panel } = Collapse;
const MAX_EDUCATION = 10;

const defaultEducation = {
  institute: "",
  degree: "",
  yearOfPassing: "",
  grade: "",
  pincode: "",
  address: "",
};

const Education = ({ setCurrentStep, steps }) => {
  const { control, trigger, getFieldState } = useFormContext();
  const [activeKey, setActiveKey] = useState(["0"]);
  const { fields, append, remove } = useFieldArray({
    control,
    name: "education",
  });

  const handleNext = async () => {
    const keys = ["institute", "degree", "yearOfPassing", "pincode"];
    const names = fields.flatMap((_, i) => keys.map(k => `education.${i}.${k}`));
    if (await trigger(names, { shouldFocus: true })) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
      return;
    }
    // open the first entry that has an error
    const bad = fields.findIndex((_, i) =>
      keys.some(k => getFieldState(`education.${i}.${k}`).error)
    );
    if (bad >= 0) setActiveKey([String(bad)]);
  };

  const addCompany = () => {
    if (fields.length < MAX_EDUCATION) {
      append(defaultEducation);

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
          disabled={fields.length >= MAX_EDUCATION}
          className={`flex items-center gap-2 px-4 py-2 rounded-[11px]! text-sm
            ${
              fields.length >= MAX_EDUCATION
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
        onChange={(key) => setActiveKey([key])}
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
                  onClick={(e) => {
                    e.stopPropagation();
                    remove(index);
                  }}
                />
              )
            }
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:pr-20">
              <AntdInput
                name={`education.${index}.institute`}
                control={control}
                label="Institute Name"
                isMandatory
                placeholder="Ex: Anna University"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />{" "}
              <AntdInput
                name={`education.${index}.degree`}
                control={control}
                label="Degree/Qualification"
                isMandatory
                placeholder="Ex: B.E. Computer Science"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:pr-20 my-5">
              <AntdInput
                name={`education.${index}.yearOfPassing`}
                control={control}
                label="Year of Passing (YYYY)"
                isMandatory
                placeholder="Ex: 2022"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />
              <AntdInput
                name={`education.${index}.grade`}
                control={control}
                label="Percentage % / CGPA / Grade"
                placeholder="Ex: 8.5 CGPA"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />
              <AntdInput
                name={`education.${index}.pincode`}
                control={control}
                rules={pincodeRules()}
                inputProps={{ maxLength: 6 }}
                label="Institue Pincode"
                placeholder="Ex: 600025"
                inputClassName="mt-1! rounded-[10px]! h-[38px]! p-2! border border-[#D1D5DC] bg-[#f9fafb]!"
              />{" "}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:pr-20">
              <div className="md:col-span-2">
                <label className="text-[#0F172B] text-[16px] font-normal">
                  Institue Address
                </label>

                <Controller
                  name={`education.${index}.address`}
                  control={control}
                  render={({ field }) => (
                    <TextArea
                      {...field}
                      rows={4}
                      placeholder="Ex: Sardar Patel Road, Guindy, Chennai"
                      className="rounded-[10px]! p-2! border border-[#D1D5DC] mt-2! bg-[#f9fafb]!"
                    />
                  )}
                />
              </div>
            </div>
          </Panel>
        ))}
      </Collapse>
      <div className="flex justify-end mt-10">
        <button
          onClick={() => setCurrentStep((prev) => Math.max(prev - 1, 0))}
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

export default Education;
