describe("function centsToEuros", () => {

  it("1. it should convert the cents to euros", () => {
    expect( centsToEuros(100) ).toBe(1)
    expect( centsToEuros(70) ).toBe(0.7)
    expect( centsToEuros(-500) ).toBe(-5)
    expect( centsToEuros(0) ).toBe(0)
  })

  it("2. if the value received is not a number, it shoudl return an error", () => {
    expect( centsToEuros("good bye") ).toBe("error, the value should be a number")
    expect( centsToEuros({name: "bob"}) ).toBe("error, the value should be a number")
  })

  it("3. if you don't receive any value, it should return null", () => {
    expect( centsToEuros() ).toBe(null)
  })

})