const numbers = [2,28,3,9,11,55]
const value = 9;

let result = [];

for (let i=0;i<numbers.length;i++){
    if(numbers[i] > value){
        result.push(numbers[i]);
    }
}

console.log(result);