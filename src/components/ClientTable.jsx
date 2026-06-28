import { useState } from 'react'

const statusStyles = {
  active: 'bg-emerald-50 text-emerald-700',
  lead: 'bg-amber-50 text-amber-700',
  inactive: 'bg-zinc-100 text-zinc-500',
}

export default function ClientTable({ clients, loading, error, onDelete }) {
  const [pendingDelete, setPendingDelete] = useState(null) // client object | null
  const [deleting, setDeleting] = useState(false)

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return
    setDeleting(true)
    try {
      await onDelete(pendingDelete.id)
      setPendingDelete(null)
    } catch (err) {
      // Biarkan dialog terbuka dan tampilkan error agar user bisa coba lagi
      console.error(err)
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return <TableSkeleton />
  }

  if (error) {
    return (
      <div className="rounded-xl border border-rose-100 bg-rose-50 px-5 py-4 text-sm text-rose-600">
        Gagal memuat data klien: {error}
      </div>
    )
  }

  if (clients.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-zinc-200 px-6 py-16 text-center">
        <p className="text-sm font-medium text-zinc-900">Belum ada klien</p>
        <p className="mt-1 text-sm text-zinc-400">
          Tambahkan klien pertama kamu lewat tombol &ldquo;Add Client&rdquo; di kanan atas.
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-100 text-xs uppercase tracking-wide text-zinc-400">
              <th className="px-6 py-3.5 font-medium">Name</th>
              <th className="px-6 py-3.5 font-medium">Email</th>
              <th className="px-6 py-3.5 font-medium">Phone</th>
              <th className="px-6 py-3.5 font-medium">Company</th>
              <th className="px-6 py-3.5 font-medium">Status</th>
              <th className="px-6 py-3.5 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr
                key={client.id}
                className="border-b border-zinc-50 last:border-0 hover:bg-zinc-50/60"
              >
                <td className="px-6 py-4 font-medium text-zinc-900">{client.name}</td>
                <td className="px-6 py-4 text-zinc-500">{client.email || '—'}</td>
                <td className="px-6 py-4 text-zinc-500">{client.phone || '—'}</td>
                <td className="px-6 py-4 text-zinc-500">{client.company || '—'}</td>
                <td className="px-6 py-4">
                  <span
                    className={[
                      'inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize',
                      statusStyles[client.status] || statusStyles.lead,
                    ].join(' ')}
                  >
                    {client.status || 'lead'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => setPendingDelete(client)}
                    className="rounded-md p-2 text-zinc-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                    aria-label={`Hapus ${client.name}`}
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Popup konfirmasi delete */}
      {pendingDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/40 px-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50">
              <TrashIcon className="h-5 w-5 text-rose-600" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-zinc-900">Hapus klien ini?</h3>
            <p className="mt-1.5 text-sm text-zinc-500">
              <span className="font-medium text-zinc-700">{pendingDelete.name}</span> akan
              dihapus secara permanen dari database. Aksi ini tidak bisa dibatalkan.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setPendingDelete(null)}
                disabled={deleting}
                className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 disabled:opacity-50"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmDelete}
                disabled={deleting}
                className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-500 disabled:opacity-50"
              >
                {deleting ? 'Menghapus…' : 'Hapus'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function TableSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white">
      <div className="border-b border-zinc-100 px-6 py-3.5">
        <div className="h-3 w-1/3 rounded bg-zinc-100" />
      </div>
      {[...Array(4)].map((_, i) => (
        <div key={i} className="flex items-center gap-6 border-b border-zinc-50 px-6 py-4 last:border-0">
          <div className="h-3 w-32 rounded bg-zinc-100" />
          <div className="h-3 w-40 rounded bg-zinc-100" />
          <div className="h-3 w-24 rounded bg-zinc-100" />
          <div className="h-3 w-28 rounded bg-zinc-100" />
        </div>
      ))}
    </div>
  )
}

function TrashIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-9 0 1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M10 11v6m4-6v6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
