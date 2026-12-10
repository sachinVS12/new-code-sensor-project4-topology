// tolopogy version  project
// this will version will changes some add sidebar
// and it tology designconst

// 1. Using reverse()-----------------------
// let arr = [1, 2, 3, 4, 5];

// arr.reverse();

// console.log(arr);
//output-------- [5, 4, 3, 2, 1]

//2. Without using reverse() (using a loop)--------------
// let arr = [1, 2, 3, 4, 5];
// let reversed = [];

// for (let i = arr.length - 1; i >= 0; i--) {
//   reversed.push(arr[i]);
// }

// console.log(reversed);
// [5, 4, 3, 2, 1]

// 3.  Find the largest number in an array----------------
let arr = [10, 20, 5, 40, 30];

let largest = arr[0];

for (let i = 1; i < arr.length; i++) {
  if (arr[i] > largest) {
    largest = arr[i];
  }
}

console.log(largest); // 40
