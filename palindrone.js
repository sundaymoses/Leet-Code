function palindrone(numberToBeChecked){
//given an integer x, return true if a number is a palindrone, false if not
//example, 121 is palindrone
let p=numberToBeChecked;
// convert the number to string
let newString=numberToBeChecked.toString();
console.log(newString)
// console.log(typeof newString)
//now reserve the string
let stringTwo= newString.split("").reverse().join("");
console.log(stringTwo)
// console.log(StringTwo)
// console.log(stringTwo===newString)
return stringTwo===newString
}
palindrone(11);