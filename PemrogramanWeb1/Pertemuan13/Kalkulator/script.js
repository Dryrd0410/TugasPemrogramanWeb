const display = document.getElementById("display");

// Memasukkan angka atau operator ke layar
function appendValue(value) {
  display.value += value;
}

// Menghapus semua input di layar (Tombol C)
function clearDisplay() {
  display.value = "";
}

// Menghapus satu karakter terakhir (Tombol Backspace)
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Melakukan perhitungan otomatis matematika
function calculate() {
  try {
    if (display.value !== "") {
      // eval() otomatis menghitung string teks menjadi operasi matematika
      display.value = eval(display.value);
    }
  } catch (error) {
    // Jika rumus salah/error (contoh: 5++2)
    display.value = "Error";
  }
}
