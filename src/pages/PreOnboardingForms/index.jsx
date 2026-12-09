/* eslint-disable */
import React, { useState } from "react";
import PreOnboardingProgress from "./PreOnboardingProgress";
import PreOnboardingForm from "./PreOnboardingForm";
import SuccessModal from "../../components/Modals/SuccessModal";
import useAppStore from "../../store/useAppStore";

const Index = () => {
  const steps = [
    "Personal Details",
    "Address",
    "Emergency Contact",
    "Employment",
    "Education",
    "References",
    "Bank Details",
    "Documents",
    "Review",
  ];
  const [currentStep, setCurrentStep] = useState(0);
  const successModal = useAppStore(state => state.successModal);

  return (
    <div>
      <PreOnboardingProgress steps={steps} currentStep={currentStep} />
      <PreOnboardingForm
        setCurrentStep={setCurrentStep}
        steps={steps}
        currentStep={currentStep}
      />
      {successModal && <SuccessModal visible={successModal} />}
    </div>
  );
};

export default Index;
