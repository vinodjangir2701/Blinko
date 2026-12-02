import { Suspense } from "react";
import VerifyForm from "@/app/components/auth/verifyForm";

export default function VerifyPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <VerifyForm />
    </Suspense>
  );
}