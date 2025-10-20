let num=prompt("Ente a number ");
let guess;

while(guess != num)
{
    guess = prompt("Guess the number: ");
    if(guess < num) {
        console.log("Too low! Try again.");
    } else if(guess > num) {
        console.log("Too high! Try again.");
    } else {
        console.log("Congratulations! You've guessed the number.");
    }
} 