import { useClients } from '../hooks/useClients'

export default function Dashboard() {
  const { clients, loading } = useClients()

  const total = clients.length
  const active = clients.filter((c) => c.status === 'active').length
  const leads = clients.filter((c) => c.status === 'lead').length

  const stats = [
    { label: 'Total Clients', value: total },
    { label: 'Active', value: active },
    { label: 'Leads', value: leads },
  ]

  return (
    <div className="px-10 py-10">
      <h1 className="text-xl font-semibold text-zinc-900">Dashboard</h1>
      <p className="mt-1 text-sm text-zinc-400">Ringkasan singkat status klien kamu.</p>

      <div className="mt-8 grid grid-cols-3 gap-5">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-zinc-200 bg-white p-6">
            <p className="text-sm text-zinc-400">{stat.label}</p>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-zinc-900">
              {loading ? '—' : stat.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
