// ========== PROGRAM 1: Manajemen Lahan Perkebunan ==========

// Data lahan dalam bentuk matriks 2D
let lahan = [
  ["subur", "subur", "kering", "subur"],
  ["kering", "subur", "kering", "tandus"],
  ["subur", "subur", "kering", "subur"],
  ["kering", "tandus", "kering", "kering"]
];

// Data cuaca dalam bentuk object literal
let cuaca = {
  suhu: 27,          // dalam derajat Celcius
  kelembapan: 60,    // dalam persen
  kecepatanAngin: 10 // dalam km/h
};

// Langkah 1: Cek setiap baris lahan
for (let i = 0; i < lahan.length; i++) {
  let totalPetak = lahan[i].length;
  let jumlahSubur = 0;

  // Hitung jumlah petak subur di baris ini
  for (let j = 0; j < totalPetak; j++) {
    if (lahan[i][j] === "subur") {
      jumlahSubur++;
    }
  }

  // Jika kurang dari 50% subur, ubah semua jadi "kering"
  if (jumlahSubur / totalPetak < 0.5) {
    for (let j = 0; j < totalPetak; j++) {
      lahan[i][j] = "kering";
    }
  }
}

// Langkah 2: Hitung total petak subur setelah pembaruan
let totalSubur = 0;
for (let i = 0; i < lahan.length; i++) {
  for (let j = 0; j < lahan[i].length; j++) {
    if (lahan[i][j] === "subur") {
      totalSubur++;
    }
  }
}

// Langkah 3: Cek kondisi cuaca
let cocokTanam = false;

if (
  cuaca.suhu >= 20 && cuaca.suhu <= 30 &&
  cuaca.kelembapan > 50 &&
  cuaca.kecepatanAngin < 15
) {
  cocokTanam = true;
}

// Langkah 4: Output hasil
console.log("Total petak subur:", totalSubur);
console.log("Total petak yang ditanami:", cocokTanam ? totalSubur : 0);

if (!cocokTanam) {
  console.log("Cuaca tidak cocok untuk bercocok tanam.");
} else {
  console.log("Cuaca cocok untuk bercocok tanam.");
}
