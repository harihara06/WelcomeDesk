/* eslint-disable */
import React, { lazy, useState, useEffect } from "react";
import { Route, Navigate } from "react-router-dom";
import Layout from "../components/Layout/Layout";
import PreOnboardingForm from "../pages/PreOnboardingForms/index";

const PrivateRoutesList = () => {
  const [canCreateClient, setCanCreateClient] = useState(false);

  console.log(canCreateClient, "canCreateClient");

  return (
    <Route element={<Layout />}>
      <Route path="/onboarding-forms" element={<PreOnboardingForm />} />
      {/* <Route path="/onboarding-forms" element={<PreOnboardingForm />} /> */}
      <Route path="/*" element={<Navigate to="/not-found" replace />} />
    </Route>
  );
};

export default PrivateRoutesList;
