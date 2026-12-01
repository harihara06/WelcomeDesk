import React from "react";
import Lottie from "lottie-react";
import animationData from "../../assets/lottie/login-animation.json";

const LoginAnimation = () => {
  const LottieComponent = Lottie.default;
  return (
    <div className="w-full flex justify-center mt-6 px-6">
      <LottieComponent
        animationData={animationData}
        loop
        autoplay
        className="w-full max-w-[500px] h-auto"
      />
    </div>
  );
};

export default LoginAnimation;
