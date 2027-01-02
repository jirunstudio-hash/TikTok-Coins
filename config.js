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
    JSONBIN_BIN_ID: '6b389ee420bef432c7541829',
    JSONBIN_MASTER_KEY: '$2a$10$qrJwoMdBfzGoUXtA0TUb4.HRpxqAa1Qf8uO2rV9PwNM8WDsXT5HE6',

    // Password default untuk membuka admin.html (bisa diubah di Dashboard Admin)
    ADMIN_PASSWORD: 'JirunSmd27-',

    // Interval realtime (dalam milidetik)
    MEMBER_HEARTBEAT_MS: 10000,   // Member kirim status ON tiap 10 detik saat apk dibuka
    ADMIN_POLL_MS: 5000,          // Admin refresh data otomatis tiap 5 detik
    ONLINE_THRESHOLD_MS: 25000    // Member dianggap OFF jika tidak ada heartbeat > 25 detik
};
