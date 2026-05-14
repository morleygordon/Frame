import { supabase } from './supabase'

export const uploadImage = async (file, _projectId) => {
  const fileExt = file.name.split('.').pop()
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 11)}.${fileExt}`
  const filePath = `images/${fileName}`

  const { error: uploadError } = await supabase.storage.from('frame-images').upload(filePath, file, {
    cacheControl: '3600',
    upsert: false
  })

  if (uploadError) throw uploadError

  const { data: signed, error: signError } = await supabase.storage
    .from('frame-images')
    .createSignedUrl(filePath, 60 * 60 * 24 * 7)

  if (signError) throw signError

  return { filePath, signedUrl: signed.signedUrl }
}

export const getSignedImageUrl = async (storagePath, expiresIn = 60 * 60 * 24) => {
  const { data, error } = await supabase.storage.from('frame-images').createSignedUrl(storagePath, expiresIn)
  if (error) throw error
  return data.signedUrl
}

export const getImageBase64 = async (storagePath) => {
  const { data, error } = await supabase.storage.from('frame-images').download(storagePath)
  if (error) throw error
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Failed to read image'))
    reader.onloadend = () => {
      const result = reader.result
      if (typeof result !== 'string') {
        reject(new Error('Unexpected FileReader result'))
        return
      }
      const base64 = result.split(',')[1]
      resolve(base64)
    }
    reader.readAsDataURL(data)
  })
}

export const getAll = async (table) => {
  const { data, error } = await supabase.from(table).select('*').order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export const getById = async (table, id) => {
  const { data, error } = await supabase.from(table).select('*').eq('id', id).single()
  if (error) throw error
  return data
}

export const insert = async (table, record) => {
  const { data, error } = await supabase.from(table).insert(record).select().single()
  if (error) throw error
  return data
}

export const update = async (table, id, updates) => {
  const { data, error } = await supabase.from(table).update(updates).eq('id', id).select().single()
  if (error) throw error
  return data
}

export const remove = async (table, id) => {
  const { error } = await supabase.from(table).delete().eq('id', id)
  if (error) throw error
}

export const get500Locations = async (status = null) => {
  let query = supabase.from('locations_500').select('*').order('rank', { ascending: true })
  if (status) query = query.eq('status', status)
  const { data, error } = await query
  if (error) throw error
  return data
}

export const updateLocationStatus = async (id, status, notes = '') => {
  const updates = { status, updated_at: new Date().toISOString() }
  if (notes) updates.notes = notes
  if (status === 'completed') {
    updates.visit_dates = [new Date().toISOString()]
  }
  if (status === 'finished_for_now') {
    const returnDate = new Date()
    returnDate.setMonth(returnDate.getMonth() + 18)
    updates.return_prompt_date = returnDate.toISOString().slice(0, 10)
  }
  return update('locations_500', id, updates)
}

export const getFinancialSummary = async () => {
  const { data, error } = await supabase.from('financial_records').select('*').order('date', { ascending: false })
  if (error) throw error
  return data
}

export const getLatestCareerScore = async () => {
  const { data, error } = await supabase
    .from('career_scores')
    .select('*')
    .order('week_of', { ascending: false })
    .limit(1)
    .maybeSingle()
  if (error) return null
  return data
}
