// ===== Konfigurasi Firebase untuk notifikasi HP (web push) SIAR =====
// Isi dari Firebase Console -> Setelan proyek -> Umum -> Aplikasi web Anda -> "Konfigurasi SDK" (pilih "Config").
// VAPID_KEY: Setelan proyek -> Cloud Messaging -> Konfigurasi web -> Sertifikat push web -> "Pasangan kunci".
// Nilai-nilai ini memang publik (aman ditaruh di GitHub). JANGAN taruh kunci akun layanan (berkas JSON) di sini.
self.SIAR_FIREBASE = {
  apiKey: 'AIzaSyDb205cOePVR-RipKZF6MIDd146k2R8J-0',
  authDomain: 'siar-bkk.firebaseapp.com',
  projectId: 'siar-bkk',
  messagingSenderId: '348622020336',
  appId: '1:348622020336:web:1ba413b817acd5ca986c35'
};
self.SIAR_VAPID_KEY = 'BFHW934M23PrBnhQYSdWF4yPa7t5MLwWG9sVzu7G8tiqrl5ljskY-vQfS_7hcZ25RzywlXK9CTLI2uHHdabUIAc';
