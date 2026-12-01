import React from 'react';
import { Select } from 'antd';
import { Controller } from 'react-hook-form';

const AntdSelect = ({
  name,
  control,
  label,
  rules,
  placeholder,
  options = [],
  disabled = false,
  className = '',
  selectClassName = '',
  inputProps = {},
  isMandatory = false,
  isOptional = false,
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
        rules={fieldRules}
        render={({ field, fieldState: { error } }) => (
          <>
            <Select
              {...field}
              {...inputProps}
              placeholder={placeholder}
              disabled={disabled}
              status={error ? 'error' : undefined}
              options={options}
              className={`custom-antd-select w-full ${
                error ? 'border-red-500!' : ''
              } ${selectClassName}`}
              onChange={(value) => field.onChange(value)}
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

export default AntdSelect;
