// TODO: Create a function called sum. The function will take in a parameter andcalculate all the numbers from 0 -> the parameter. You must check if the parameterisan integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowedtouse methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Makesureto test your code effectively.
function sum(number) {
  if (typeof number !== "number" || number % 1 !== 0) {
    return "The value passed is not a number :(";
  }
  let total = 0;
  for (let i = 0; i <= number; i++) {
    total += i;
  }
  return ("The value passed is a number :)");
}
console.log(sum("#"))
// TODO: Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4) ->4*3*2*1 //output 24
function factorial(number) {
  return (number * number)
}
console.log(factorial(9))
// TODO: Create a function called funkyMath . If this function is calledwith2arguments the function will subtract the first from the second. If the functionis calledwith 3 arguments it will add all 3 numbers together. If the function is calledwith4arguments it will add together argument 1 and 2 , 3 and 4 separately. Thendividethem accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8 //output 1,25
function funkyMath(numbers) {
  if (numbers.length === 2) {
    return numbers[1] - numbers[0];
  }
  if (numbers.length === 3) {
    return numbers[0] + numbers[1] + numbers[2];
  }
  if (numbers.length === 4) {
    return (numbers[0] + numbers[1]) / (numbers[2] + numbers[3]);
  }
}//console.log(numbers.length === 2, numbers.length === 3, numbers.length === 4 )
// TODO: Create a loop that will remove all the odd numbers fromthe array andaddthem to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const odd = []
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 !==0) {
    odd.push(numbers[i]);}}
odd.sort((a, b) => a -b);

console.log(odd)
// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car
const me = {
  firstname: "Sofie",
  lastnight: "david",
  age: 19,
  favouritecolour:"green",
  dreamcar: "lightning Macqueen"
}
// TODO: Create and add a new property and value of ‘favourite food’ to the object.
me.favouritefood= "pasta";
// // TODO: . Now delete the age property from the object.
delete me.age