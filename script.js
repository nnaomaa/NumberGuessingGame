let targetNumber = Math.floor(Math.random() * 100) + 1;
 
        function submitGuess() {
            const guess = parseInt(document.getElementById('guessInput').value);
            const message = document.getElementById('message');
 
            if (guess === targetNumber) {
                message.textContent = 'Correct! You guessed it!';
                message.style.color = 'green';
                document.getElementById('playAgainBtn').style.display = 'inline-block';
            } else if (guess < targetNumber) {
                message.textContent = 'Too low! Try again.';
                message.style.color = 'orange';
            } else {
                message.textContent = 'Too high! Try again.';
                message.style.color = 'orange';
            }
 
            document.getElementById('guessInput').value = '';
        }
 
        function playAgain() {
            targetNumber = Math.floor(Math.random() * 100) + 1;
            document.getElementById('message').textContent = '';
            document.getElementById('guessInput').value = '';
            document.getElementById('playAgainBtn').style.display = 'none';
        }
