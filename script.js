// console.log("testing")

function centsToEuros(cents) {

  if (cents === undefined) {
    return null
  }

  if (typeof cents !== "number") {
    return "error, the value should be a number"
  }

  let euros = cents / 100
  return euros

}

console.log("1. it should convert the cents to euros")
console.log(centsToEuros(100) === 1)
console.log(centsToEuros(70) === 0.7)
console.log(centsToEuros(-300) === -3)
console.log(centsToEuros(0) === 0)

console.log("2. if the value received is not a number, it shoudl return an error")
console.log(centsToEuros("hello") === "error, the value should be a number")
console.log(centsToEuros([200]) === "error, the value should be a number")

console.log("3. if you don't receive any value, it should return null")
console.log(centsToEuros() === null)