
const car = {
  brand: "Audi",
  model: "Q8",
  year: 2020,
  colors: ["red", "white", "grey"]
};

console.log(car.brand, car.model, car.colors[2]);
car.getCarInfo = function () {
  return `mark: ${this.brand}, model: ${this.model}, year: ${this.year}`;
};
console.log(car.getCarInfo());

const student = {
  name: "Petro",
  age: 20,
  grade: "A"
};

let propertyName = "grade";
console.log(student[propertyName]); 

const product = {
  name: "laptop",
  price: 1200,
  category: "Electronics",
  stock: 30
};

function getProperties(obj) {
  return Object.keys(obj);
}

console.log(getProperties(product));
