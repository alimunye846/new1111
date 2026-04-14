import AppShell from "@/components/AppShell";
import Link from "next/link";
import { demoVideos } from "@/lib/demo";

export default function HomePage() {
  return (
    <AppShell>
      <section className="hero">
        <div className="panel hero-banner">
          <span className="kicker">Complete strong build</span>
          <h1 className="hero-title">One stronger download with the core pages, creator flow, account surfaces, and backend-ready setup together.</h1>
          <p className="hero-copy">Use this as the main base for your Vercel + Supabase launch setup.</p>
          <div className="row">
            <Link href="/watch/demo-1" className="button">Open watch page</Link>
            <Link href="/auth" className="button-secondary">Open auth</Link>
          </div>
        </div>
        <div className="panel">
          <div className="note">Includes auth, account, age verification, creator apply, studio, admin, dashboard, and schema files.</div>
        </div>
      </section>

      <section>
        <h2>Feed</h2>
        <div className="video-grid" style={{marginTop: 14}}>
          {demoVideos.map((video) => (
            <Link href={`/watch/${video.id}`} key={video.id} className="card">
              <div className="thumb">{video.restricted_18 ? "18+" : "▶"}</div>
              <div className="card-body">
                <div className="card-title">{video.title}</div>
                <div className="card-meta">{video.creator}</div>
                <div className="card-meta">{video.views} • {video.age}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
