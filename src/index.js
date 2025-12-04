import express from 'express';
const app = express();
app.use(express.json());

const fruits = ['Apel', 'Naga', 'Nanas', 'Nanas', 'Salak', 'Mangga']
const cars = [
  {
    merk: "McLaren",
    type: "MCL39",
    tahun: 2023,
    principal: "Lionel Messi",
    createdAt: "2023-01-01",
    updatedAt: "2023-01-01"
  }, {
    merk: "Red Bull",
    type: "RB21",
    tahun: 2010,
    principal: "Cris Horner",
    createdAt: "2023-01-01",
    updatedAt: "2023-01-01"
  }, {
    merk: "Mercedes",
    type: "AMG21",
    tahun: 2010,
    principal: "Toto Wolf",
    createdAt: "2023-01-01",
    updatedAt: "2023-01-01"
  }, {
    merk: "Ferrari",
    type: "F40",
    tahun: 2010,
    principal: "Michael Schumacher",
    createdAt: "2023-01-01",
    updatedAt: "2023-01-01"
  }
]

app.listen(3000, () => {
  // fruits.filter()
  const search = "Apel"
  // console.log(fruits.filter(fruit => fruit == search))
  // console.log(fruits.filter(fruit => fruit.startsWith(search)))
  console.log(search.toLowerCase())
  console.log(fruits.filter(fruit => 
    fruit.toLowerCase().includes(search)))
});