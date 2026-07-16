const orders = [
    { id: 1, status: "valid", stockAvailable: true, amount: 450 },
    { id: 2, status: "cancelled", stockAvailable: true, amount: 300 },
    { id: 3, status: "valid", stockAvailable: false, amount: 300 },
    { id: 4, status: "valid", stockAvailable: true, amount: 200 },
    { id: 5, status: "invalid", stockAvailable: true, amount: 475 },
    { id: 6, status: "valid", stockAvailable: false, amount: 620 },
    { id: 7, status: "valid", stockAvailable: false, amount: 150 }
];

let totalRevenue = 0;
let successfulOrders = 0;
let processedOrders = 0;
let skippedOrders = 0;
let stockFailures = 0;

for (let i = 0; i < orders.length; i++) {

    if (orders[i].status == "valid" && orders[i].stockAvailable == true) {

        totalRevenue += orders[i].amount;
        successfulOrders++;
        processedOrders++;
        skippedOrders = 0;

    } else {

        skippedOrders++;

        if (orders[i].stockAvailable == false) {
            stockFailures++;
        }
    }

    if (skippedOrders == 3 || stockFailures == 3) {
        console.log("System stopped due to critical failure");
    }
}

console.log("Total Revenue = " + totalRevenue);
console.log("Successful Orders = " + successfulOrders);
console.log("Processed Orders = " + processedOrders);