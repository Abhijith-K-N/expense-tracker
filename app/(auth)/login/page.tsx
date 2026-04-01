import { AuroraBackground } from "@/components/layout/AuroraBackground";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AuroraBackground />
      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <LoginForm />
      </div>
    </div>
  );
}
