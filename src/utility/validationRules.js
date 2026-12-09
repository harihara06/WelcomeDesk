// Shared react-hook-form validation rules

export const phoneRules = (requiredMessage) => ({
  ...(requiredMessage ? { required: requiredMessage } : {}),
  pattern: {
    value: /^[6-9]\d{9}$/,
    message: "Enter a valid 10-digit mobile number",
  },
});

export const pincodeRules = (requiredMessage) => ({
  ...(requiredMessage ? { required: requiredMessage } : {}),
  pattern: {
    value: /^\d{6}$/,
    message: "Pincode must be 6 digits",
  },
});
