// Você Mais Fit - Supabase Auth Configuration
// Compatible with Supabase JS loaded via CDN: <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>

const supabaseUrl = 'https://your-project.supabase.co';
const supabaseAnonKey = 'your-anon-public-key';

const { createClient } = supabase;
const supabaseClient = createClient(supabaseUrl, supabaseAnonKey);

async function handleLogin(email, password) {
  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    alert('Login error: ' + error.message);
  } else {
    window.location.href = 'index.html';
  }
}

async function handleSignup(email, password) {
  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password
  });

  if (error) {
    alert('Signup error: ' + error.message);
  } else {
    alert('Check your email for confirmation link!');
    window.location.href = 'index.html';
  }
}

// Expose functions globally for use in HTML
window.handleLogin = handleLogin;
window.handleSignup = handleSignup;
