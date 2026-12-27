// The primary route payloads are prefetched. If a user beats the cache or
// navigates on a slow connection, give immediate accessible feedback instead
// of keeping the old page visible until the entire route has arrived.
export default function Loading() {
  return (
    <main className="relative z-10 flex min-h-screen items-center justify-center px-5 text-slate-300" aria-busy="true">
      <p role="status" className="text-sm font-medium">Loading Shotmap Studio…</p>
    </main>
  );
}
