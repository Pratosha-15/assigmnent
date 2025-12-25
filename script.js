// 1. Const Object
const book = {
    title: "JavaScript Basics",
    author: "John Doe",
    price: 499
};
console.log("Book Object:", book);

// 2. Array
const numbers = [10, 20, 30, 40];
console.log("Numbers Array:", numbers);

// 3. Arrow Function
const greet = (name) => `Hello, ${name}! Welcome.`;
console.log(greet("Pratosha"));

// 4. Template Literals
const studentName = "Pratosha";
const score = 95;

const report = `
Student Report:
Name: ${studentName}
Score: ${score}
`;
console.log(report);

// 5. Spread Operator
const mergedArray = [...[1, 2], ...[3, 4]];
console.log("Merged Array:", mergedArray);

// 6. Promise
const myPromise = new Promise(resolve => {
    setTimeout(() => {
        resolve("Completed Day 1 Assignment!");
    }, 2000);
});

myPromise.then(msg => console.log(msg));
