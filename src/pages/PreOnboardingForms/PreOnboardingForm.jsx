import React from "react";
import VerificationMethod from "./VerificationMethod";
import PersonalDetails from "./PersonalDetails";
import Address from "./Address";
import EmergencyContact from "./EmergencyContact";
import BankDetails from "./BankDetails";
import Documents from "./Documents";
import Employment from "./Employment";
import Education from "./Education";
import References from "./References";
import Review from "./Review";
import ChangesRequested from "./ChangesRequested";
import useAppStore from "../../store/useAppStore";

const PreOnboardingForm = ({ steps, setCurrentStep, currentStep, goToStep, onFixing }) => {
  const changeRequest = useAppStore(state => state.changeRequest);
  return (
    <div className="mb-10">
      {currentStep === 0 && (
        <VerificationMethod setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 1 && (
        <PersonalDetails setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 2 && (
        <Address setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 3 && (
        <EmergencyContact setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 4 && (
        <Employment setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 5 && (
        <Education setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 6 && (
        <References setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 7 && (
        <BankDetails setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 8 && (
        <Documents setCurrentStep={setCurrentStep} steps={steps} />
      )}
      {currentStep === 9 &&
        (changeRequest ? (
          <ChangesRequested goToStep={goToStep} onFixing={onFixing} />
        ) : (
          <Review setCurrentStep={setCurrentStep} steps={steps} />
        ))}
    </div>
  );
};

export default PreOnboardingForm;
