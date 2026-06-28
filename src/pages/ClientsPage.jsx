import { useState } from 'react'
import { useClients } from '../hooks/useClients'
import ClientTable from '../components/ClientTable'
import AddClientModal from '../components/AddClientModal'

export default function ClientsPage() {
  const { clients, loading, error, addClient, deleteClient } = useClients()
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="px-10 py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-zinc-900">Clients</h1>
          <p className="mt-1 text-sm text-zinc-400">
            {clients.length} klien terdaftar di database kamu.
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500"
        >
          + Add Client
        </button>
      </div>

      <ClientTable
        clients={clients}
        loading={loading}
        error={error}
        onDelete={deleteClient}
      />

      <AddClientModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={addClient}
      />
    </div>
  )
}
