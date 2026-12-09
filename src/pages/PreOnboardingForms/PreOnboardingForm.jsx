import React from "react";
import PersonalDetails from "./PersonalDetails";
import Address from "./Address";
import EmergencyContact from "./EmergencyContact";
import BankDetails from "./BankDetails";
import Documents from "./Documents";
import Employment from "./Employment";
import Education from "./Education";
import References from "./References";
import Review from "./Review";

const PreOnboardingForm = ({ steps, setCurrentStep, currentStep }) => {
  console.log(steps, "steps", currentStep);

  return (
    <div className="mb-10">
      {currentStep === 0 && (
        <PersonalDetails setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 1 && (
        <Address setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 2 && (
        <EmergencyContact setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 3 && (
        <Employment setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 4 && (
        <Education setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 5 && (
        <References setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 6 && (
        <BankDetails setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 7 && (
        <Documents setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 8 && (
        <Review setCurrentStep={setCurrentStep} steps={steps} />
      )}
    </div>
  );
};

export default PreOnboardingForm;
