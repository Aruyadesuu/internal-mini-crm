import { useState } from 'react'

/**
 * Halaman statis (mockup) — belum terhubung ke Supabase.
 * Tujuannya menunjukkan bagaimana sebuah automation rule dieksekusi:
 * Trigger -> Condition -> Action, secara visual dan berurutan.
 */

const rules = [
  {
    id: 1,
    name: 'New Lead Follow-up',
    description: 'Sambut klien baru secara otomatis sebelum mereka dingin.',
    active: true,
    steps: [
      { type: 'trigger', label: 'Client baru ditambahkan', detail: 'status = Lead' },
      { type: 'condition', label: 'Dalam 24 jam terakhir', detail: 'created_at < 1 hari' },
      { type: 'action', label: 'Kirim email welcome', detail: 'via template "Welcome"' },
      { type: 'action', label: 'Assign ke sales rep', detail: 'round-robin' },
    ],
  },
  {
    id: 2,
    name: 'Inactive Client Re-engagement',
    description: 'Tandai klien yang sudah lama tidak ada aktivitas.',
    active: true,
    steps: [
      { type: 'trigger', label: 'Status berubah ke Inactive', detail: 'status update' },
      { type: 'condition', label: 'Tidak ada aktivitas 30 hari', detail: 'last_activity > 30d' },
      { type: 'action', label: 'Buat task follow-up', detail: 'assigned ke Account Manager' },
    ],
  },
  {
    id: 3,
    name: 'Deal Won Notification',
    description: 'Beri tahu tim begitu klien resmi jadi pelanggan aktif.',
    active: false,
    steps: [
      { type: 'trigger', label: 'Status berubah ke Active', detail: 'status update' },
      { type: 'action', label: 'Kirim notifikasi Slack', detail: '#sales channel' },
      { type: 'action', label: 'Update dashboard stat', detail: 'revenue counter +1' },
    ],
  },
]

const stepStyles = {
  trigger: { dot: 'bg-indigo-600', chip: 'bg-indigo-50 text-indigo-700', label: 'Trigger' },
  condition: { dot: 'bg-amber-500', chip: 'bg-amber-50 text-amber-700', label: 'Condition' },
  action: { dot: 'bg-emerald-600', chip: 'bg-emerald-50 text-emerald-700', label: 'Action' },
}

export default function AutomationMockup() {
  return (
    <div className="px-10 py-10">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-zinc-900">Automation</h1>
          <p className="mt-1 text-sm text-zinc-400">
            Aturan otomatis yang berjalan di belakang setiap perubahan data klien.
          </p>
        </div>
        <button
          disabled
          className="cursor-not-allowed rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-400"
          title="Mockup — belum terhubung ke database"
        >
          + New Rule
        </button>
      </div>

      <div className="space-y-5">
        {rules.map((rule) => (
          <RuleCard key={rule.id} rule={rule} />
        ))}
      </div>
    </div>
  )
}

function RuleCard({ rule }) {
  const [active, setActive] = useState(rule.active)

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h3 className="text-sm font-semibold text-zinc-900">{rule.name}</h3>
            <span
              className={[
                'rounded-full px-2 py-0.5 text-xs font-medium',
                active ? 'bg-emerald-50 text-emerald-700' : 'bg-zinc-100 text-zinc-400',
              ].join(' ')}
            >
              {active ? 'Active' : 'Paused'}
            </span>
          </div>
          <p className="mt-1 text-sm text-zinc-400">{rule.description}</p>
        </div>

        <Toggle checked={active} onChange={() => setActive((v) => !v)} />
      </div>

      {/* Pipeline */}
      <div className="flex flex-wrap items-stretch gap-3">
        {rule.steps.map((step, i) => {
          const style = stepStyles[step.type]
          return (
            <div key={i} className="flex items-stretch">
              <div className="flex min-w-[180px] flex-col gap-2 rounded-xl border border-zinc-100 bg-zinc-50/60 px-4 py-3">
                <span
                  className={[
                    'inline-flex w-fit items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium',
                    style.chip,
                  ].join(' ')}
                >
                  <span className={['h-1.5 w-1.5 rounded-full', style.dot].join(' ')} />
                  {style.label}
                </span>
                <p className="text-sm font-medium leading-snug text-zinc-800">{step.label}</p>
                <p className="text-xs text-zinc-400">{step.detail}</p>
              </div>

              {i < rule.steps.length - 1 && (
                <div className="flex items-center px-2">
                  <ArrowIcon className="h-4 w-4 text-zinc-300" />
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={onChange}
      role="switch"
      aria-checked={checked}
      className={[
        'relative h-6 w-11 shrink-0 rounded-full transition-colors',
        checked ? 'bg-indigo-600' : 'bg-zinc-200',
      ].join(' ')}
    >
      <span
        className={[
          'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform',
          checked ? 'translate-x-[22px]' : 'translate-x-0.5',
        ].join(' ')}
      />
    </button>
  )
}

function ArrowIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M5 12h13m0 0-4-4m4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
