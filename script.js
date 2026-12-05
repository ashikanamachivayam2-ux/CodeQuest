
const questions = [
    {
        question: "Which function displays output in C?",
        options: ["scanf()", "printf()", "main()", "getchar()"],
        answer: 1
    },
    {
        question: "Which symbol ends a statement in C?",
        options: [".", ":", ";", ","],
        answer: 2
    },
    {
        question: "Which data type stores integers?",
        options: ["float", "char", "int", "double"],
        answer: 2
    },
    {
        question: "Which loop executes at least once?",
        options: ["for", "while", "do-while", "None"],
        answer: 2
    },
    {
        question: "Which operator is used for addition?",
        options: ["-", "*", "/", "+"],
        answer: 3
    },
    {
        question: "Which header file is used for printf()?",
        options: ["stdio.h", "math.h", "string.h", "stdlib.h"],
        answer: 0
    },
    {
        question: "Which keyword is used for decision making?",
        options: ["loop", "if", "return", "break"],
        answer: 1
    },
    {
        question: "What is the index of the first array element?",
        options: ["1", "0", "-1", "2"],
        answer: 1
    },
    {
        question: "Which keyword is used to exit a loop?",
        options: ["continue", "stop", "break", "exitloop"],
        answer: 2
    },
    {
        question: "Which function is the starting point of a C program?",
        options: ["start()", "printf()", "main()", "scanf()"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-btn");

function loadQuestion() {
    selectedAnswer = null;

    const q = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1}/${questions.length}`;

    document.getElementById("progress-bar").style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    questionElement.textContent = q.question;
    optionsElement.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("div");

        button.className = "option";
        button.textContent =
            String.fromCharCode(65 + index) + ". " + option;

        button.onclick = () => selectAnswer(index, button);

        optionsElement.appendChild(button);
    });

    nextButton.disabled = true;
    nextButton.textContent =
        currentQuestion === questions.length - 1
        ? "Finish Quiz"
        : "Next Question →";
}

function selectAnswer(index, selectedButton) {
    if (selectedAnswer !== null) return;

    selectedAnswer = index;

    const correctAnswer = questions[currentQuestion].answer;
    const allOptions = document.querySelectorAll(".option");

    allOptions.forEach((option, i) => {
        option.onclick = null;

        if (i === correctAnswer) {
            option.classList.add("correct");
        }
    });

    if (index !== correctAnswer) {
        selectedButton.classList.add("wrong");
    } else {
        score++;
    }

    nextButton.disabled = false;
}

function nextQuestion() {
    if (selectedAnswer === null) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz-box").classList.add("hidden");
    document.getElementById("result-box").classList.remove("hidden");

    document.getElementById("score").textContent =
        `Your Score: ${score}/${questions.length}`;

    let message = "";

    if (score >= 8) {
        message = "Excellent! You know C programming well! 🏆";
    } else if (score >= 5) {
        message = "Good job! Keep practising! 🌟";
    } else {
        message = "Keep learning. You can do better! 💪";
    }

    document.getElementById("message").textContent = message;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("quiz-box").classList.remove("hidden");
    document.getElementById("result-box").classList.add("hidden");

    loadQuestion();
}

loadQuestion();
