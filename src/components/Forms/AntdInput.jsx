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
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block mb-1">
          <span className="text-[#0F172B] text-[16px] font-normal">
            {label}
          </span>
          {isMandatory && <span className="text-[#FB2C36] ml-1">*</span>}
          {isOptional && <span className="ml-1 text-gray-400">(Optional)</span>}
        </label>
      )}

      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field }) => (
          <Input
            {...field}
            {...inputProps}
            className={`${inputClassName}  h-[50px] p-[15px] text-[16px] rounded-[11px]`}
            type={type}
            placeholder={placeholder}
            disabled={disabled}
            autoComplete="off"
          />
        )}
      />
    </div>
  );
};

export default AntdInput;
