'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import type { User } from '@supabase/supabase-js';

interface Anamnesis {
  age: number;
  weight: number;
  height: number;
  goal: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const supabase = createClientComponentClient();

  const [user, setUser] = useState<User | null>(null);
  const [anamnesis, setAnamnesis] = useState<Anamnesis | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession();

        if (sessionError) throw sessionError;

        if (!session) {
          router.push('/login');
          return;
        }

        setUser(session.user);

        const { data, error: anamnesisError } = await supabase
          .from('anamnesis')
          .select('*')
          .eq('user_id', session.user.id)
          .single();

        if (anamnesisError && anamnesisError.code !== 'PGRST116') {
          throw anamnesisError;
        }

        setAnamnesis(data || null);
      } catch (err: any) {
        console.error('Erro ao carregar dados:', err);
        setError(err.message || 'Erro ao carregar dados.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router, supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-lg font-semibold text-gray-600 animate-pulse">
          Carregando...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <p className="text-red-500 font-semibold">Erro: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Tentar novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Sair
          </button>
        </div>

        {user && (
          <div className="bg-white p-4 rounded-lg shadow mb-6">
            <p className="text-gray-600">
              Bem-vindo, <span className="font-semibold">{user.email}</span>
            </p>
          </div>
        )}

        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Minha Anamnese
          </h2>
          {anamnesis ? (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-500">Idade</p>
                <p className="text-lg font-medium">{anamnesis.age} anos</p>
              </div>
              <div>
                <p className="text-gray-500">Peso</p>
                <p className="text-lg font-medium">{anamnesis.weight} kg</p>
              </div>
              <div>
                <p className="text-gray-500">Altura</p>
                <p className="text-lg font-medium">{anamnesis.height} m</p>
              </div>
              <div>
                <p className="text-gray-500">Objetivo</p>
                <p className="text-lg font-medium capitalize">
                  {anamnesis.goal}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-gray-500">
              Nenhum dado de anamnese encontrado.{' '}
              <Link
                href="/dashboard/anamnesis"
                className="text-blue-500 hover:underline"
              >
                Preencher anamnese
              </Link>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/dashboard/workouts"
            className="block p-6 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
          >
            <h3 className="text-xl font-bold">Treinos</h3>
            <p className="mt-2">Veja e gerencie seus treinos</p>
          </Link>
          <Link
            href="/dashboard/diets"
            className="block p-6 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
          >
            <h3 className="text-xl font-bold">Dietas</h3>
            <p className="mt-2">Veja e gerencie suas dietas</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
