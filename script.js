// GANTI DENGAN URL DEPLOY TERBARU ANDA
const API_URL = "https://script.google.com/macros/s/AKfycbx8UGxjyLVgowWqoqKLkNz86G1c9Iyo_jN-Xw7FTO0zeYhegOwD6XKcHbdn_HpbipjPfQ/exec";

async function fetchData(params) {
    // Kita kirim data langsung (tanpa bungkus body aneh-aneh)
    // Code.gs di atas sudah saya buat pintar untuk menangani ini.
    
    // Jika params memiliki properti 'body', ambil isinya (untuk kompatibilitas)
    // Jika tidak, kirim params apa adanya.
    const payload = params.body ? params.body : params;

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            // Kirim sebagai string JSON biasa
            body: JSON.stringify(payload)
        });
        
        const result = await response.json();
        
        if (result.status === 'error') {
            throw new Error(result.message || "Server Error");
        }
        
        return result;

    } catch (error) {
        console.error("Fetch Error:", error);
        throw error;
    }
}

// ... (Fungsi checkAuth, logout, formatRupiah tetap sama) ...
function checkAuth(roleRequired) {
    // 1. Cek apakah user sudah login?
    const role = localStorage.getItem('role');
    if (!role) {
        window.location.href = 'index.html'; // Kalau belum login, tendang ke index
        return;
    }

    // 2. PROTEKSI ROLE (INI YANG SEBELUMNYA HILANG)
    // Jika halaman ini mewajibkan 'pemilik', kita cek role user
    if (roleRequired === 'pemilik') {
        // Kita ubah ke huruf kecil semua biar aman (admin/Admin/ADMIN dianggap sama)
        const userRole = role.toLowerCase().trim();
        
        // Jika usernya BUKAN pemilik dan BUKAN admin...
        if (userRole !== 'pemilik' && userRole !== 'admin') {
            alert("AKSES DITOLAK: Halaman ini khusus Admin/Pemilik.");
            window.location.href = 'update_stok.html'; // Paksa balik ke halaman pekerja
            return;
        }
    }
    
    // 3. Tampilkan Nama User di Pojok Kanan
    const userSpan = document.getElementById('userNameDisplay');
    if(userSpan) userSpan.innerText = localStorage.getItem('nama');
}

function logout() {
    localStorage.clear();
    window.location.href = 'index.html';
}

function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(angka);
}