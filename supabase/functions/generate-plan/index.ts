import { serve } from "https://deno.land/std@0.177.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const supabaseUrl = Deno.env.get("SUPABASE_URL")!
const supabaseServiceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
const supabase = createClient(supabaseUrl, supabaseServiceRoleKey)

serve(async (req) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Método não permitido" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    })
  }

  try {
    const { user_id, ...anamnese } = await req.json()

    // Validação básica
    if (!user_id || !anamnese) {
      return new Response(JSON.stringify({ error: "user_id e dados da anamnese são obrigatórios" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    }

    // Construir prompt estruturado (placeholder para integração com IA)
    const prompt = 
    Com base nos seguintes dados do usuário:
    Idade: \
    Peso: \
    Altura: \
    Objetivo: \
    Nível de atividade: \
    Restrições alimentares: \

    Gere um plano de treino e um plano alimentar personalizados no formato JSON.
    O JSON deve ter as chaves "treino" e "plano_alimentar", cada uma contendo um objeto com os detalhes.
    

    // Aqui você integraria com uma API de IA (ex: OpenAI) para gerar os planos
    // Simulação de resposta:
    const generatedPlans = {
      treino: {
        tipo: "Full Body",
        exercicios: ["Agachamento", "Supino", "Remada"],
        frequencia: "3x por semana"
      },
      plano_alimentar: {
        cafe_da_manha: "Ovos mexidos com aveia",
        almoco: "Frango grelhado com arroz integral",
        jantar: "Salmão com legumes"
      }
    }

    // Atualizar a tabela anamnesis com os planos gerados
    const { error: updateError } = await supabase
      .from("anamnesis")
      .update({
        treino: generatedPlans.treino,
        plano_alimentar: generatedPlans.plano_alimentar,
        updated_at: new Date().toISOString()
      })
      .eq("user_id", user_id)

    if (updateError) {
      throw new Error(\Erro ao atualizar anamnese: \\)
    }

    return new Response(JSON.stringify({ success: true, data: generatedPlans }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    })

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
})
