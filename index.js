import readline from 'readline';

const r1 = readline.createInterface({
	input: process.stdin,
	output: process.stdout,
});

const displayWelcomeMessage = () => {
	const welcomeMessage = `
    Welcome to the Number Guessing Game!
    I'm thinking of a number between 1 and 100.
  `.replace(/^\s+/gm, '');

	console.log(welcomeMessage);
};

const displayDifficultyOptions = () => {
	const difficultyMessage = `
    Please select the difficulty level:
    1. Easy (10 chances)
    2. Medium (5 chances)
    3. Hard (3 chances)
  `.replace(/^\s+/gm, '');

	const selectDifficulty = () => {
		r1.question(
			'Enter your choice (1, 2, or 3): ',
			(input) => {
				if (['1', '2', '3'].includes(input.trim())) {
					const selectedDifficulty = input.trim();
					const chances =
						selectedDifficulty === '1'
							? 10
							: selectedDifficulty === '2'
							? 5
							: 3;
					console.log(); // New line for better readability
					console.log(
						`Great! You have selected ${
							input.trim() === '1'
								? 'Easy'
								: input.trim() === '2'
								? 'Medium'
								: 'Hard'
						} mode. 
          You have ${chances} chances to guess the number.
          To quit the game at any time, type 'exit'.`.replace(
							/^\s+/gm,
							''
						)
					);
					console.log("\nLet's start the game!\n");

					game(chances);
				} else {
					console.log(
						'Invalid input. Please enter 1, 2, or 3.'
					);
					selectDifficulty();
				}
			}
		);
	};

	console.log(difficultyMessage);
	selectDifficulty();
};

// Game logic implemented here
const game = (chances) => {
	const targetNumber = Math.floor(Math.random() * 100) + 1;
	let attemptsLeft = chances;

	const exitGame = () => {
		console.log('Thanks for playing! Goodbye!');
		r1.close();
	};

	const restartGameOption = () => {
		r1.question(
			'Do you want to play again? (yes/no): ',
			(answer) => {
				if (answer.trim().toLowerCase() === 'yes') {
					console.log(); // New line for better readability
					displayDifficultyOptions();
				} else {
					exitGame();
				}
			}
		);
	};

	const askGuess = () => {
		if (attemptsLeft === 0) {
			console.log(
				`Sorry, you've run out of chances. The number was ${targetNumber}.`
			);
			restartGameOption();
			return;
		}

		r1.question(
			`You have ${attemptsLeft} attempts left. Enter your guess: `,
			(input) => {
				if (input.trim().toLowerCase() === 'exit') {
					exitGame();
					return;
				}

				const guess = Number(input.trim());

				if (isNaN(guess) || guess < 1 || guess > 100) {
					console.log(
						'Please enter a valid number between 1 and 100.'
					);
					askGuess();
					return;
				}

				if (guess < targetNumber) {
					console.log(
						`Incorrect! The number is greater than ${guess}`
					);
					attemptsLeft--;
					askGuess();
				} else if (guess > targetNumber) {
					console.log(
						`Incorrect! The number is less than ${guess}`
					);
					attemptsLeft--;
					askGuess();
				} else {
					console.log(
						`Congratulations! You've guessed the correct number in ${
							chances - attemptsLeft + 1
						} attempts!`.replace(/^\s+/gm, '')
					);
					restartGameOption();
				}
			}
		);
	};

	askGuess();
};

displayWelcomeMessage();
displayDifficultyOptions();
