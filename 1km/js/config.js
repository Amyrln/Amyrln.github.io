/* 1KM site settings. The publishable key is safe to be public: the database only lets visitors add a sign-up,
   and only the admin email can read them (row-level security). */
window.KM = {
  url: 'https://cqgbioqqjtkykrbxsfue.supabase.co',
  key: 'sb_publishable_TRg6M6uYFzfLCuQgTbdgjg_Hn7xWI5D',
  adminEmail: 'amirlan.gerelchuluun@gmail.com',
  formUrl: 'https://amyrln.github.io/1km/',
};
window.KM.db = window.supabase && window.supabase.createClient ? window.supabase.createClient(window.KM.url, window.KM.key) : null;
