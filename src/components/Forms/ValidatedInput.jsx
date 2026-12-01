import React from "react";
import { Input, Tooltip } from "antd";
import { Controller } from "react-hook-form";
import { CheckCircle2, Info } from "lucide-react";

/**
 * Text input with live validation feedback:
 *  - while the typed value is invalid -> red info icon (hover shows the rule)
 *  - once the value is valid          -> green tick icon
 * Needs the parent useForm to run with mode: "onChange".
 */
const ValidatedInput = ({
  name,
  control,
  placeholder,
  rules,
  type = "text",
  maxLength,
  transform, // optional (value) => value, e.g. digits only / uppercase
  disabled = false,
  inputClassName = "",
  className = "",
}) => (
  <div className={`w-full ${className}`}>
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState: { error } }) => {
        const hasValue = !!field.value;
        const isInvalid = hasValue && !!error;
        const isValid = hasValue && !error;

        let suffix = <span />;
        if (isInvalid) {
          suffix = (
            <Tooltip title={error.message}>
              <Info size={18} className="text-[#F59E0B]" />
            </Tooltip>
          );
        } else if (isValid) {
          suffix = <CheckCircle2 size={18} className="text-[#16A34A]" />;
        }

        return (
          <>
            <Input
              {...field}
              value={field.value ?? ""}
              onChange={(e) =>
                field.onChange(
                  transform ? transform(e.target.value) : e.target.value,
                )
              }
              type={type}
              maxLength={maxLength}
              placeholder={placeholder}
              disabled={disabled}
              autoComplete="off"
              status={isInvalid ? "warning" : undefined}
              suffix={suffix}
              className={`${inputClassName} h-[40px] p-[15px] text-[16px] rounded-[11px]`}
            />
            {isInvalid && (
              <p className="text-[#D97706] text-xs mt-1">{error.message}</p>
            )}
            {!hasValue && error && (
              <p className="text-red-500 text-xs mt-1">{error.message}</p>
            )}
          </>
        );
      }}
    />
  </div>
);

export default ValidatedInput;
