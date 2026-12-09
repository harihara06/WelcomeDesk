import React, { useRef } from "react";
import { Controller } from "react-hook-form";
import AntdInput from "../../components/Forms/AntdInput.jsx";

const OTPInput = ({ control, name = "otp" }) => {
  const inputsRef = useRef([]);

  const handleChange = (value, index, onChange, otpValues) => {
    if (!/^\d*$/.test(value)) return; // only numbers

    const newOtp = [...otpValues];
    newOtp[index] = value.slice(-1); // only 1 digit
    onChange(newOtp);

    // move to next input
    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index, otpValues) => {
    if (e.key === "Backspace") {
      if (!otpValues[index] && index > 0) {
        inputsRef.current[index - 1]?.focus();
      }
    }
  };

  const handlePaste = (e, onChange) => {
    const pasteData = e.clipboardData.getData("text").trim();

    if (!/^\d{6}$/.test(pasteData)) return;

    const otpArray = pasteData.split("");
    onChange(otpArray);

    // focus last input
    inputsRef.current[5]?.focus();
  };

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={["", "", "", "", "", ""]}
      render={({ field }) => {
        const otpValues = field.value;

        return (
          <div
            className="flex gap-3"
            onPaste={e => handlePaste(e, field.onChange)}
          >
            {otpValues.map((digit, index) => (
              <AntdInput
                key={index}
                name={`${name}[${index}]`}
                control={control}
                inputClassName="text-center text-lg w-[78px]! h-[58px]! rounded-[15px]! mt-2!"
                inputProps={{
                  maxLength: 1,
                  ref: el => (inputsRef.current[index] = el),
                  value: digit,
                  onChange: e =>
                    handleChange(
                      e.target.value,
                      index,
                      field.onChange,
                      otpValues
                    ),
                  onKeyDown: e =>
                    handleKeyDown(e, index, otpValues, field.onChange),
                }}
              />
            ))}
          </div>
        );
      }}
    />
  );
};

export default OTPInput;
