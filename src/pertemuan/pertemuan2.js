import express from 'express';
const app = express();
app.use(express.json());

function sumNumber (angka1, angka2) {
  return angka1 / angka2
}

function getName(name1, name2, name3, name4) {
  return [name1, name2, name3, name4]
}
// task: mengubah string panjang dengan coma sebagai separator 
// menjadi barisan data bertipe array
// data coma separator : 
const csvData = "Alif, Mahendra, Fulan, Fulanti, Joko, Fufufafa"    // <-- string

function getEachName (doc) {             // <-- membuat function dengan 1 parameter
  const returnData = []                  // <-- membuar array kosong
  doc.split(",").forEach((name) => {     // <-- memecah string menjadi array
    returnData.push(name)                // <-- memasukan tiap tiap data ke array
  })
  return returnData                      // <-- mengembalikan array
}

// task: membuat function untuk menentukan apakah sebuah angka genap atau ganjil
// contoh: angka 2 adalah genap, 3 adalah ganjil

function isEven (angka) {                                        // <-- function declaration
  if(angka % 2 === 0) {                                          // <-- kondisi
    return "angka diatas adalah genap"                           // <-- jika true
  } else {
    return "angka diatas adalah ganjil"                          // <-- jika false
  }
}

// task: membuat function untuk menkonversi nilai UTS
// contoh: 100 = A, 90 = A, 80 = B, 70 = C, 60 = D, 50 = E

function convertNilai (nilai) {
  if(nilai >= 90) {
    return "A"
  } else if(nilai >= 80) {
    return "B"
  } else if(nilai >= 70) {
    return "C"
  } else if(nilai >= 60) {
    return "D"
  } else if(nilai >= 50) {
    return "E"
  } else if(nilai >= 0) {
    return "F"
  } else if(nilai > 100 || nilai < 0) {
    return "Nilai tidak valid"
  }
}


// 1. task: membuat function untuk menentukan apakah berat badan dan tinggi bada ideal
// rumusnya:  ideal       = tinggi badan / 2 == berat badan
//            stunting    = tinggi badan / 2 < berat badan
//            obesitas    = tinggi badan / 2 > berat badan
//            tidak valid = tinggi badan <= 0 || berat badan <= 0

function getPresentasePengeluaranRumahTangga (jajan, makan, belanja) {
  const total = jajan + makan + belanja
  const jajanPersentase   = ((jajan / total) * 100).toFixed(1)
  const makanPersentase   = ((makan / total) * 100).toFixed(1)
  const belanjaPersentase = ((belanja / total) * 100).toFixed(1)
  return  `jajan: ${jajanPersentase}, makan: ${makanPersentase}, belanja: ${belanjaPersentase}`
}

app.listen(3000, () => {
  console.log(getPresentasePengeluaranRumahTangga(1000, 4000, 7000)) 
});