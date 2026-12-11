export default function Loading() {
  return (
    <div
      className="mx-auto max-w-5xl px-4 py-16 sm:px-6"
      role="status"
      aria-label="Loading content"
    >
      <div className="space-y-4">
        <div className="h-5 w-40 animate-pulse rounded bg-slate-200" />
        <div className="h-10 w-3/4 animate-pulse rounded bg-slate-200" />
        <div className="h-24 w-full animate-pulse rounded bg-slate-200" />
      </div>
    </div>
  );
}
