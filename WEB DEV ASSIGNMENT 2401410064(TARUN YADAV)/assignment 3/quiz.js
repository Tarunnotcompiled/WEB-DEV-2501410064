const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which tag is used to include JavaScript in an HTML file? (example: <tag>)",
        answer: "<script>"
    },
    {
        question: "Which method is used to write a message in the browser console? (example: name())",
        answer: "console.log"
    },
    {
        question: "Which keyword is used to declare a constant variable in JavaScript?",
        answer: "const"
    },
    {
        question: "Which function is used to show a popup asking the user for input in JavaScript?",
        answer: "prompt"
    }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        const currentQuestion = quizQuestions[i];
        const userInput = prompt(currentQuestion.question);

        if (userInput === null) {
            alert("You cancelled the quiz. Your score so far is: " + score + " out of " + quizQuestions.length + ".");
            return;
        }

        const normalizedInput = userInput.toLowerCase().trim();
        const correctAnswer = currentQuestion.answer.toLowerCase().trim();

        if (normalizedInput === correctAnswer) {
            score = score + 1;
            alert("Correct!");
        } else {
            alert("Incorrect. The correct answer is: " + currentQuestion.answer);
        }
    }

    alert("Quiz finished! Your final score is: " + score + " out of " + quizQuestions.length + ".");
}

runQuiz();
