//
// DASHBOARD.JS — Versão Avançada (B)
// Você Mais Fit — Automação Profissional
//

// ====== CONFIGURAÇÃO DO SUPABASE ======
const SUPABASE_URL = "URL_AQUI";
const SUPABASE_ANON_KEY = "CHAVE_AQUI";

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);


// ====== FUNÇÃO PRINCIPAL ======
async function carregarDashboard() {
    try {
        // --- 1. Identificar usuário logado ---
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (userError || !user) {
            console.error("Usuário não autenticado.");
            alert("Você precisa fazer login novamente.");
            return;
        }

        // --- 2. Buscar dados na tabela ANAMNESIS ---
        const { data: registro, error: regErro } = await supabase
            .from("anamnesis")
            .select("*")
            .eq("user_id", user.id)
            .single();

        if (regErro || !registro) {
            console.error("Nenhum registro encontrado para este usuário.");
            alert("Nenhum dado encontrado. Preencha sua anamnese.");
            return;
        }

        // ====== 3. Preencher cards ======
        document.getElementById("score").textContent =
            registro.score_metabolico ?? "Sem dados";

        document.getElementById("perfil").textContent =
            registro.classificacao_psicologica ?? "Não informado";

        document.getElementById("coach").textContent =
            registro.funcionario_atribuido ?? "Atribuição pendente";

        // ====== 4. Preencher plano alimentar ======
        const planoBox = document.getElementById("planoAlimentar");
        planoBox.innerHTML = "";

        if (registro.plano_alimentar && Array.isArray(registro.plano_alimentar)) {
            registro.plano_alimentar.forEach(ref => {
                const li = document.createElement("li");
                li.textContent = ref;
                planoBox.appendChild(li);
            });
        } else {
            planoBox.innerHTML = "<li>Nenhum plano alimentar encontrado.</li>";
        }

        // ====== 5. Preencher treino ======
        const treinoBox = document.getElementById("treinoDoDia");
        treinoBox.innerHTML = "";

        if (registro.treino && Array.isArray(registro.treino)) {
            registro.treino.forEach(ex => {
                const li = document.createElement("li");
                li.textContent = ex;
                treinoBox.appendChild(li);
            });
        } else {
            treinoBox.innerHTML = "<li>Nenhum treino encontrado.</li>";
        }

        // ====== 6. Configurar botão do WhatsApp ======
        const telefone = registro.telefone?.replace(/\D/g, "");
        const mensagem = encodeURIComponent(
            "Olá! Sou seu coach da Vida + Fit. Vamos avançar no seu plano?"
        );

        if (telefone) {
            document.getElementById("whatsappBtn").href =
                https://wa.me/55?text=;
        } else {
            document.getElementById("whatsappBtn").href = "#";
        }

        console.log("Dashboard carregado com sucesso.");

    } catch (error) {
        console.error("Erro no dashboard:", error);
        alert("Erro ao carregar dados. Tente novamente.");
    }
}

// ====== EXECUTAR AUTOMATICAMENTE ======
window.onload = carregarDashboard;
