import { MainLayout } from "~/components/layout/MainLayout";
import { LoginForm } from "~/features/auth/components/LoginForm";

export default function LoginPage() {
  return (
    <MainLayout>
      <div className="flex justify-center">
        <LoginForm />
      </div>
    </MainLayout>
  );
}
