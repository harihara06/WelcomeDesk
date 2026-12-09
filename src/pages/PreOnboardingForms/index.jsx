/* eslint-disable */
import React, { useEffect, useState } from "react";
import PreOnboardingProgress from "./PreOnboardingProgress";
import PreOnboardingForm from "./PreOnboardingForm";
import SuccessModal from "../../components/Modals/SuccessModal";
import { useForm, FormProvider } from "react-hook-form";
import useAppStore from "../../store/useAppStore";

const Index = () => {
  const steps = [
    "Verification Method",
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
  // One form shared by every step, so Review can show everything entered
  const methods = useForm({
    mode: "onChange",
    defaultValues: {
      experienceType: "experienced",
      companies: [{}],
      education: [{}],
      references: [{}],
    },
  });
  // Back to the top whenever the step changes (Next / Previous).
  // The page scrolls inside the layout's <main>, so reset that as well as the window.
  useEffect(() => {
    document.querySelector("main")?.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentStep]);
  const successModal = useAppStore((state) => state.successModal);

  return (
    <FormProvider {...methods}>
      <PreOnboardingProgress steps={steps} currentStep={currentStep} />
      <PreOnboardingForm
        setCurrentStep={setCurrentStep}
        steps={steps}
        currentStep={currentStep}
      />
      {successModal && <SuccessModal visible={successModal} />}
    </FormProvider>
  );
};

export default Index;
