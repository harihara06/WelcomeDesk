import React from "react";
import Lottie from "lottie-react";
import animationData from "../../assets/lottie/SuccessAnimation.json";

const SuccessAnimation = () => {
  const LottieComponent = Lottie.default;
  return (
    <div style={{ width: 300, margin: "0 auto" }}>
      <LottieComponent
        animationData={animationData}
        loop={true}
        autoplay={true}
        style={{ height: 240, width: 300 }}
      />
    </div>
  );
};

export default SuccessAnimation;
