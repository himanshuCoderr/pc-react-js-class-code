
console.log("hello 1")

// asynchronus way 
// asynchronus code needs to handle 

// is taking time -> it is finished executing and after it is done you want to run something 
function double(x) {
    return x * 2
}

// result value as a output 
// another api call wants this value 


// api -> api 2 -> api3 -> api4



// promises and async await 



// setTimeout((cb)=>{
//      const result1 = cb(double(2))
//     console.log(result1)
//     setTimeout((cb1)=>{
//         const result2 = cb1(result1 + 3)
//         console.log(result2)

//         setTimeout((cb2)=>{
//            const result3 =  cb2(result2  * 2)
//            console.log(result3)

//             setTimeout((cb3)=>{
//                 cb3(`Final Result ${result3}`  )

//             } , 8000 , print)

//         } , 7000 , print)

//     } , 6000, print)

// } , 5000 , print) 

//  Callback hell

// hello 



//api call -> uske baad 

// function print(output){
//     console.log(output)
//     return output
// }


// setTimeout -> callback functionality -> 

// async await

// .then .catch

// console.log("hello 2")



// promises

// Api call 

// standing 

// tailor 
// 2 

// asynchronus 

// promise 
// apne 3rd party 


// new promise my promise 

// asynchronus -> takes time -> res -> then / catch


// console.log("Hey1")


// console.log("Hey2")

// console.log(prom1)

// setTimeout(()=>{
//     console.log(prom1)
// } , 6000)

// promise -> data ( fullfill / err)

// we need data  -> 
// console.log("Hey3")

// prom1.then((data)=>{
// console.log("Hey4")

//     console.log("Promise Then Run")
//     console.log(data)
// }).catch((err)=>{
// console.log("Hey5")

//     console.log("Promise Catch Run")
//     console.log(err)
// })

// console.log("Hey6")



// const api1 = fetch("https://jsonplaceholder.typicode.com/todos/")
// console.log(api1)

// api1.then((data)=>{
//     data.json().then((finalData)=>{
//         console.log(finalData)
//     }).catch()
// }).catch((err)=>{
//     console.log(err)
// })

// async await 

// const prom1 = new Promise((res , rej)=>{
//     setTimeout(()=>{
//         res("Himanshu ")
//     } , 5000)
// })
// console.log("b1")
// async function sample(){
//     // asynchronus code handle kr rha h 
//     // if you want to make compiler wait for result use await as keyword before async code 
//     try {
//         console.log("h1")
//         const data = await prom1
//         console.log("h2")
//         console.log(data)

//     } catch (error) {
//         console.log("h3")

//         console.log(error)
//     }



// }
// console.log("b2")
// sample()
// console.log("b3")



// ES 6 js 

// js -> 2015 -updated -> ES6  

// var / let / const 

// initialize 
// reinitialize 

//assignment 
//reassignment

// var name // initilzed a blank variable 

// var name // Reinitiliazed 

// let name1 // initialize

// let name1 // Re initzed not allowed 


// var name = "himanshu" // asignment

// name = "Himanshu2" // reassignment 

// var -> all 4 

// let all 3

// const allows 2 assignment , initlize 

// ES6 Js 

// updates 

// desctructing array 

// let nums = [12 , 13 , 23 , 24]

// let [num1 , num2 , num3] = [12 , 13 , 23]
// console.log(num1 , num2 , num3)


// arrayOfVars = nums

// destrcuting objects

// let person = {name : "Himanshu" , className : "CSE" , rollNo : 12}

// let {name , className , rollNo} = person

// console.log(name , className )


// spread operator 

// let arr  = [12 , 23 , 34 , 23 , 34  , 567 ]

// let data = Math.max(...arr)

// console.log(data)

// ... // rest operator

// sample -> 100 values 
// function sample(...nums ){
//     console.log(nums)
// }
// sample(12 , 23 , 34 , 12 , 34 , 4, 454 , 56,  1243 ,345 )

// let person = {
//     name : "Jack" , 
//     age : 24 ,
//     job : null
// }

// console.log(person.job = null ?? "Working" )

// console.log(person.job && "Unemployed")


// for of 

// let arr = [12 , 23 , 4  , 23 , 45 ,453 ,234]


// for(let num of arr){
//     console.log(num)
// }

let name = "Himanshu"

let age = 123

let student = false

// normal zindagi
// let person = {
//     personName : name , 
//     personAge : age , 
//     isStudent : student
// }

// mentos
// let person2 = {
//     name  , age , student
// }
// console.log(person2)

// let keyNameForName = "FULLLNAME"
// let person2 = {
//     [keyNameForName] : "Himanshu"
// }

// console.log(person2)


// let person = {
//     personName : "Himanshu" , 
//     personAge : age , 
//     isStudent : student
// }


// let res = person?.personName
// console.log(res)


// let person = {
//     fullName: {
//         backName: {
//             personName: "Himanshu"
//         }
//     },
//     personAge: age,
//     isStudent: student
// };

// let res = person?.fullName?.backName?.personName; // "Himanshu"
// console.log(res);
// // not exisitng ???
// h1>
// {
//     person?.personName
// }
// <h1>
//     {/* error  */}


// let person = {
//     name : "himanshu" , 
//     street : 10 , 
//     city : "smk",
//     state : "HR"
// }
// console.log(Object.keys(person))
// console.log(Object.values(person))
// console.log(Object.entries(person))

// new Object({
//     name : "himanshu" , 
//     street : 10 , 
//     city : "smk",
//     state : "HR"
// }
// )

// object functions are introduced 
// console.log(person)



let map = new Map()

map.set("1" , "a")
map.set(1 , [12 , 23])
map.set(age , "Thriteen")

console.log(map.get(age))
console.log(map.get(1))
console.log(map.has("ages"))