
//closure function

function outer(x){
    function inner(y){
        return x + y;
    }
    return inner;
}
const outerReturn = outer(10)
console.log(outerReturn(5))

function outerFunct(){
    let name = "Rabiu";
    function innerFunct(){
        console.log(name)
    }
    return innerFunct()

}
let result = outerFunct();
result()

function bankAccount(){
    let balance = 5000;
    return function deposite(amount){
        balance += amount;
        console.log("Balance: ", balance)
    }
}
let myAccount = bankAccount()

myAccount(2000)
myAccount(3000)
myAccount(4000)

function passwordCheck(){
    let password = "1234"
    return function (enterPassword){
        if (enterPassword === password){
            console.log("Access Granted")
    }
    else {
        console.log("Incorrect Password")
    }
}
}
let login = passwordCheck()
login("1234")
login("3422")

//callback function

function greet(name, callback){
    console.log("Hello " + name)
    callback()
}
function sayWelcome(){
    console.log("Welcome to javaScript!");
}
greet("Rabiu", sayWelcome)

function cal(a, b, callback){
    let result = a + b
    callback(result)
}
function printResult(value){
    console.log("The answer is: ", value)
}
cal(30, 20, printResult)

//IIFE function
(function(name){
    console.log(name + " is the President")
})("Rabiu")

(function(){

  let score = 75;

  if(score >= 70){

    console.log("CONGRATULATION! you passed");
  } else{
    console.log("Sorry you failed");
  }
})();