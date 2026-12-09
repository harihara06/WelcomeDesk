import { Collapse } from "antd";
import { Trash2, Check } from "lucide-react";
import { useFormContext, useFieldArray, Controller } from "react-hook-form";
import AntdInput from "../../components/Forms/AntdInput";
import AntdSelect from "../../components/Forms/AntdSelect";
import { StepCard, StepFooter, Pill, fieldCls } from "./StepLayout";
import { useState } from "react";
import TextArea from "antd/es/input/TextArea";

import { pincodeRules } from "../../utility/validationRules";
const { Panel } = Collapse;
const MAX_EDUCATION = 10;

const MODE_OPTIONS = ["Full time", "Part time", "Distance", "Online"].map(v => ({
  label: v,
  value: v,
}));

const defaultEducation = {
  institute: "",
  degree: "",
  specialization: "",
  mode: undefined,
  yearOfPassing: "",
  grade: "",
  instituteCity: "",
  pincode: "",
  address: "",
};

const Education = ({ setCurrentStep, steps }) => {
  const { control, trigger, getFieldState, watch } = useFormContext();
  const digilocker = watch("digilocker");
  const education = watch("education") || [];
  const fetchedCount = digilocker?.educationFetched ?? 0;
  const askedCertificates = !!digilocker?.connected && !!digilocker?.certificates;
  const [viewing, setViewing] = useState(null); // fetched row being viewed
  const [activeKey, setActiveKey] = useState([String(fetchedCount)]);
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

  const addQualification = () => {
    if (fields.length < MAX_EDUCATION) {
      append(defaultEducation);
      setActiveKey([String(fields.length)]);
    }
  };

  return (
    <StepCard
      title="Education"
      subtitle="10th, 12th and your highest degree are required."
      right={
        <button
          type="button"
          onClick={addQualification}
          disabled={fields.length >= MAX_EDUCATION}
          className={`px-5 py-2.5 rounded-lg text-[14px] font-semibold ${
            fields.length >= MAX_EDUCATION
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-[#1f6f82] text-white cursor-pointer"
          }`}
        >
          + Add qualification
        </button>
      }
    >
      {/* Entries fetched from DigiLocker (read-only summary rows) */}
      {education.slice(0, fetchedCount).map((e, i) => (
        <div
          key={i}
          className="border border-[#E5E7EB] rounded-xl px-4 py-3 mb-4"
        >
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center">
              <Check size={13} />
            </span>
            <div className="flex-1">
              <div className="font-semibold text-[14px]">{e?.degree}</div>
              <div className="text-[13px] text-[#5b6470]">
                {[e?.institute, e?.yearOfPassing, e?.grade]
                  .filter(Boolean)
                  .join(" · ")}
              </div>
            </div>
            <Pill>Fetched from DigiLocker</Pill>
            <button
              type="button"
              onClick={() => setViewing(viewing === i ? null : i)}
              className="px-4 py-2 border border-[#D1D5DC] rounded-lg text-[13px] cursor-pointer"
            >
              View
            </button>
          </div>
          {viewing === i && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4 pt-4 border-t border-[#E5E7EB] text-[13px]">
              {[
                ["Institute", e?.institute],
                ["Qualification", e?.degree],
                ["Year of passing", e?.yearOfPassing],
                ["Grade", e?.grade],
              ].map(([k, v]) => (
                <div key={k}>
                  <div className="text-[#5b6470]">{k}</div>
                  <div className="font-medium">{v || "—"}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      <Collapse
        accordion
        expandIconPosition="end"
        className="bg-transparent space-y-4"
        activeKey={activeKey}
        onChange={key => setActiveKey([key])}
      >
        {fields.map((item, index) =>
          index < fetchedCount ? null : (
            <Panel
              header={`Qualification ${index + 1}${
                index === fields.length - 1 && fields.length > 2
                  ? " · Highest degree"
                  : ""
              }`}
              key={String(index)}
              extra={
                <div className="flex items-center gap-3">
                  {askedCertificates && (
                    <Pill tone="amber">
                      Not found in DigiLocker — enter manually
                    </Pill>
                  )}
                  {fields.length > 1 && (
                    <Trash2
                      size={18}
                      className="text-red-500"
                      onClick={e => {
                        e.stopPropagation();
                        remove(index);
                      }}
                    />
                  )}
                </div>
              }
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-4">
                <AntdInput
                  name={`education.${index}.institute`}
                  maxLength={100}
                  control={control}
                  label="Institute name"
                  isMandatory
                  placeholder="Ex: Anna University"
                  inputClassName={fieldCls}
                />
                <AntdInput
                  name={`education.${index}.degree`}
                  maxLength={80}
                  control={control}
                  label="Degree / qualification"
                  isMandatory
                  placeholder="Ex: B.E. Computer Science"
                  inputClassName={fieldCls}
                />
                <AntdInput
                  name={`education.${index}.specialization`}
                  maxLength={60}
                  control={control}
                  label="Specialization"
                  placeholder="Ex: Computer Science"
                  inputClassName={fieldCls}
                />
                <AntdSelect
                  name={`education.${index}.mode`}
                  control={control}
                  label="Mode"
                  placeholder="Select Mode"
                  options={MODE_OPTIONS}
                  selectClassName="mt-1.5! h-[46px]!"
                />
                <AntdInput
                  name={`education.${index}.yearOfPassing`}
                  control={control}
                  label="Year of passing"
                  isMandatory
                  placeholder="Ex: 2022"
                  rules={{
                    required: "Year of passing is required",
                    validate: v =>
                      !/^\d{4}$/.test(v || "")
                        ? "Enter a 4-digit year"
                        : Number(v) > new Date().getFullYear()
                        ? `Year can’t be in the future. Did you mean ${
                            new Date().getFullYear() - 1
                          }?`
                        : true,
                  }}
                  inputProps={{ maxLength: 4 }}
                  inputClassName={fieldCls}
                />
                <AntdInput
                  name={`education.${index}.grade`}
                  maxLength={15}
                  control={control}
                  label="Percentage / CGPA / grade"
                  placeholder="Ex: 8.5 CGPA"
                  inputClassName={fieldCls}
                />
                <AntdInput
                  name={`education.${index}.instituteCity`}
                  maxLength={40}
                  control={control}
                  label="Institute city"
                  placeholder="Ex: Chennai"
                  inputClassName={fieldCls}
                />
                <AntdInput
                  name={`education.${index}.pincode`}
                  control={control}
                  rules={pincodeRules()}
                  inputProps={{ maxLength: 6 }}
                  label="Institute PIN code"
                  placeholder="Ex: 600025"
                  inputClassName={fieldCls}
                />
                <div className="md:col-span-2 lg:col-span-4">
                  <label className="text-[14px]">Institute address</label>
                  <Controller
                    name={`education.${index}.address`}
                    control={control}
                    render={({ field }) => (
                      <TextArea
                        {...field}
                        rows={3}
                        maxLength={250}
                        showCount
                        placeholder="Ex: Sardar Patel Road, Guindy, Chennai"
                        className="rounded-lg! p-2! border border-[#D1D5DC] mt-1.5!"
                      />
                    )}
                  />
                </div>
              </div>
            </Panel>
          )
        )}
      </Collapse>

      <StepFooter
        onPrevious={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
        onNext={handleNext}
      />
    </StepCard>
  );
};

export default Education;
