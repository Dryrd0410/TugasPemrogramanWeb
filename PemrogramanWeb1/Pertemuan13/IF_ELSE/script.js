function cekHasil() {
  // Mengambil nilai dari input HTML
  const nilaiInput = document.getElementById("inputNilai").value;
  const hasilDiv = document.getElementById("hasil");

  // Mengubah input teks menjadi angka
  const nilai = parseFloat(nilaiInput);

  // Validasi jika input kosong atau bukan angka yang benar
  if (isNaN(nilai) || nilai < 0 || nilai > 100) {
    hasilDiv.innerHTML = "Masukkan nilai yang valid (0-100)!";
    hasilDiv.className = "result remedi";
    return;
  }

  // --- LOGIKA IF-ELSE ---
  if (nilai >= 75) {
    // Jika nilai 75 ke atas
    hasilDiv.innerHTML = "Selamat, Kamu LULUS! 🎉";
    hasilDiv.className = "result lulus"; // Mengubah warna box jadi hijau
  } else {
    // Jika nilai di bawah 75
    hasilDiv.innerHTML = "Maaf, Kamu Harus REMEDI. 📚";
    hasilDiv.className = "result remedi"; // Mengubah warna box jadi merah
  }
}
