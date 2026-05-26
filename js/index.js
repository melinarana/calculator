//CONSOLES:
// console.log("Melina Rana ");
// console.warn("warning");
// console.error("error");

//variable type 
// const x=10; //yesma value constant hunxa 
// console.log(x)

// let a=10;    //block ko vitra kam garxa ra value change garna milxa 
// console.log(a)

// a=40
// console.log(a)

// let b=10
// let c="10"
// console.log(typeof(b))
// console.log(typeof(c))
// console.log(b+c)

//DATATYPES:
//string
//number 
// Boolean
// Object
// Symbol
// bigint
// undefined
// null

//OPERATORS:
//1.Arithmatic operator

// let a=20
// let b=20
// console.log(a+b)
// console.log(a-b)
// console.log(a*b)
// console.log(a/b)
// console.log(a++)
// console.log(a--)
// console.log(a%b)
// console.log(++a)
// console.log(--a)
// console.log(a**b)


//2.Assignment operator 
// let f=10;
// console.log(f)
// console.log(f+=b) //f=f+b

//3.Relation operator 
// let g="10"
// console.log(f==g)
// console.log(f===g)
// console.log(f<=g)
// console.log(f>=g)

//4.conditional operator
// console.log(a>f?"a is greater":"f is greater")


//May 19
//CONTROL STATEMENT
//decision making 
let ab = 10
// if (ab = 11){
//     alert("its true")
// }
// else{
//     alert("its incorrect")
// }

// if (ab<5){
//     console.log("true")
// }
// else if (ab>5){
//     console.log("else if true")
// }
// else{
//     console.log("all false")
// }


// let xz=prompt("enter second value")
// console.log(xz)
// if (Number(ab)>Number (xz)){
//     console.log(true)
// }
// else if(Number(ab)<Number (xz)){
//     console.log("else if true")
// }
// else{
//      console.log("all false")
//  }

//enter three values and see which one is greater 
// let ax=10,ay=20,az=30
// if (ax>ay && ax>az){
//     console.log("ax is greater")
// }
// else if (ay>az && ay>ax){
//     console.log("ay is greater")
// }
// else {
//     console.log("az is greater ")
// }


// LOOP
//1.For loop 
// for(let i=0;i<5;i++){
//     console.log(i)
// }

//2.Nested for 
// for(let x=0;x<5;x++){
//     for(let j=0;j<5;j++){
//         console.log(x,j)
//     }
// }


//TRIANGLE PATTERN
// let row = 5

// for (let i = 1; i <= row; i++) {
//     let star = ""

//     for (let j = 1; j <= i; j++) {
//         star += "* "
//     }

//     console.log(star)
// }


// let rows = 5
// let cols = 5

// for (let i = 1; i <= rows; i++) {
//     let pattern = ""

//     for (let j = 1; j <= cols; j++) {
//         pattern += "*"
//     }

//     console.log(pattern)
// }



//hollow rectangle 
// let rows = 5
// let cols = 5

