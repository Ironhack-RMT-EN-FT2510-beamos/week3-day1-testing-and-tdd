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


