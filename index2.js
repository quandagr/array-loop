const input = require('prompt-sync')();
let feedbackComments = [];
let satisfactionRatings = [];
let continueAdding = "yes";
while (continueAdding == "yes") {
    let comment = input("Enter your feedback comment: ");
    let rating = input("Enter your satisfaction rating (1-5): ");
    feedbackComments.push(comment);
    satisfactionRatings.push(rating);
    continueAdding = input("Do you want to add another feedback? (yes/no): ");
}
console.table(feedbackComments);
console.table(satisfactionRatings);
