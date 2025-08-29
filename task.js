"use strict"
function solveEquation(a, b, c) {
  let arr = [];
  let d = b**2 - 4*a*c;
  if (d == 0) {
    let x1 = (-b + Math.sqrt(d))/2/a
    arr.push(x1)
  } else if (d > 0) {
    let x1 = (-b + Math.sqrt(d))/2/a
    let x2 = (-b - Math.sqrt(d))/2/a
    arr.push(x1)
    arr.push(x2)
  }
  return arr;
}

function calculateTotalMortgage(percent, contribution, amount, countMonths) {
  let P = percent/1200
  let S = amount - contribution
  let payment = S * (P + (P / (((1 + P)**countMonths) - 1)))
  payment *= countMonths
  payment = payment.toFixed(2)
  payment = Number(payment)
  return payment
}