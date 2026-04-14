import AppShell from "@/components/AppShell";
import CreatorApplicationForm from "@/components/CreatorApplicationForm";

export default function CreatorApplyPage() {
  return (
    <AppShell>
      <div className="panel">
        <h1>Creator application</h1>
        <CreatorApplicationForm />
      </div>
    </AppShell>
  );
}
