/* eslint-disable */
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import AntdInput from "../../components/Forms/AntdInput.jsx";
import { Mail, ArrowRight, User, Clock, RefreshCcw } from "lucide-react";
import LoginDot from "../../assets/Login/login-dot.svg";
import Logo from "../../assets/Login/Logo.svg";
import LoginAnimation from "../../components/Lottie/LoginAnimation";
import PrimaryButton from "../../components/Buttons/PrimaryButton.jsx";
import { handleRedirect, setCookie } from "../../utility/Utils.jsx";
import OTPInput from "./OTPInput.jsx";
import { Checkbox } from "antd";

const Index = () => {
  const OTP_TIMER = 30; // 30 sec

  const [timeLeft, setTimeLeft] = useState(OTP_TIMER);
  const [canResend, setCanResend] = useState(false);
  const [verificationCode, setVerificationCode] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [onboardingId, setOnboardingId] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const { control, handleSubmit, watch } = useForm();

  useEffect(() => {
    if (!isOtpSent) return; // ❗ important

    if (timeLeft === 0) {
      setCanResend(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isOtpSent]);

  const navigate = useNavigate();
  const onSubmit = data => {
    // 🟢 STEP 1: Send OTP
    if (!isOtpSent) {
      setIsOtpSent(true);
      setVerificationCode(true);
      setTimeLeft(OTP_TIMER);
      setCanResend(false);

      // 🔁 Call SEND OTP API here
      console.log("OTP Sent");

      return;
    }

    // 🟢 STEP 2: Verify OTP
    const otp = data?.otp?.join("");

    if (otp?.length !== 6) {
      console.log("Invalid OTP");
      return;
    }

    // 🔁 Call VERIFY OTP API here
    console.log("OTP Verified");

    // 🟢 STEP 3: Login after success
    setTimeout(() => {
      setCookie("admin-refreshToken", "fdfsdfsdfsdfdsfsdfsdffdsf");
      window.location.reload();
    }, 500);
  };

  const handleResend = () => {
    if (!canResend) return;

    setTimeLeft(OTP_TIMER);
    setCanResend(false);

    // 🔁 Call resend API
    console.log("OTP Resent");
  };
  const formatTime = time => {
    const min = Math.floor(time / 60);
    const sec = time % 60;
    return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  const handleRedirect = url => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Section */}
      <div className="hidden lg:block lg:w-[30%] relative overflow-hidden bg-gradient-to-b from-[#4a90b0] to-[#347a9c]">
        <div className="absolute w-[1100px] h-[1100px] rounded-full bg-white/4 top-[-500px] left-[-500px]" />
        <div className="absolute w-[1400px] h-[1400px] rounded-full bg-white/4 top-[-590px] left-[-650px]" />
        <div className="absolute w-[700px] h-[700px] rounded-full bg-white/4 top-[-250px] left-[-280px]" />

        <div className="px-16 py-10 anim-slide-right">
          <p className="text-white text-[35px] font-bold leading-[3rem]">
            Simplify Your <br /> HR Operations
          </p>
          <p className="text-white font-extralight pr-[32px] mt-2 text-[18px]">
            Streamline employee management, track attendance, and boost team
            productivity with intelligent automation
          </p>
        </div>

        <div className="anim-fade-in">
          <LoginAnimation />
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-[70%] bg-[#f4f5f7] flex items-center justify-center">
        <div className="w-full lg:w-[80%] min-h-screen p-2 border-x border-gray-bg-secondary flex flex-col items-center justify-center">
          <div className="anim-fade-up bg-white p-4 w-full max-w-[600px] lg:w-[60%] lg:min-w-[420px] shadow-md rounded-2xl relative">
            {/* Dots */}
            <img src={LoginDot} alt="" className="absolute" />
            <img src={LoginDot} alt="" className="absolute right-3" />
            <img src={LoginDot} alt="" className="absolute bottom-3" />
            <img src={LoginDot} alt="" className="absolute right-3 bottom-3" />

            {/* Header */}
            <div className="flex justify-center flex-col items-center">
              <img src={Logo} alt="logo" className="w-28 mt-12" />
              <p className="mt-6 text-[26px] font-bold">
                Welcome to the{" "}
                <span className="text-primary-theme">Viyani</span>
              </p>
              <p className="text-secondary-text font-extralight text-center mt-3 text-lg">
                Drive growth with intelligent automation <br />
                and effortless teamwork
              </p>
            </div>

            {/* ✅ FORM START */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-6 space-y-4 px-2 sm:px-18 anim-stagger"
            >
              <div>
                <label className="text-[14px]">Your Onboarding ID</label>
                <span className="text-[#FB2C36]">*</span>
                {!verificationCode ? (
                  <AntdInput
                    name="onboardingId"
                    control={control}
                    placeholder="Enter Your Onboarding ID"
                    rules={{ required: "Onboarding ID is required" }}
                    inputClassName="mt-2 rounded-[10px] bg-[#e8eefc]! border-[#cfe3e8]!"
                    inputProps={{
                      prefix: <User size={18} className="text-gray-400 mr-1" />,
                      onChange: e => setOnboardingId(e.target.value),
                    }}
                    maxLength={50}
                  />
                ) : (
                  <div className="mt-2 border border-gray-200 rounded-[14px] px-4 py-3 bg-gray-100 cursor-not-allowed">
                    {onboardingId}
                  </div>
                )}
              </div>
              <div>
                <label className="text-[14px]">Email Address</label>
                <span className="text-[#FB2C36]">*</span>
                {!verificationCode ? (
                  <AntdInput
                    name="email"
                    control={control}
                    placeholder="Enter Your Email Address"
                    rules={{
                      required: "Email address is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address",
                      },
                    }}
                    maxLength={100}
                    inputClassName="mt-2 rounded-[10px] bg-[#e8eefc]! border-[#cfe3e8]!"
                    inputProps={{
                      prefix: <Mail size={18} className="text-gray-400 mr-1" />,
                      onChange: e => setEmailAddress(e.target.value),
                    }}
                  />
                ) : (
                  <div className="mt-2 border border-gray-200 rounded-[14px] px-4 py-3 bg-gray-100 cursor-not-allowed">
                    {emailAddress}
                  </div>
                )}
              </div>
              {verificationCode && (
                <>
                  <div>
                    <label className="text-[14px]">Verification Code</label>
                    <span className="text-[#FB2C36]">*</span>
                    <OTPInput control={control} name="otp" />
                  </div>
                  <div className="flex justify-between">
                    {/* Timer */}
                    <div className="text-[#973C00] flex items-center">
                      <Clock size={18} className="text-[#973C00] mr-2" />
                      <label>
                        {canResend
                          ? "Expired"
                          : `Expires in ${formatTime(timeLeft)}`}
                      </label>
                    </div>

                    {/* Resend */}
                    <div
                      onClick={handleResend}
                      className={`flex items-center font-semibold  ${
                        canResend
                          ? "text-primary-theme cursor-pointer"
                          : "text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      <RefreshCcw size={18} className="mr-2" />
                      Resend
                    </div>
                  </div>{" "}
                  <div className="mb-0! mt-5">
                    <Checkbox
                      // onChange={e => setChecked(e.target.checked)}
                      // checked={checked}
                      className="mr-2!"
                    />
                    I agree to the{" "}
                    <span
                      className="text-primary-theme cursor-pointer"
                      onClick={() =>
                        handleRedirect(
                          "https://viyanitech.com/viyani/terms-conditions.php"
                        )
                      }
                    >
                      {" "}
                      Terms & Conditions{" "}
                    </span>{" "}
                    and{" "}
                    <span
                      className="text-primary-theme cursor-pointer"
                      onClick={() =>
                        handleRedirect(
                          "https://viyanitech.com/viyani/policy.php"
                        )
                      }
                    >
                      {" "}
                      Privacy Policy{" "}
                    </span>{" "}
                    of Viyani
                  </div>
                </>
              )}

              <PrimaryButton
                className="w-full font-semibold! mt-4! mb-12! bg-[#0a1330]! hover:bg-[#0a1330]/90! border-[#0a1330]! rounded-[10px]!"
                htmlType="submit"
              >
                <Mail size={19} className="text-white mr-1 " /> Send
                Verification Code{" "}
                <ArrowRight size={19} className="text-white" />
              </PrimaryButton>
            </form>
            {/* ✅ FORM END */}
          </div>
          <p className="mt-10 text-[13px] text-gray-400 text-center">
            © 2021 - {new Date().getFullYear()} Viyani Technology Solutions. All
            Rights Reserved
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
