export default function Settings() {
  return (
    <div className="px-10 py-10">
      <h1 className="text-xl font-semibold text-zinc-900">Settings</h1>
      <p className="mt-1 text-sm text-zinc-400">Halaman pengaturan — bisa dikembangkan sesuai kebutuhan.</p>

      <div className="mt-8 max-w-md rounded-2xl border border-zinc-200 bg-white p-6">
        <p className="text-sm font-medium text-zinc-700">Belum ada pengaturan tersedia.</p>
        <p className="mt-1 text-sm text-zinc-400">
          Tambahkan section seperti profil, integrasi, atau preferensi notifikasi di sini.
        </p>
      </div>
    </div>
  )
}
