// Написать функцию, которая разворачивает вложенные массивы в один

const array = [1, [2, 3], [4], 5, [6, 7, 8]];

// const result = [1, 2, 3, 4, 5, 6, 7, 8];

function flattenArray(arr: (number | number[])[]) {
  const result = [];

  for (const value of arr) {
    if (Array.isArray(value)) {
      result.push(...value);
    } else {
      result.push(value);
    }
  }
  return result;
}

console.log(flattenArray(array));
