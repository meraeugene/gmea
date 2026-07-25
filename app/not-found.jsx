import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-slate-100 px-6 text-center">
      <div>
        <p className="text-xs font-black uppercase tracking-[.24em] text-blue-700">GMEA Marketing</p>
        <h1 className="mt-3 text-5xl font-black tracking-[-.05em] text-slate-900">Page not found</h1>
        <p className="mt-4 text-slate-600">The page you requested does not exist.</p>
        <Link className="mt-7 inline-flex rounded-lg bg-slate-900 px-5 py-3 text-sm font-black text-white" href="/">Choose a GMEA service</Link>
      </div>
    </main>
  );
}
