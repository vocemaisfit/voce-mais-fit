

function calcularPerfil(dados) {
  // Simple calculation based on BMI for demonstration
  const altura = dados.altura || 1.70;
  const peso = dados.peso || 70;
  const imc = peso / (altura ** 2);
  let score_metabolico = Math.round(imc * 7);

  let perfil_psicologico;
  if (score_metabolico < 15) {
    perfil_psicologico = "Acolhedora";
  } else if (score_metabolico < 20) {
    perfil_psicologico = "Empática";
  } else if (score_metabolico < 25) {
    perfil_psicologico = "Motivador";
  } else if (score_metabolico < 30) {
    perfil_psicologico = "Firme";
  } else if (score_metabolico < 35) {
    perfil_psicologico = "Analítico";
  } else {
    perfil_psicologico = "Emagrecimento";
  }

  const perfis = {
    "Acolhedora": "Dra. Ana",
    "Firme": "Coach Bruno",
    "Analítico": "Dr. Carlos",
    "Emagrecimento": "Nutri Daniela",
    "Empática": "Psico Eli",
    "Motivador": "Coach Fabio"
  };

  const funcionario_atribuido = perfis[perfil_psicologico] || "Não atribuído";

  return {
    score_metabolico,
    perfil_psicologico,
    funcionario_atribuido
  };
}
