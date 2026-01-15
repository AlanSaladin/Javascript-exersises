var num = Math.ceil(Math.random() * 10);

console.log(num);

var guess = prompt('Guess the number between 1 and 10 inclusive: ');        

if (guess == num) {
    console.log('You guessed right!');   
}   else {
    console.log('Sorry, the number was ' + num);
}