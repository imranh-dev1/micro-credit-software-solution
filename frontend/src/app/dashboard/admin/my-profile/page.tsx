export const instant = false;

import { ProfileForm } from "@/components/form/profile-form";

export default function MyProfilePage() {
  return (
    <main className="container mx-auto px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-2xl">
        <ProfileForm />
      </div>
    </main>
  );
}
