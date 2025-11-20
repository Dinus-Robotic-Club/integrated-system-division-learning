import express from 'express';
const app = express();
app.use(express.json());

// tipe data
const dataDiri = {
  name: "Alif Mahendra",
  age: 18,
  weight: 55.5,
  hobby: ["Coding", "Sleeping"],
  isOld: true,
}                                     // <-- OBJECT

const nama = "Alif Mahendra"          // <-- STRING
const age = 20                        // <-- INTEGER
const weight = 55.5                   // <-- FLOAT
const hobby = ["Yapping", "Gaming", "Coding", "Sleeping"]  // <-- ARRAY
const isOld = true                    // <-- BOOLEAN / BOOL
const nilai = "20"

app.listen(3000, () => {
  // condition / kondisi
  // more than or less then // lebih besar atau lebih kecil
  // if(age <= 18) {
  //   console.log("legal")
  // }else{
  //   console.log("ilegal")
  // }
  // equal or not equal // sama atau tidak sama
  // if(nilai === "20") {
  //   console.log("benar")
  // }else{
  //   console.log("salah")
  // }

  // pengulangan // looping
  // For Loop
  for(let i = 1; i <= 10; i ++) {
    console.log("Mbruh")
  }

  // While Loop
  let x = 1 // <-- mulainya 
  while( x < 10 ) {
    console.log(x)
    x++     // <-- increment
  }

  // Foreach Loop
  // hobby.forEach(() => {})
  hobby.forEach((item, index) => { 
    console.log(index + 1 + " :" + item) 
  })
});