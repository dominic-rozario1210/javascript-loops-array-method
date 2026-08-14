// 1) Looping through an array
const numbers = [10, 20, 30, 40];

for (let i = 0; i < numbers.length; i++ ) {
    console.log(numbers[i]); 
}
numbers.forEach(num => {
    console.log(num);
    
});
for (let number of numbers) {
    console.log(number);
    
}
for (let i in numbers) {
    console.log(numbers[i]);
    
}

// 2)Loop through an object

const student = {
  name: "Bala",
  age: 21,
  grade: "A"
};

for (let i in student) {
    console.log(i,student[i]);
    
// }

// 3) using map

const marks = [50, 60, 70, 80];

const finalMarks=marks.map(num => num -10);

console.log(finalMarks);

// 4) Using Filter

const values = [5, 12, 8, 25, 3, 15];

let number=10;

const newValue=values.filter(num => num>=10)

console.log(newValue);

// 5) Using Reduce

const nums = [5, 10, 15, 20];

let number=nums.reduce((sum,num)=> (sum +num),0);

console.log(number);




