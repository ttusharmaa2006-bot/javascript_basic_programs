// Sum of digits in a number
function sumDigits(num){
    let sum = 0;
    while(num > 0){
        sum += num % 10;
        num = Math.floor(num / 10);
    }
    return sum;
}

console.log("Sum of digits:", sumDigits(12345));