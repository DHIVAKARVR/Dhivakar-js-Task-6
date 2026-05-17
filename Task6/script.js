// Task 1 — Student Attendance System
const presentStudents = ["Arun", "Kavin", "Priya"];
const absentStudents = ["Rahul", "Sneha"];
const allStudents = [...presentStudents, ...absentStudents];
allStudents.push("Dhivakar");
console.log("Final Student List:");
console.log(allStudents);

// Task 2 — E-Commerce Cart
const mobileDetails = {
    brand: "Oneplus",
    model: "11r",
    price: 45000
};
const chargerDetails = {
    chargerType: "Fast Charger",
    warranty: "1 Year"
};
const finalOrder = {
    ...mobileDetails,
    ...chargerDetails,
    deliveryDate: "17 May 2026"
};
console.log("Final Order Details:");
console.log(finalOrder);

// Task 3 — Food Delivery App
function orderFood(...items) {
    console.log("Total items ordered:", items.length);
    console.log("First item:", items[0]);
    console.log("Last item:", items[items.length - 1]);
}
orderFood("Pizza", "Burger", "Pasta", "Juice");

// Task 4 — Employee Salary Filter
const employees = [
    { name: "Vijay", salary: 45000 },
    { name: "Anitha", salary: 60000 },
    { name: "Karthik", salary: 72000 },
    { name: "Meena", salary: 40000 }
];
const highSalaryEmployees = employees.filter(function(emp) {
    return emp.salary > 50000;
});
console.log("Employees with salary above 50000:");
console.log(highSalaryEmployees);

// Task 5 — Online Game Score Board
const scores = [120, 150, 200, 180, 100];
const totalScore = scores.reduce(function(total, score) {
    return total + score;
}, 0);
console.log("Total Score:");
console.log(totalScore);