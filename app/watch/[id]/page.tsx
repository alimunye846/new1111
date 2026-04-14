import AppShell from "@/components/AppShell";
import { demoVideos } from "@/lib/demo";

export default async function WatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const active = demoVideos.find(v => v.id === id) || demoVideos[0];
  return (
    <AppShell>
      <div className="panel">
        <div className="thumb" style={{borderRadius: 20}}>{active.restricted_18 ? "18+" : "▶"}</div>
        <h1 style={{marginTop: 18}}>{active.title}</h1>
        <p className="muted" style={{marginTop: 10}}>{active.creator} • {active.views} • {active.age}</p>
        <div className="note">Ready to connect to signed playback, comments, saves, subscriptions, and 18+ gating in your live backend.</div>
      </div>
    </AppShell>
  );
}
