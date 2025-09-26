// function getminNumber(a, b){
//  if(a<b){
//   return alert(a)
//  }
//  else if(a>b){
//   return alert(b)
// }
// else{
//   return alert("They are equal")
// }

// }
// getminNumber(7,7)
// function min(a, b) {
//   if (a < b) {
//     return a;
//   } else {
//     return b;
//   }
// }
// min(3,4)
function pow(x, n) {
  let result = x;

  for (let i = 1; i < n; i++) {
    result *= x;
  }

  return result;
}

let x = prompt("x?", '');
let n = prompt("n?", '');

if (n >= 1 && n % 1 == 0) {
  alert( pow(x, n) );
} else {
  alert(`Степень ${n} не поддерживается, используйте натуральное число`);
  
}
pow()