// let pattern = "";

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= 5; j++) {

//         if (i == 1 || i == 5 || j == 1 || j == 5) {
//             pattern += "*"
//         } else {
//             pattern += " "
//         }
//     }

//     pattern += "\n"
// }

// console.log(pattern)



// HOLLOW TRIANGLE PATTERN
// let row = 5;

// for (let i = 1; i <= row; i++) {
//     let star = "";

//     for (let j = 1; j <= i; j++) {

//         if (i == 1 || i == row || j == 1 || j == i) {
//             star += "* ";
//         } else {
//             star += "  ";
//         }
//     }
//     console.log(star);
// }


//REVERSE TRIANGLE PATTERN
// let row = 5;

// for (let i = row; i >= 1; i--) {
//     let star = "";

//     for (let j = 1; j <= i; j++) {
//         star += "* ";
//     }

//     console.log(star);
// }


//REVERSE HOLLOW TRIANGLE
//   let row = 5;

// for (let i = row; i >= 1; i--) {
//     let star = "";

//     for (let j = 1; j <= i; j++) {

//         if (i == row || i == 1 || j == 1 || j == i) {
//             star += "* ";
//         } else {
//             star += "  ";
//         }
//     }

//     console.log(star);
// }


//BACKWARD TRIANGLE
// let row = 5;
// for (let i = 1; i <= row; i++) {
//     let star = "";
//     for (let j = 1; j <= row - i; j++) {
//         star += "  ";
//     }
//     for (let k = 1; k <= i; k++) {
//         star += "* ";
//     }

//     console.log(star);
// }


//BOTH TRIAGLES 
// let row = 5;

// for (let i = 1; i <= row; i++) {
//     let line = "";

//     for (let j = 1; j <= row; j++) {

//         // Left triangle condition
//         if (j <= i) {
//             line += "* ";
//         }
//         // Right triangle condition
//         else {
//             line += "* ";
//         }
//     }


// Combined Triangle
// let row = 5;

// // Upper part
// for (let i = 1; i <= row; i++) {
//     let star = "";

//     for (let j = 1; j <= i; j++) {
//         star += "* ";
//     }

//     console.log(star);
// }

// // Lower part
// for (let i = row - 1; i >= 1; i--) {
//     let star = "";

//     for (let j = 1; j <= i; j++) {
//         star += "* ";
//     }

//     console.log(star);
// }
   



//HOLLOW COMBINED TRIANGLE
// let row = 5;
// // Upper part
// for (let i = 1; i <= row; i++) {
//     let star = "";

//     for (let j = 1; j <= i; j++) {

//         if (j == 1 || j == i) {
//             star += "* ";
//         } else {
//             star += "  ";
//         }
//     }

//     console.log(star);
// }

// // Lower part
// for (let i = row - 1; i >= 1; i--) {
//     let star = "";

//     for (let j = 1; j <= i; j++) {

//         if (j == 1 || j == i) {
//             star += "* ";
//         } else {
//             star += "  ";
//         }
//     }

//     console.log(star);
// } 



//REVERSE COMBINED TRIANGLE
// let row = 5;

// // Upper part
// for (let i = 1; i <= row; i++) {
//     let space = "";
//     let star = "";

//     for (let j = 1; j <= row - i; j++) {
//         space += " ";
//     }

//     for (let k = 1; k <= i; k++) {
//         star += "*";
//     }

//     console.log(space + star);
// }

// // Lower part
// for (let i = row - 1; i >= 1; i--) {
//     let space = "";
//     let star = "";

//     for (let j = 1; j <= row - i; j++) {
//         space += " ";
//     }

//     for (let k = 1; k <= i; k++) {
//         star += "*";
//     }

//     console.log(space + star);
// }



// //right angle triangle star pattern
// let n = 5; // Number of rows
// let output = "";

// for (let i = 1; i <= n; i++) {
//   // Print spaces for alignment
//   for (let j = 1; j <= n - i; j++) {
//     output += "  "; // Two spaces
//   }
//   // Print stars to fill the row
//   for (let k = 1; k <= i; k++) {
//     output += "* ";
//   }
//   output += "\n";
// }
// for (let i = 1; i <= n; i++) {
//   // Print spaces for alignment
//   for (let j = 1; j <=i; j++) {
//     output += "  "; // Two spaces
//   }
//   // Print stars to fill the row
//   for (let k = 1; k <= 5-i; k++) {
//     output += "* ";
//   }
//   output += "\n";
// }
// console.log(output);



// //pyramid star pattern
// let n1 = 5; // Number of rows
// let pyramid = "";
// for (let i = 1; i <= n1; i++) {
//   // Print spaces for alignment
//   for (let j = 1; j <= n1 - i; j++) {
//     pyramid += "  "; // Two spaces
//   }
//   // Print stars to fill the row
//   for (let k = 1; k <= 2 * i - 1; k++) {
//     pyramid += "* ";
//   }
//   pyramid += "\n";
// }
// console.log(pyramid);


// //REVERSE PYRAMID STAR PATTERN
// let n2 = 5;
// let reversePyramid = "";

// for (let i = n2; i >= 1; i--) { 
//     // Print spaces for alignment
//     for (let j = 1; j <= n2 - i; j++) {
//         reversePyramid += "  "; // Two spaces
//     }
//     // Print stars to fill the row
//     for (let k = 1; k <= 2 * i - 1; k++) {
//         reversePyramid += "* ";
//     }
//     reversePyramid += "\n";
// }
// console.log(reversePyramid);


// //HOLOW PYRAMID STAR PATTERN
// let n3 = 5;
// let hollowPyramid = "";     
// for (let i = 1; i <= n3; i++) {
//     // Print spaces for alignment
//     for (let j = 1; j <= n3 - i; j++) {
//         hollowPyramid += "  "; // Two spaces
//     }   
//     // Print stars to fill the row
//     for (let k = 1; k <= 2 * i - 1; k++) {
//         if (k === 1 || k === 2 * i - 1 || i === n3) {
//             hollowPyramid += "* ";
//         } else {
//             hollowPyramid += "  "; // Two spaces for hollow part
//         }
//     }
//     hollowPyramid += "\n";
// }
// console.log(hollowPyramid);


// //HOLLOW DIAMOND STAR PATTERN
// let n4 = 5;
// let hollowDiamond = "";
// // Upper part of the diamond
// for (let i = 1; i <= n4; i++) {
//     // Print spaces for alignment
//     for (let j = 1; j <= n4 - i; j++) {
//         hollowDiamond += "  "; // Two spaces
//     }   
//     // Print stars to fill the row
//     for (let k = 1; k <= 2 * i - 1; k++) {
//         if (k === 1 || k === 2 * i - 1) {
//             hollowDiamond += "* ";
//         } else {
//             hollowDiamond += "  "; // Two spaces for hollow part
//         }   
//     }
//     hollowDiamond += "\n";
// }   
// // Lower part of the diamond
// for (let i = n4 - 1; i >= 1; i--) { 
//     // Print spaces for alignment
//     for (let j = 1; j <= n4 - i; j++) {
//         hollowDiamond += "  "; // Two spaces
//     }       
//     // Print stars to fill the row
//     for (let k = 1; k <= 2 * i - 1; k++) {
//         if (k === 1 || k === 2 * i - 1) {
//             hollowDiamond += "* ";
//         } else {
//             hollowDiamond += "  "; // Two spaces for hollow part
//         }   
//     }
//     hollowDiamond += "\n";
// }       
// console.log(hollowDiamond);



//May 25
//while 
//initilization 
//while(condition){
//body
//increment/decrement
//}

// let a = 1;
// while (a< 20){
//     console.log(a)
//     a++;
// }



// //while ma star pattern 
// let x=0
// let star=""
// while (x<5){
//     let j=0;
//     while (j<x){
//         star+="*"
//         j++;
//     }
//     star+="\n"
//     x++;
// }
// console.log(star)


// let z = 0
// do{
//     console.log(z)
//     z++;    
// }
// while(z>5)




//FUNCTIONS 
//DEFAULT FUNCTION
//declaration/initialization and call
// function add();
// let a=2
// let b=8
//   function add(){
// console.log(a+b)
// return a+b
// }
//  let x1=add()
//  console.log(x1,"is retuened")



//  //paramaterized function
//  function subtract(a,b){
//     return a-b
//  }
//  let c=subtract(10,5)
//     console.log(c)
  




// let title=document.getElementById("title")
//  function SayHello(){
//     title.value="Hi how are you";
//     title.style.color="red"
//  }




//CALCULATOR 
let display = document.getElementById("display");

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteOne() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}
