import { AuroraBackground } from "@/components/layout/AuroraBackground";
import { SignupForm } from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AuroraBackground />
      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <SignupForm />
      </div>
    </div>
  );
}
