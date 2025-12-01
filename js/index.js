
console.log("hello 1")

// asynchronus way 
// asynchronus code needs to handle 

// is taking time -> it is finished executing and after it is done you want to run something 
function double(x){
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
