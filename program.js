//program 1
var fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
fruits.push("Pineapple");
console.log(fruits);
//program 2
var numbers =["10","20","30","40","50"]
numbers.pop();
console.log(numbers);
//program 3
var colours = ["red","blue","green","yellow"]
colours.shift();
console.log(colours);
//PROGRAM 4
var cars = ["honda","civic","mehran"]
cars.unshift("tesla","audi");
console.log(cars);
//program 5 
var numbers =[1,2,3,4,5,6,7,8,9,10];
var firstfive = numbers.slice(0,5);
console.log(firstfive);
//program 6
var stack=[];
stack.push("item 1");
stack.push("item 2");
stack.push("item 3");
console.log("pushing items:",stack);
var removed1=stack.pop();
var removed2=stack.pop();
console.log("Popped items:", removed1, removed2);
console.log("Final stack:", stack);
//program 7
var queue=[];
queue.unshift("a");
queue.unshift("b");
console.log("after adding:",queue)
var removed=queue.shift();
console.log("remove itam:",removed)
console.log("final queue:",queue)
//program 8
for (var i=1;i<=100;i++)
{console.log(i);}
//program 9
var num= 1
while(num<=50)
{
    if (num % 2===0)
    { console.log(num);

    }num++

}