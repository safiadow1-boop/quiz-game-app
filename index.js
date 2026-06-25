const startscreen = document.getElementById("start-screen");
const startbtn = document.getElementById("startbtn");
const quizscreen = document.getElementById("quizscreen");
const questionElement = document.getElementById("questions");
const currentquestiontext = document.getElementById("currentquestions");
const answers = document.getElementById("answercontainer");
const progress = document.getElementById("progressbar");
const result = document.getElementById("result");
const finalscore = document.getElementById("finalscore");
const restartbtn = document.getElementById("restartbtn");
const maxscore = document.getElementById("maxscore");
const message = document.getElementById("resultmsg");
const totalquestions = document.getElementById("totalquestions");
const scoreElement = document.getElementById("score");

const questions = [
    {
        question: "What is the capital of Kenya?",
        answers: ["Nairobi", "Mombasa", "Kisumu", "Nakuru"],
        correct: "Nairobi"
    },
    {
        question: "2 + 2 = ?",
        answers: ["3", "4", "5", "6"],
        correct: "4"
    },
    {
        question: "Which language styles web pages?",
        answers: ["HTML", "CSS", "JavaScript", "Python"],
        correct: "CSS"
    },
    {
        question: "Which tag creates a heading?",
        answers: ["<p>", "<h1>", "<div>", "<img>"],
        correct: "<h1>"
    },
    {
        question: "What does JS stand for?",
        answers: ["JavaScript", "Java Style", "JSON", "Java Source"],
        correct: "JavaScript"
    }
];

let currentquestionindex = 0;
let score = 0;
let answerDisabled = false;

totalquestions.textContent = questions.length;
maxscore.textContent = questions.length;

startbtn.addEventListener("click", startquestion);
restartbtn.addEventListener("click", startquestion);

function startquestion() {

    currentquestionindex = 0;
    score = 0;

    scoreElement.textContent = score;

    startscreen.classList.remove("active");
    result.classList.remove("active");
    quizscreen.classList.add("active");

    showquestion();
}

function showquestion() {

    answerDisabled = false;


    let questiondata = questions[currentquestionindex];

    currentquestiontext.textContent =
        currentquestionindex + 1;

    let progresspercentage =
        ((currentquestionindex + 1) / questions.length) * 100;

    progress.style.width =
        progresspercentage + "%";

    questionElement.textContent =
        questiondata.question;

    answers.innerHTML = "";

    questiondata.answers.forEach(answer => {

        const button =
            document.createElement("button");

        button.textContent = answer;

        button.classList.add("answer-btn");

        button.dataset.correct =
            answer === questiondata.correct;
            

        button.addEventListener(
            "click",
            selectanswer
        );

        answers.appendChild(button);

    });
}

function selectanswer(event) {

    if (answerDisabled) return;

    answerDisabled = true;

    const selectedbutton = event.target;

    const iscorrect =
        selectedbutton.dataset.correct === "true";

    Array.from(answers.children).forEach(button => {

        if (button.dataset.correct === "true") {

            button.classList.add("correct");

        } else if (button === selectedbutton) {

            button.classList.add("incorrect");
        }

    });

    if (iscorrect) {

        score++;

        scoreElement.textContent = score;

    }

    setTimeout(() => {

        currentquestionindex++;

        if (currentquestionindex < questions.length) {

            showquestion();

        } else {

            showresult();
        }

    }, 1000);
}

function showresult() {

    quizscreen.classList.remove("active");
    result.classList.add("active");

    finalscore.textContent = score;

    const percentage =
        (score / questions.length) * 100;

    if (percentage === 100) {

        message.textContent = "You are a genius!";

    } else if (percentage >= 80) {

        message.textContent = "Excellent work!";

    } else if (percentage >= 50) {

        message.textContent = "Good effort!";

    } else {

        message.textContent =
            "Keep practicing!";
    }
}