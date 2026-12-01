import React from "react";
import { Flex, Spin } from "antd";

const Loader = ({
  minHeight = "550px",
  size = "large",
  align = "center",
  justify = "center",
}) => {
  return (
    <Flex align={align} justify={justify} style={{ minHeight }}>
      <Spin size={size} />
    </Flex>
  );
};
export default Loader;
