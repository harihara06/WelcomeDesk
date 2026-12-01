import React from "react";
import { Button } from "antd";

const PrimaryButton = ({
  children,
  onClick,
  loading = false,
  disabled = false,
  htmlType = "button",
  className = "",
  ...rest
}) => {
  return (
    <Button
      type="primary"
      onClick={onClick}
      loading={loading}
      disabled={disabled}
      htmlType={htmlType}
      className={`h-[50px]! px-6 text-[15px]! rounded-[14px] shadow-md ${className} bg-primary-button!`}
      {...rest}
    >
      {children}
    </Button>
  );
};

export default PrimaryButton;
