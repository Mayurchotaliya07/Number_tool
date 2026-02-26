const {evenNum,oddNum,square,cube} = require("./numberUtils")

const operation = process.argv[2]

let num = process.argv[3]

if(operation === undefined || num === undefined){
    console.log("Enter correct input")
    process.exit(1)
}

num = Number(num)

if(Number.isNaN(num)){
    console.log("Enter correct number")
    process.exit(1)
}

switch (operation){
    case "even":
        console.log(evenNum(num))
        break

    case "odd":
        console.log(oddNum(num))
        break

    case "square":
        console.log(square(num))
        break

    case "cube":
        console.log(cube(num))
        break

    default:
        console.log("Invalid operator")
        break
}

