// FUNCTION 1: Fungsi matematika (menerima input, menghitung, lalu mengembalikan nilai)
function hitungFahrenheit(celsius) {
  let fahrenheit = (celsius * 9) / 5 + 32;
  return fahrenheit; // Mengembalikan hasil hitungan
}

// FUNCTION 2: Fungsi utama untuk menangani interaksi tombol di HTML
function jalankanKonversi() {
  // Mengambil data dari input HTML
  const inputNilai = document.getElementById("inputCelsius").value;
  const tumpuanHasil = document.getElementById("hasil");

  // Validasi jika inputan kosong
  if (inputNilai === "") {
    tumpuanHasil.innerHTML = "Isi angka Celsius dulu ya!";
    return;
  }

  // Mengubah teks input menjadi angka pecahan/desimal
  const angkaCelsius = parseFloat(inputNilai);

  // MEMANGGIL FUNCTION 1 dan menyimpan hasilnya ke dalam variabel
  const hasilFahrenheit = hitungFahrenheit(angkaCelsius);

  // Menampilkan hasil akhir ke layar HTML
  tumpuanHasil.innerHTML = `${angkaCelsius}°C = ${hasilFahrenheit}°F`;
}
