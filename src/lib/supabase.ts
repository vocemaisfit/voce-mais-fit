import { createClientComponentClient, createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import type { CookieOptions } from '@supabase/auth-helpers-nextjs'

export function createClient() {
  return createClientComponentClient({
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL!,
    supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  })
}

export function createServerClient(cookieStore: ReturnType<typeof cookies>) {
  return createServerComponentClient({
    cookies: () => cookieStore,
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL!,
    supabaseKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  })
}

export async function signUp(email: string, password: string) {
  const supabase = createClient()
  try {
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error instanceof Error ? error.message : 'Erro ao criar conta' }
  }
}

export async function signIn(email: string, password: string) {
  const supabase = createClient()
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error instanceof Error ? error.message : 'Erro ao fazer login' }
  }
}

export async function signOut() {
  const supabase = createClient()
  try {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    return { error: null }
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Erro ao sair' }
  }
}

export async function getSession() {
  const supabase = createClient()
  try {
    const { data, error } = await supabase.auth.getSession()
    if (error) throw error
    return { data: data?.session ?? null, error: null }
  } catch (error) {
    return { data: null, error: error instanceof Error ? error.message : 'Erro ao obter sessão' }
  }
}

export async function getUser() {
  const supabase = createClient()
  try {
    const { data, error } = await supabase.auth.getUser()
    if (error) throw error
    return { data: data?.user ?? null, error: null }
  } catch (error) {
    return { data: null, error: error instanceof Error ? error.message : 'Erro ao obter usuário' }
  }
}

export async function fetchAnamnesis(userId: string) {
  const supabase = createClient()
  try {
    const { data, error } = await supabase
      .from('anamnesis')
      .select('*')
      .eq('user_id', userId)
      .single()
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error instanceof Error ? error.message : 'Erro ao buscar anamnese' }
  }
}

export async function fetchWorkouts(userId: string) {
  const supabase = createClient()
  try {
    const { data, error } = await supabase
      .from('workouts')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error instanceof Error ? error.message : 'Erro ao buscar treinos' }
  }
}

export async function fetchDiets(userId: string) {
  const supabase = createClient()
  try {
    const { data, error } = await supabase
      .from('diets')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error instanceof Error ? error.message : 'Erro ao buscar dietas' }
  }
}

export async function createAnamnesis(anamnesisData: Record<string, unknown>) {
  const supabase = createClient()
  try {
    const { data, error } = await supabase
      .from('anamnesis')
      .insert([anamnesisData])
      .select()
      .single()
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error instanceof Error ? error.message : 'Erro ao criar anamnese' }
  }
}
