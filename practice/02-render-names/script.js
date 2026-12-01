// Task 2: renderNames (Easy)
// Show every name from the array in the list.
//
// - Use forEach.
// - Create one li for each name.
//
// Expected result:
// The list shows the four names.

const students = ["Aisha", "Omar", "Sara", "Ali"];

// your code
const ul = document.querySelector("ul");
students.forEach((s) => {
    const li = document.createElement("li");
    li.textContent = s;
    ul.append(li);
});
