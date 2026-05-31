import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

serve(async (req) => {
  try {
    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE") ?? ""
    );

    const body = await req.json();
    
    // Mapeamento específico da Kiwify
    const email = body.Customer?.email || body.customer?.email;
    const name = body.Customer?.full_name || body.customer?.full_name;
    const status = body.order_status;

    // Só libera se o status for 'paid' ou 'approved'
    if (status !== "paid" && status !== "approved") {
      return new Response("Aguardando pagamento", { status: 200 });
    }

    const { data: user, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email: email,
      password: "VidaMaisFit123", // O cliente deve alterar no primeiro login
      email_confirm: true,
      user_metadata: { full_name: name }
    });

    if (authError && authError.message !== "User already registered") throw authError;

    return new Response(JSON.stringify({ message: "Acesso liberado" }), { status: 200 });
  } catch (error) {
    return new Response(error.message, { status: 500 });
  }
});
