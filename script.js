const questions = [
{
    question: "What does HTML stand for?",
    options: [
        "Hyper Text Markup Language",
        "High Tech Modern Language",
        "Home Tool Markup Language",
        "Hyper Transfer Markup Language"
    ],
    answer: 0
},
{
    question: "Which language is used for styling websites?",
    options: ["HTML", "CSS", "Java", "Python"],
    answer: 1
},
{
    question: "Which language makes websites interactive?",
    options: ["CSS", "HTML", "JavaScript", "Bootstrap"],
    answer: 2
},
{
    question: "Which company developed React?",
    options: ["Google", "Microsoft", "Facebook", "Apple"],
    answer: 2
},
{
    question: "Which tag is used for the largest heading?",
    options: ["h6", "heading", "h1", "head"],
    answer: 2
}
];

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");
const restartBtn = document.getElementById("restartBtn");

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    answersEl.innerHTML = "";

    let q = questions[currentQuestion];
    questionEl.textContent = q.question;

    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("option");

        button.addEventListener("click", () => checkAnswer(index));

        answersEl.appendChild(button);
    });
}

function checkAnswer(selectedIndex) {
    const buttons = document.querySelectorAll(".option");
    const correctIndex = questions[currentQuestion].answer;

    buttons.forEach(btn => btn.disabled = true);

    if (selectedIndex === correctIndex) {
        buttons[selectedIndex].classList.add("correct");
        score++;
    } else {
        buttons[selectedIndex].classList.add("wrong");
        buttons[correctIndex].classList.add("correct");
    }
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionEl.textContent = "Quiz Finished!";
    answersEl.innerHTML = "";
    nextBtn.style.display = "none";

    resultEl.textContent = `You got ${score} out of ${questions.length}`;
    restartBtn.style.display = "inline-block";
}

restartBtn.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;

    resultEl.textContent = "";
    nextBtn.style.display = "inline-block";
    restartBtn.style.display = "none";

    loadQuestion();
});

loadQuestion();