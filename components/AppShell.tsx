import Link from "next/link";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header className="topbar">
        <div className="topbar-inner">
          <Link href="/" className="brand">
            <span className="brand-mark" />
            <span>yourchannel<span className="brand-sub">Complete strong starter</span></span>
          </Link>
          <div className="search"><input placeholder="Search videos, creators, live" /></div>
          <div className="top-actions">
            <Link href="/creator/apply" className="button-secondary">Become creator</Link>
            <Link href="/auth" className="button">Sign in</Link>
          </div>
        </div>
      </header>
      <div className="layout">
        <aside className="sidebar">
          <Link href="/" className="sidebar-link active">Home</Link>
          <Link href="/watch/demo-1" className="sidebar-link">Watch</Link>
          <Link href="/auth" className="sidebar-link">Auth</Link>
          <Link href="/account" className="sidebar-link">Account</Link>
          <Link href="/creator/apply" className="sidebar-link">Creator apply</Link>
          <Link href="/account/age-verification" className="sidebar-link">Age verification</Link>
          <Link href="/studio" className="sidebar-link">Studio</Link>
          <Link href="/admin" className="sidebar-link">Admin</Link>
          <Link href="/dashboard" className="sidebar-link">Dashboard</Link>
        </aside>
        <main className="main">{children}</main>
      </div>
    </div>
  );
}
