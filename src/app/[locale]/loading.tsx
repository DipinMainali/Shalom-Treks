export default function LocaleLoading() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-4 py-16 sm:px-6 lg:px-8">
      <div className="bg-muted mb-6 h-10 w-64 rounded-2xl" />
      <div className="bg-muted mb-12 h-5 w-96 max-w-full rounded-xl" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="bg-muted h-72 rounded-3xl" />
        <div className="bg-muted h-72 rounded-3xl" />
        <div className="bg-muted h-72 rounded-3xl" />
      </div>
    </div>
  );
}
