/**
 * Konfigurasi Bersama — TikTok Coins (Admin Dashboard & Member APK)
 *
 * Cara isi:
 * 1. Buka https://jsonbin.io -> daftar / login gratis.
 * 2. Buat Bin baru berisi: {"settings":{"eulerApiKey":""},"members":[],"updatedAt":0}
 * 3. Copy "Bin ID" dan "X-Master-Key" (dari menu API Keys) ke bawah ini.
 */
window.APP_CONFIG = {
    // JSONBin.io v3 Credentials
    JSONBIN_BIN_ID: 'GANTI_DENGAN_BIN_ID_ANDA',
    JSONBIN_MASTER_KEY: 'GANTI_DENGAN_X_MASTER_KEY_ANDA',

    // Password default untuk membuka admin.html (bisa diubah di Dashboard Admin)
    ADMIN_PASSWORD: 'admin123',

    // Interval realtime (dalam milidetik)
    MEMBER_HEARTBEAT_MS: 10000,   // Member kirim status ON tiap 10 detik saat apk dibuka
    ADMIN_POLL_MS: 5000,          // Admin refresh data otomatis tiap 5 detik
    ONLINE_THRESHOLD_MS: 25000    // Member dianggap OFF jika tidak ada heartbeat > 25 detik
};