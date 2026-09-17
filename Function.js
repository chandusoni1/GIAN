// normal function to user input name

function printname(name) {
  console.log("hello", name);
}
printname(prompt("enter your name"));

// function syntax
function name(params) {}
//name(".....") // function call-> without calling function ,function not take memory and also it is not executed

// addtion of two numbers
function add(a, b) {
  let c = 0;
  c = a + b;
  console.log(c);
}
add(
  (a = parseInt(prompt("enter any digit"))),
  (b = parseInt(prompt("enter any digit"))),
);
