let num1, num2, operator, correctAnswer;
let score = 0;

const operators = ['+', '-', '*'];

function generateQuestion() {
    num1 = Math.floor(Math.random() * 10) + 1;
    num2 = Math.floor(Math.random() * 10) + 1;
    operator = operators[Math.floor(Math.random() * operators.length)];
    
    switch (operator) {
        case '+':
            correctAnswer = num1 + num2;
            break;
        case '-':
            correctAnswer = num1 - num2;
            break;
        case '*':
            correctAnswer = num1 * num2;
            break;
    }

    document.getElementById("question").innerText = 
        `${num1} ${operator} ${num2} = ?`;

    document.getElementById("answer").value = '';
}

function checkAnswer() {
    const userAnswer = Number(document.getElementById("answer").value);
    const message = document.getElementById("message");

    if (userAnswer === correctAnswer) {
        score++;
        message.innerText = "Correct!";
        message.style.color = "green";
    } else {
        message.innerText = `Wrong! The correct answer was ${correctAnswer}.`;
        message.style.color = "red";
    }

    document.getElementById("score").innerText = `Score: ${score}`;

    if (score >= 5) {
        document.getElementById("div-success").style.display = "block";
        document.getElementById("div-questions").style.display = "none";
    }
    else {
        generateQuestion();
    }
}

function playAgain() {
        score = 0;
        document.getElementById("score").innerText = `Score: ${score}`;
        document.getElementById("div-success").style.display = "none";
        document.getElementById("div-questions").style.display = "block";
        generateQuestion();
    }

generateQuestion();

