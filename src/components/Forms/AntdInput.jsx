import React from 'react';
import { Input } from 'antd';
import { Controller } from 'react-hook-form';

const AntdInput = ({
  name,
  control,
  label,
  placeholder,
  type = 'text',
  rules,
  disabled = false,
  className = '',
  inputProps = {},
  inputClassName = '',
  isMandatory = false,
  isOptional = false,
  maxLength,
}) => {
  // A field marked mandatory gets a "required" rule automatically
  const fieldRules =
    rules ??
    (isMandatory
      ? { required: `${label || placeholder || 'This field'} is required` }
      : undefined);

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block mb-1">
          <span className="text-[#0F172B] text-[14px] font-normal">
            {label}
          </span>
          {isMandatory && <span className="text-[#FB2C36] ml-1">*</span>}
          {isOptional && <span className="ml-1 text-gray-400">(Optional)</span>}
        </label>
      )}

      <Controller
        name={name}
        control={control}
        rules={fieldRules}
        render={({ field, fieldState: { error } }) => (
          <>
            <Input
              {...field}
              {...inputProps}
              onChange={(e) => {
                field.onChange(e);
                inputProps.onChange?.(e);
              }}
              status={error ? 'error' : undefined}
              className={`${inputClassName}  h-[40px] p-[15px] text-[14px] rounded-[11px]`}
              type={type}
              maxLength={inputProps.maxLength ?? maxLength}
              placeholder={placeholder}
              disabled={disabled}
              autoComplete="off"
            />
            {error && (
              <p className="text-red-500 text-xs mt-1">{error.message}</p>
            )}
          </>
        )}
      />
    </div>
  );
};

export default AntdInput;
