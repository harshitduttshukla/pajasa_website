export default function LocationLoading() {
  return (
    <div className="pt-20 min-h-screen bg-[#FAFAF8]" role="status" aria-label="Loading location properties">
      <div className="bg-[#F5F1E8] min-h-[420px] flex items-center">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-10 lg:px-8 py-16">
          <div className="h-4 w-32 rounded bg-[#29264E]/15 animate-pulse mb-8" />
          <div className="h-12 w-full max-w-lg rounded bg-[#29264E]/15 animate-pulse mb-4" />
          <div className="h-6 w-full max-w-md rounded bg-[#29264E]/10 animate-pulse" />
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((item) => (
          <div key={item} className="h-72 rounded-2xl bg-slate-200 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
