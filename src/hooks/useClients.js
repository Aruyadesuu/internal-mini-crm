import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../supabaseClient'

/**
 * Hook terpusat untuk semua operasi CRUD tabel `clients`.
 * Skema tabel yang diasumsikan (buat di Supabase SQL editor):
 *
 * create table clients (
 *   id uuid primary key default gen_random_uuid(),
 *   name text not null,
 *   email text,
 *   phone text,
 *   company text,
 *   status text default 'lead',          -- 'lead' | 'active' | 'inactive'
 *   created_at timestamptz default now()
 * );
 */
export function useClients() {
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // READ — dipanggil otomatis saat komponen yang memakai hook ini mount
  const fetchClients = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('clients')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setError(error.message)
    } else {
      setClients(data)
      setError(null)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchClients()
  }, [fetchClients])

  // CREATE
  const addClient = async (newClient) => {
    const { data, error } = await supabase
      .from('clients')
      .insert([newClient])
      .select()
      .single()

    if (error) throw error
    setClients((prev) => [data, ...prev])
    return data
  }

  // UPDATE (disiapkan untuk pengembangan fitur edit ke depannya)
  const updateClient = async (id, updates) => {
    const { data, error } = await supabase
      .from('clients')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    setClients((prev) => prev.map((c) => (c.id === id ? data : c)))
    return data
  }

  // DELETE
  const deleteClient = async (id) => {
    const { error } = await supabase.from('clients').delete().eq('id', id)
    if (error) throw error
    setClients((prev) => prev.filter((c) => c.id !== id))
  }

  return {
    clients,
    loading,
    error,
    fetchClients,
    addClient,
    updateClient,
    deleteClient,
  }
}
