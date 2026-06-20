// scroll ke form pesanan
function scrollKePesan() {
    document.getElementById('kontak').scrollIntoView({ behavior: 'smooth' });
}

// kirim pesanan
function kirimPesanan(event) {
    event.preventDefault(); // mencegah halaman kereset dan kembali
    
    // ambil nilai dari form
    var nama = document.getElementById('nama').value;
    var email = document.getElementById('email').value;
    var telepon = document.getElementById('telepon').value;
    var produk = document.getElementById('produk').value;
    var jumlah = document.getElementById('jumlah').value;
    var catatan = document.getElementById('catatan').value;

    // mengecek apakah semua sudah terisi
    if (nama === "" || email === "" || telepon === "") {
        alert("Mohon isi semua data yang wajib diisi!");
        return;
    }

    // menampilkan popup sukses
    document.getElementById('popupNama').innerText = nama;
    document.getElementById('popup').style.display = 'flex';

    // kosongkan form setelah dikirim
    document.getElementById('formPesan').reset();
}

// menutup popup
function tutupPopup() {
    document.getElementById('popup').style.display = 'none';
}

// menutup popup saat kita klik di luar
window.onclick = function(event) {
    var popup = document.getElementById('popup');
    if (event.target == popup) {
        popup.style.display = 'none';
    }
}