// Falsy value -> false, 0, "", null, undefined, NaN
// Truthy value  -> falsy value gula baad diye baki sob truthy value

let arr = [1, 2, 3, 4, 5, 6, 7, 300];

let isThreeHundredExist = arr.find((elem) => elem === 300);
console.log(isThreeHundredExist);

if (isThreeHundredExist) {
  console.log("Yes, Three Hundred Exist");
} else {
  console.log("Sorry, Three Hundred Not Found");
}

if (NaN) {
  console.log("If block Triggered");
} else {
  console.log("Else block Triggered");
}

if ("hello") {
  console.log("If block triggered");
} else {
  console.log("Else block triggered");
}
