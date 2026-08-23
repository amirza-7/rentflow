export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Property Management
          </p>

          <h1 className="text-5xl font-bold tracking-tight">
            Welcome to RentFlow
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-slate-400">
            Manage properties, tenants, rent payments, leases and
            notifications from one place.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Properties</p>
            <p className="mt-3 text-4xl font-bold">0</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Units</p>
            <p className="mt-3 text-4xl font-bold">0</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Occupied</p>
            <p className="mt-3 text-4xl font-bold text-green-400">0</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">Overdue</p>
            <p className="mt-3 text-4xl font-bold text-red-400">0</p>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <h2 className="text-2xl font-semibold">
            Your property dashboard
          </h2>

          <p className="mt-2 text-slate-400">
            Your properties, tenants and rent information will appear here.
          </p>

          <button className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700">
            Add your first property
          </button>
        </div>
      </div>
    </main>
  );
}