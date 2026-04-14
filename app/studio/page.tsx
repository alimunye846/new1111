import AppShell from "@/components/AppShell";
import UploadForm from "@/components/UploadForm";
export default function Page() {
  return (
    <AppShell>
      <div className="panel">
        <h1>Creator Studio</h1>
        <UploadForm />
      </div>
    </AppShell>
  );
}
