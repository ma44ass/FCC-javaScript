//A number M is a common multiple of the range if M % n === 0 for every n in that range.
function smallestCommons(arr) {
  const min = Math.min(arr[0],arr[1]);
  const max = Math.max(arr[0],arr[1]);

  const range = [];
  for (let i = min; i <= max; i++) {
    range.push(i);
  }

  //the product of all numbers in range is always a common multiple
  const maxPossible = range.reduce((product, num) => product * num, 1);
  for (let multiple = max; multiple <= maxPossible; multiple += max) {
    if (range.every((num) => multiple % num === 0)) {
      return multiple;
    }
  }
}


/*Tests*/
console.log(smallestCommons([1, 5]))
console.log(smallestCommons([5, 1]))
console.log(smallestCommons([2, 10]))
console.log(smallestCommons([1, 13]))
console.log(smallestCommons([23, 18]))
