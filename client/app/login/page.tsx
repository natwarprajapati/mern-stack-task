import type React from "react";
import { Suspense } from "react";
import { ClientLoginForm } from "@/components/auth/ClientLoginForm";
import { LoadingScreen } from "@/components/common/LoadingScreen";

const ClientLoginPage: React.FC = () => (
  <Suspense fallback={<LoadingScreen message="Loading login..." />}>
    <ClientLoginForm />
  </Suspense>
);

export default ClientLoginPage;
