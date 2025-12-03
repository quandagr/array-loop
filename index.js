let input = require('prompt-sync')();

let array1 = ["apple", "banana", "cherry"];
console.log(array1);
array1.push("pineapple");
console.log(array1);

let taskNames = [];
let tasDurations = [];
let continueAdding = "yes";
while (continueAdding=="yes") {
    let taskName = input("Enter task name: ");
    let taskDuration = input("Enter task duration (in hours): ");
    taskNames.push(taskName);
    tasDurations.push(taskDuration);
    continueAdding = input("Do you want to add another task? (yes/no): ");
}
console.table(taskNames);
console.table(tasDurations);


