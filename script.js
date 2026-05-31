const { createClient } = supabase;

const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-public-key';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Initialize user ID (replace with actual auth logic)
let userId = 'demo-user-id'; // TODO: Replace with supabase.auth.getUser().data.user?.id after auth

// Water buttons listeners
document.querySelectorAll('.water-button').forEach((button) => {
  button.addEventListener('click', async () => {
    button.classList.toggle('checked');
    const isChecked = button.classList.contains('checked');
    const glassNum = button.dataset.glass || 'default';
    const amountMl = parseInt(button.dataset.ml) || 250;
    const today = new Date().toISOString().split('T')[0];

    try {
      const { error } = await supabase
        .from('water_logs')
        .upsert({ 
          user_id: userId, 
          date: today, 
          glass: glassNum, 
          amount_ml: amountMl, 
          checked: isChecked 
        });
      if (error) throw error;
      console.log('Water log saved');
    } catch (error) {
      console.error('Error saving water log:', error.message);
      // Revert toggle on error
      button.classList.toggle('checked');
    }
  });
});

// Nutrition file upload
document.getElementById('nutrition-upload')?.addEventListener('click', async () => {
  const fileInput = document.getElementById('nutrition-file');
  const file = fileInput?.files[0];
  if (!file) {
    console.error('No file selected');
    return;
  }

  const fileExt = file.name.split('.').pop();
  const filePath = `${userId}/nutrition_${Date.now()}.${fileExt}`;

  try {
    // Upload to storage
    const { data, error: uploadError } = await supabase.storage
      .from('nutrition_images')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('nutrition_images')
      .getPublicUrl(filePath);

    // Insert log
    const { error: insertError } = await supabase
      .from('nutrition_logs')
      .insert({
        user_id: userId,
        image_url: publicUrl,
        filename: file.name,
        uploaded_at: new Date().toISOString()
      });

    if (insertError) throw insertError;

    console.log('Nutrition log uploaded:', publicUrl);
    fileInput.value = ''; // Reset input
  } catch (error) {
    console.error('Upload error:', error.message);
  }
});

console.log('Supabase script loaded');
