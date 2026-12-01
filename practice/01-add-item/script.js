// Task 1: addItem (Easy)
// Add one fruit to the list with JavaScript.
//
// - Create an li element.
// - Set its text to "Mango" and append it to #list.
//
// Expected result:
// The list shows Apple, Banana, Mango.

// your code
const list = document.getElementById('list');
const newItem = document.createElement('li');
newItem.textContent = 'Mango';
list.append(newItem);