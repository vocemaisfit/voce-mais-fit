Deno.serve(async (req) => {
  try {
    if (req.method !== 'POST') {
      return new Response('Method not allowed', { status: 405 });
    }

    const payload = await req.json();
    const { phone, score_metabolico: score } = payload;

    if (!phone || typeof score !== 'number') {
      return new Response(JSON.stringify({ error: 'Missing or invalid phone/score_metabolico' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const specialists = [
      { name: 'Dra. Ana', emoji: '👩‍⚕️', specialty: 'Medicina Geral' },
      { name: 'Coach Bruno', emoji: '🏋️', specialty: 'Condicionamento Físico' },
      { name: 'Dr. Carlos', emoji: '🩺', specialty: 'Endocrinologia' },
      { name: 'Nutri Daniela', emoji: '🥗', specialty: 'Nutrição' },
      { name: 'Psico Eli', emoji: '🧠', specialty: 'Psicologia' },
      { name: 'Coach Fabio', emoji: '💪', specialty: 'Treinamento Funcional' }
    ];

    const index = Math.floor(score) % specialists.length;
    const specialist = specialists[index];

    const message = Olá! 🎉 Seja bem-vindo(a) à nossa equipe de saúde!\n\nSeu score metabólico é .\n\nVocê foi atribuído(a) para  ****, especialista em **.\n\nEm breve entraremos em contato! 😊;

    const phoneNumberId = Deno.env.get('PHONE_NUMBER_ID');
    const accessToken = Deno.env.get('WHATSAPP_TOKEN');

    if (!phoneNumberId || !accessToken) {
      throw new Error('Missing WhatsApp credentials in environment variables');
    }

    const response = await fetch(https://graph.facebook.com/v18.0//messages, {
      method: 'POST',
      headers: {
        'Authorization': Bearer ,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: phone,
        type: 'text',
        text: { body: message },
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(WhatsApp API error: );
    }

    return new Response(JSON.stringify({ success: true, message: 'Welcome message sent' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
});
