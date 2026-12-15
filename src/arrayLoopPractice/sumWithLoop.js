function sumWithLoop(arr) {
  let total = 0;

  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }

  return total;
}

console.log(sumWithLoop([1, 2, 3, 4, 5]));

function sumWithLoop(arr) {
  let total = 0;

  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }

  return total;
}

console.log(sumWithLoop([1, 2, 3, 4, 5]));

const sumWithLoop = (arr) => {
  let total = 0;

  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }

  return total;
};

function mapRodent(arr, callback) {
  let newArr = [];

  for (let i = 0; i < arr.length; i++) {
    newArr.push(callback(arr[i]));
  }

  return newArr;
}

console.log(
  mapRodent(["mouse", "rat", "squirrel"], (rodent) => rodent.toUpperCase()),
);
