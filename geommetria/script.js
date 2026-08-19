/* ==========================================
   MENU ATIVO
========================================== */

const menuLinks = document.querySelectorAll(".sidebar nav a");

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        menuLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


/* ==========================================
   CALCULADORA
========================================== */

const figure = document.getElementById("figure");
const fields = document.getElementById("fields");
const calculate = document.getElementById("calculate");
const answer = document.getElementById("answer");


function createField(id, name) {

    const group = document.createElement("div");

    group.className = "input-group";

    group.innerHTML = `
        <label>${name}</label>

        <input
            type="number"
            id="${id}"
            placeholder="Digite o valor"
            min="0"
            step="any"
        >
    `;

    fields.appendChild(group);

}


function updateFields() {

    fields.innerHTML = "";

    const selected = figure.value;


    if (selected === "square") {

        createField(
            "side",
            "LADO"
        );

    }


    if (selected === "rectangle") {

        createField(
            "base",
            "BASE"
        );

        createField(
            "height",
            "ALTURA"
        );

    }


    if (selected === "triangle") {

        createField(
            "base",
            "BASE"
        );

        createField(
            "height",
            "ALTURA"
        );

    }


    if (selected === "circle") {

        createField(
            "radius",
            "RAIO"
        );

    }

}


function getValue(id) {

    return Number(
        document.getElementById(id).value
    );

}


function valid(value) {

    return value > 0 && !isNaN(value);

}


function calculateArea() {

    const selected = figure.value;

    let area = 0;


    if (selected === "square") {

        const side = getValue("side");

        if (!valid(side)) {
            showCalculatorError();
            return;
        }

        area = side * side;

    }


    if (selected === "rectangle") {

        const base = getValue("base");
        const height = getValue("height");

        if (!valid(base) || !valid(height)) {
            showCalculatorError();
            return;
        }

        area = base * height;

    }


    if (selected === "triangle") {

        const base = getValue("base");
        const height = getValue("height");

        if (!valid(base) || !valid(height)) {
            showCalculatorError();
            return;
        }

        area = (base * height) / 2;

    }


    if (selected === "circle") {

        const radius = getValue("radius");

        if (!valid(radius)) {
            showCalculatorError();
            return;
        }

        area = Math.PI * radius * radius;

    }


    answer.innerHTML = `
        ÁREA CALCULADA
        <br>
        <strong style="font-size: 26px;">
            ${area.toFixed(2)} u²
        </strong>
    `;

}


function showCalculatorError() {

    answer.innerHTML = `
        ⚠️ Digite valores válidos maiores que zero.
    `;

}


figure.addEventListener(
    "change",
    updateFields
);

calculate.addEventListener(
    "click",
    calculateArea
);

updateFields();


/* ==========================================
   QUIZ
========================================== */

const questions = [

    {
        question:
            "Qual é a área de um quadrado com lado 5 cm?",

        answers: [
            "15 cm²",
            "20 cm²",
            "25 cm²",
            "30 cm²"
        ],

        correct: "25 cm²"
    },


    {
        question:
            "Qual é a fórmula da área do triângulo?",

        answers: [
            "A = b × h",
            "A = (b × h) / 2",
            "A = 2πr",
            "A = l³"
        ],

        correct:
            "A = (b × h) / 2"
    },


    {
        question:
            "Quantas faces possui um cubo?",

        answers: [
            "4",
            "6",
            "8",
            "12"
        ],

        correct: "6"
    },


    {
        question:
            "Qual é a fórmula do volume do cilindro?",

        answers: [
            "V = a³",
            "V = πr²h",
            "V = 4πr²",
            "V = b × h"
        ],

        correct:
            "V = πr²h"
    },


    {
        question:
            "Qual é a fórmula da área do círculo?",

        answers: [
            "A = 2πr",
            "A = πr²",
            "A = l²",
            "A = b × h"
        ],

        correct:
            "A = πr²"
    }

];


let currentQuestion = 0;

let score = 0;

let answered = false;


const questionElement =
    document.getElementById("question");

const answersElement =
    document.getElementById("answers");

const resultElement =
    document.getElementById("quizResult");

const nextButton =
    document.getElementById("nextQuestion");

const numberElement =
    document.getElementById("questionNumber");

const progressElement =
    document.getElementById("quizProgress");


function loadQuestion() {

    answered = false;

    const current =
        questions[currentQuestion];


    questionElement.textContent =
        current.question;


    numberElement.textContent =
        `Questão ${currentQuestion + 1} de ${questions.length}`;


    progressElement.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;


    answersElement.innerHTML = "";

    resultElement.textContent = "";


    current.answers.forEach(answer => {

        const button =
            document.createElement("button");

        button.textContent = answer;

        button.addEventListener(
            "click",
            () => checkAnswer(button, answer)
        );

        answersElement.appendChild(button);

    });

}


function checkAnswer(button, selected) {

    if (answered) return;

    answered = true;


    const correct =
        questions[currentQuestion].correct;


    const buttons =
        answersElement.querySelectorAll("button");


    buttons.forEach(btn => {

        if (btn.textContent === correct) {

            btn.classList.add("correct");

        }

    });


    if (selected === correct) {

        button.classList.add("correct");

        score++;

        resultElement.textContent =
            "✓ Muito bem! Resposta correta.";

    } else {

        button.classList.add("wrong");

        resultElement.textContent =
            `✕ Incorreto. A resposta certa é: ${correct}`;

    }

}


nextButton.addEventListener(
    "click",
    () => {

        if (!answered) {

            resultElement.textContent =
                "Escolha uma resposta primeiro.";

            return;

        }


        currentQuestion++;


        if (currentQuestion >= questions.length) {

            showFinalResult();

            return;

        }


        loadQuestion();

    }
);


function showFinalResult() {

    questionElement.innerHTML =
        `🎉 Quiz finalizado!<br><br>
        Você acertou ${score} de ${questions.length}.`;


    answersElement.innerHTML = "";

    resultElement.textContent =
        score === questions.length
            ? "Excelente! Você acertou tudo!"
            : "Continue estudando e tente novamente!";


    nextButton.textContent =
        "Refazer quiz";


    nextButton.onclick = () => {

        currentQuestion = 0;
        score = 0;

        nextButton.textContent =
            "Próxima questão →";

        nextButton.onclick = null;

        loadQuestion();

    };

}


loadQuestion();


/* ==========================================
   ANIMAÇÃO AO ROLAR
========================================== */

const cards =
    document.querySelectorAll(
        ".geometry-card, .formula-line, .spatial-item"
    );


const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: 0.15
        }
    );


cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform =
        "translateY(25px)";

    card.style.transition =
        "opacity .6s ease, transform .6s ease";

    observer.observe(card);

});