const evenNum = (num) => {
    if(num % 2 === 0){
        return "Even Number"
    } else {
        return "Not a Even Number"
    }
}

const oddNum = (num) => {
    if(num % 2 !== 0){
        return "Odd Number"
    } else {
        return "Not a Odd Number"
    }
}

const square = (num) => {
    return num*num
}

const cube = (num) => {
    return num*num*num
}

module.exports = {evenNum,oddNum,square,cube}