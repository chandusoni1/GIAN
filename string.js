// string-any charater or number which written under singel or double qoute .
// eg-"120","string",'hello'<------this all are string

let newstring = 'singelqoute';//string in singel quote
// console.log(newstring);
// console.log(typeof newstring);

let anotherstring = "doublequote";// string in double qoute
// console.log(anotherstring);
// console.log(typeof anotherstring);

const newobject = { //object
  name: "vs code",
  purpose: "code editor",
};
 

// console.log(newobject);
// console.log(typeof newobject);

const gamename =   new String ('hello');  // it use to check the prototypes or inbuilt function present in string of js.(touppercase,tolowercase, split , slice...etc)
// console.log(gamename);// new key used to choose objects of js. , constructor should be written under that bracket eith singelqoute.

// now in  this above program string is being or treat as  object.




//-------------------------------methods of string--------------------------------------------------

// console.log(newstring.toUpperCase());//SINGLEQOUTE
// console.log(newstring.toLowerCase());//singleqoute
// console.log(newstring.charAt(2));//n
// console.log(newstring.charCodeAt(2));// returns unique number of character( inshort ascii or unicode  code) , coz computer not understand hindi/english ,ABCD/abcd , so each charcter has its unique integer value
// console.log(newstring.codePointAt(0));//similar as charCodeAt.
// console.log(newstring.concat(["vs code"])); // singleqoutevs code// it add or append the extra string at end of the string.
// console.log(newstring.endsWith( 't',10)); //true // it search string at given position (searchString , endPosition) .
console.log(newstring.includes('e'));//true



