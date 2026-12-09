// tolopogy version  project
// this will version will changes some add sidebar
// and it tology designconst

// 1. Using reverse()-----------------------
// let arr = [1, 2, 3, 4, 5];

// arr.reverse();

// console.log(arr);
//output-------- [5, 4, 3, 2, 1]

//2. Without using reverse() (using a loop)--------------
let arr = [1, 2, 3, 4, 5];
let reversed = [];

for (let i = arr.length - 1; i >= 0; i--) {
  reversed.push(arr[i]);
}

console.log(reversed);
// [5, 4, 3, 2, 1]
