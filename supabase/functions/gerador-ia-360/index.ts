import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

serve(async (req) => {
  try {
    const payload = await req.json();
    const registro = payload.record;

    if (!registro || !registro.user_id) {
      console.error("Registro inválido recebido pelo webhook.");
      return new Response("Erro: registro inválido", { status: 400 });
    }

    const prompt = 
Você é um sistema especialista nível PhD em Nutrição, Educação Física, Endocrinologia,
Medicina Esportiva, Gastroenterologia e Controle Metabólico.

Com base na anamnese abaixo, gere:

1) plano_alimentar: array JSON de refeições (simples, práticas e personalizadas)
2) treino: array JSON de exercícios adaptados à rotina, dores e limitações
3) Aplicar automaticamente ajustes clínicos para:
   - Diabetes tipo 2
   - Refluxo (GERD)
   - Sedentarismo
   - Sobrepeso/obesidade
   - Sono ruim
   - Estresse alimentar

ANAMNESE:


FORMATO OBRIGATÓRIO DE RESPOSTA (APENAS JSON):
{
  "plano_alimentar": ["refeição 1", "refeição 2", ...],
  "treino": ["exercício 1", "exercício 2", ...]
}
;

    // Chamada à OpenAI
    const aiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": \Bearer \\,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }]
      }),
    });

    const aiData = await aiResponse.json();
    let conteudo = aiData.choices?.[0]?.message?.content;

    let jsonFinal;
    try {
      jsonFinal = JSON.parse(conteudo);
    } catch {
      // Tentativa de reparo
      const reparo = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": \Bearer \\,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: "Conserte o JSON abaixo e retorne somente JSON válido." },
            { role: "user", content: conteudo }
          ]
        }),
      });

      const reparoData = await reparo.json();
      jsonFinal = JSON.parse(reparoData.choices[0].message.content);
    }

    // Atualizar no banco
    await fetch(
      \https://\.supabase.co/rest/v1/anamnesis?user_id=eq.\\,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "apikey": Deno.env.get("SUPABASE_SERVICE_ROLE"),
          "Authorization": \Bearer \\,
        },
        body: JSON.stringify(jsonFinal),
      }
    );

    return new Response("OK", { status: 200 });

  } catch (e) {
    console.error("Erro geral:", e);
    return new Response("Erro interno", { status: 500 });
  }
});
