const supabaseUrl = 'https://gulxmihfztaderwtceoq.supabase.co';
const supabaseKey = ' eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd1bHhtaWhmenRhZGVyd3RjZW9xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgxOTU5MzIsImV4cCI6MjA5Mzc3MTkzMn0.iWGM4mAXgL8sW6D5oDZCryjRueGA0ff-w1-XKpWR73A';
const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

async function checkAuthAndRedirect() {
    const { data: { session } } = await supabase.auth.getSession();
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    // 1. Se não estiver logado, manda para o login
    if (!session) {
        if (currentPath !== 'auth.html' && currentPath !== 'index.html') {
            window.location.href = 'auth.html';
        }
        return;
    }

    // 2. Se estiver logado, verifica se já preencheu a anamnese
    const { data: anamnesis } = await supabase
        .from('anamnesis')
        .select('id')
        .eq('user_id', session.user.id)
        .maybeSingle();

    if (anamnesis) {
        // Já tem anamnese: não deixa voltar para login ou formulário
        if (currentPath === 'auth.html' || currentPath === 'anamnese.html') {
            window.location.href = 'dashboard.html';
        }
    } else {
        // Não tem anamnese: obriga a preencher
        if (currentPath !== 'anamnese.html') {
            window.location.href = 'anamnese.html';
        }
    }
}

document.addEventListener('DOMContentLoaded', checkAuthAndRedirect);
