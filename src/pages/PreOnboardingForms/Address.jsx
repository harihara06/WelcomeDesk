import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import UserIcon from "../../assets/Layouts/User.svg";
import AddressIcon from "../../assets/images/Address.svg";
import AntdInput from "../../components/Forms/AntdInput";
import AntdSelect from "../../components/Forms/AntdSelect";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { Checkbox } from "antd";

const Address = ({ setCurrentStep, steps }) => {
  const { control, handleSubmit, watch, setValue, trigger } = useFormContext();

  const [sameAsPermanent, setSameAsPermanent] = useState(false);

  const permanent = watch("permanent");

  const onSubmit = data => {
    console.log("Form Data:", data);
  };

  const handleNext = async () => {
    const required = ["addressLine1", "state", "city", "pincode"];
    const names = ["permanent", "temporary"].flatMap(group =>
      required.map(key => `${group}.${key}`)
    );
    if (await trigger(names, { shouldFocus: true })) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  };

  // 🔥 Live sync when checkbox is checked
  useEffect(() => {
    if (sameAsPermanent) {
      setValue("temporary", permanent);
    }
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
    <div className="anim-fade-up w-[92%] md:w-[85%] lg:w-[70%] m-auto bg-white rounded-2xl border  border-gray-200  p-4 sm:p-7  mt-8!">
      <div className="flex ">
        <img src={AddressIcon} className="w-[2.6rem]" />
        <div className="ml-3">
          <div className="font-semibold text-[18px]">Address</div>
          <div className="text-gray-400 font-extralight">
            Fill in the details below
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6">
        {/* Permanent Address */}
        <div className="font-semibold text-[16px] mb-3">Permanent Address</div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 mb-12!">
          <AntdInput
            name="permanent.addressLine1"
            control={control}
            isMandatory
            label={"Address Line 1"}
            placeholder="Ex: 12, North Street"
            inputClassName="mt-2! rounded-[14px]"
          />

          <AntdInput
            name="permanent.addressLine2"
            control={control}
            label={"Address Line 2"}
            placeholder="Ex: T. Nagar"
            inputClassName="mt-2! rounded-[14px]"
          />

          <AntdSelect
            name="permanent.country"
            control={control}
            placeholder="Select Country"
            label={"Country"}
            options={[
              { label: "India", value: "india" },
              { label: "USA", value: "usa" },
            ]}
            selectClassName="mt-2! rounded-[14px]"
          />

          <AntdSelect
            name="permanent.state"
            control={control}
            placeholder="Select State"
            isMandatory
            label={"State"}
            options={[
              { label: "Tamil Nadu", value: "tn" },
              { label: "Delhi", value: "delhi" },
            ]}
            selectClassName="mt-2! rounded-[14px]"
          />

          <AntdSelect
            name="permanent.city"
            control={control}
            placeholder="Select City"
            isMandatory
            label={"City"}
            options={[
              { label: "Chennai", value: "chennai" },
              { label: "Delhi", value: "delhi" },
            ]}
            selectClassName="mt-2! rounded-[14px]"
          />

          <AntdSelect
            name="permanent.pincode"
            control={control}
            placeholder="Select Pincode"
            isMandatory
            label={"Pincode"}
            options={[
              { label: "600001", value: "600001" },
              { label: "110001", value: "110001" },
            ]}
            selectClassName="mt-2! rounded-[14px]"
          />
        </div>

        <div className="flex items-center mb-3 justify-between">
          <div className="font-semibold text-[16px] mb-3 mt-3">
            Temporary Address
          </div>
          <div className="flex items-center">
            <Checkbox
              type="checkbox"
              checked={sameAsPermanent}
              onChange={handleSameAddress}
              className="mr-2!"
            />
            <label className="text-sm text-gray-600">
              Same as Permanent Address
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 mb-12!">
          <AntdInput
            name="temporary.addressLine1"
            control={control}
            isMandatory
            label={"Address Line 1"}
            placeholder="Ex: 12, South Street"
            inputClassName="mt-2! rounded-[14px]"
            disabled={sameAsPermanent}
          />

          <AntdInput
            name="temporary.addressLine2"
            control={control}
            label={"Address Line 2"}
            placeholder="Ex: T. Nagar"
            inputClassName="mt-2! rounded-[14px]"
            disabled={sameAsPermanent}
          />

          <AntdSelect
            name="temporary.country"
            control={control}
            placeholder="Select Country"
            label={"Country"}
            options={[
              { label: "India", value: "india" },
              { label: "USA", value: "usa" },
            ]}
            selectClassName="mt-2! rounded-[14px]"
            disabled={sameAsPermanent}
          />

          <AntdSelect
            name="temporary.state"
            control={control}
            placeholder="Select State"
            isMandatory
            label={"State"}
            options={[
              { label: "Tamil Nadu", value: "tn" },
              { label: "Delhi", value: "delhi" },
            ]}
            selectClassName="mt-2! rounded-[14px]"
            disabled={sameAsPermanent}
          />

          <AntdSelect
            name="temporary.city"
            control={control}
            placeholder="Select City"
            isMandatory
            label={"City"}
            options={[
              { label: "Chennai", value: "chennai" },
              { label: "Delhi", value: "delhi" },
            ]}
            selectClassName="mt-2! rounded-[14px]"
            disabled={sameAsPermanent}
          />

          <AntdSelect
            name="temporary.pincode"
            control={control}
            placeholder="Select Pincode"
            isMandatory
            label={"Pincode"}
            options={[
              { label: "600001", value: "600001" },
              { label: "110001", value: "110001" },
            ]}
            selectClassName="mt-2! rounded-[14px] "
            disabled={sameAsPermanent}
          />
        </div>

        {/* Buttons */}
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
      </form>
    </div>
  );
};

export default Address;
