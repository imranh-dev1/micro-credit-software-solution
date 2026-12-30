export const instant = false;

import ChangePasswordForm from "@/components/form/change-password-form";
import { ChevronRight, Shield, ShieldCheck } from "lucide-react";

export default function ChangePasswordPage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] w-full bg-background px-4 py-6 sm:px-6 lg:px-8 flex flex-col justify-center">
      <section className="rounded-xl border border-border bg-card shadow-sm mx-auto w-full max-w-6xl space-y-6 ">
        <div className="p-4 sm:p-6 lg:p-8">
          <ChangePasswordForm />
        </div>
      </section>
    </main>
  );
}
