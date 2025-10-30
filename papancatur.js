// ========== PROGRAM 2: Cek SKAK Raja oleh Benteng ==========

// Contoh papan catur 8x8
let papan = [
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", "R", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", "K", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."],
  [".", ".", ".", ".", ".", ".", ".", "."]
];

// Fungsi untuk mencari posisi Benteng dan Raja
let posisiRook = null;
let posisiKing = null;

for (let i = 0; i < papan.length; i++) {
  for (let j = 0; j < papan[i].length; j++) {
    if (papan[i][j] === "R") posisiRook = [i, j];
    if (papan[i][j] === "K") posisiKing = [i, j];
  }
}

// Fungsi untuk cek apakah jalur di antara Rook dan King kosong
function jalurKosong(papan, r1, c1, r2, c2) {
  // Sama baris
  if (r1 === r2) {
    let start = Math.min(c1, c2) + 1;
    let end = Math.max(c1, c2);
    for (let i = start; i < end; i++) {
      if (papan[r1][i] !== ".") return false;
    }
    return true;
  }

  // Sama kolom
  if (c1 === c2) {
    let start = Math.min(r1, r2) + 1;
    let end = Math.max(r1, r2);
    for (let i = start; i < end; i++) {
      if (papan[i][c1] !== ".") return false;
    }
    return true;
  }

  return false;
}

// Cek apakah Raja dalam kondisi SKAK
let skak = false;
if (
  (posisiRook[0] === posisiKing[0] || posisiRook[1] === posisiKing[1]) &&
  jalurKosong(papan, posisiRook[0], posisiRook[1], posisiKing[0], posisiKing[1])
) {
  skak = true;
}

// Output hasil
if (skak) {
  console.log("SKAK!");
} else {
  console.log("Aman");
}
