import AppShell from "@/components/AppShell";
import { LoginForm, SignUpForm } from "@/components/AuthForms";

export default function AuthPage() {
  return (
    <AppShell>
      <div className="video-grid" style={{gridTemplateColumns: "1fr 1fr"}}>
        <div className="panel">
          <h1>Create account</h1>
          <SignUpForm />
        </div>
        <div className="panel">
          <h1>Sign in</h1>
          <LoginForm />
        </div>
      </div>
    </AppShell>
  );
}
