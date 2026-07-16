const numbers = [5, 9, 14, 29, 36, 70];

let Sorted = true;

for (let i = 0; i < numbers.length - 1; i++) {

    if (numbers[i] > numbers[i + 1]) {
        Sorted = false;
    }
}
console.log(Sorted);