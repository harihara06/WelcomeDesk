/* eslint-disable */
import React, { useEffect, useRef, useState } from "react";
import PreOnboardingProgress from "./PreOnboardingProgress";
import PreOnboardingForm from "./PreOnboardingForm";
import SuccessModal from "../../components/Modals/SuccessModal";
import { useForm, FormProvider } from "react-hook-form";
import { EditModeContext } from "./StepLayout";
import useAppStore from "../../store/useAppStore";

const Index = () => {
  const steps = [
    "Verification",
    "Personal & KYC",
    "Address",
    "Emergency",
    "Employment",
    "Education",
    "References",
    "Bank",
    "Documents",
    "Review",
  ];
  const [currentStep, setCurrentStep] = useState(0);
  const changeRequest = useAppStore(state => state.changeRequest);
  const setChangeRequest = useAppStore(state => state.setChangeRequest);
  const markChangeFixed = useAppStore(state => state.markChangeFixed);
  const [fixing, setFixing] = useState(null); // change-request item being fixed
  const [editing, setEditing] = useState(false); // editing a section from Review
  const finishRef = useRef(false); // set by "Save & Finish" so the next navigation goes to Review
  const lastStep = steps.length - 1;

  // TODO: load the real HR change request from the API. Until then,
  // open the app with ?changeRequest=demo to preview the "changes requested" screen.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("changeRequest") !== "demo") return;
    setChangeRequest({
      hr: {
        name: "Priya S",
        role: "HR Executive",
        sentAt: "02 Dec 2026, 3:20 PM",
        message:
          "Hi Kavisree, thanks for completing your onboarding. Two items need a quick fix before we can approve.",
      },
      items: [
        { id: "pan", step: 1, stepName: "Personal & KYC", title: "PAN card copy", note: "Image is blurred; please upload a clear scan of the front side." },
        { id: "photo", step: 8, stepName: "Documents", title: "Passport-size photo", note: "Please use a photo with a plain light background." },
      ].map(i => ({ ...i, fixed: false })),
      timeline: [
        { title: "Email verified", sub: "02 Dec, 10:31 AM", state: "done" },
        { title: "Details submitted", sub: "02 Dec, 11:05 AM", state: "done" },
        { title: "Changes requested", sub: "02 Dec, 3:20 PM · Priya S", state: "alert" },
        { title: "Resubmit", sub: "Waiting on you", state: "todo" },
        { title: "HR approval", sub: "—", state: "todo" },
      ],
    });
    setCurrentStep(lastStep);
  }, []);

  // While fixing a requested item, finishing that step returns to the summary
  const navigate = updater => {
    const next = typeof updater === "function" ? updater(currentStep) : updater;
    if (fixing && next !== currentStep) {
      if (next > currentStep) markChangeFixed(fixing.id);
      setFixing(null);
      setCurrentStep(lastStep);
    } else {
      const finish = finishRef.current;
      finishRef.current = false;
      if (finish || next === lastStep) setEditing(false);
      setCurrentStep(finish ? lastStep : next);
    }
  };
  const flagged = (changeRequest?.items || []).filter(i => !i.fixed).map(i => i.step);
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
      <EditModeContext.Provider value={{ editing, setEditing, finishRef }}>
      <div className="bg-[#f7f8fa] min-h-full">
      <PreOnboardingProgress
        steps={steps}
        currentStep={currentStep}
        flagged={flagged}
      />
      <PreOnboardingForm
        setCurrentStep={navigate}
        goToStep={setCurrentStep}
        onFixing={setFixing}
        steps={steps}
        currentStep={currentStep}
      />
      </div>
      {successModal && <SuccessModal visible={successModal} />}
      </EditModeContext.Provider>
    </FormProvider>
  );
};

export default Index;
