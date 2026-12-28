import { ProfileForm } from "@/components/form/profile-form";
import { Navbar } from "@/components/navbar/navbar";

export default function MyProfilePage() {
  return (
    <>
      <Navbar />
      <main className="container mx-auto px-5 py-10 sm:px-8">
        <div className="mx-auto max-w-2xl">
          <ProfileForm />
        </div>
      </main>
    </>
  );
}
