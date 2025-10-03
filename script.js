const adivinanzas = [
    {
        question: "Soy redondo como un sol, pero tengo números. Siempre doy vueltas, pero nunca me canso.",
        answer: "reloj"
    },
    {
        question: "¿Qué tiene un ojo pero no puede ver?",
        answer: "aguja"
    },
    {
        question: "Cuando se nombra, desaparece. ¿Qué es?",
        answer: "silencio"
    },
    {
        question: "Me haces llorar, pero no me ves. Te hago reír y soy muy respetado. ¿Qué soy?",
        answer: "historia"
    },
    {
        question: "¿Qué cosa es, que cuanto más le quitas más grande es?",
        answer: "agujero"
    },
    {
        question: "¿Qué cosa es, que a su paso el hierro oxida, el acero se rompe y la carne se pudre?",
        answer: "tiempo"
    },
    {
        question: "¿Qué cosa es, que la hacen cantando, la compran llorando y la usan sin saber?",
        answer: "ataud"
    },
    {
        question: "Entre pared y pared hay una flor colorada, llueva o no llueva siempre está mojada.",
        answer: "lengua"
    },
    {
        question: "Mi comadre, la asustada, pega un grito en la quebrada.",
        answer: "La escopeta"
    },
    {
        question: "¿Qué cosa silba sin labios, corre sin pies, te pega en la espalda y aún no lo ves?",
        answer: "viento"
    },
    {
        question: "¿Quién es algo y nada a la vez?",
        answer: "pez"
    },
];
let currentRiddle;
let correctAnswer = 0;

function loadNewRiddle() {
    currentRiddle = adivinanzas[Math.floor(Math.random() * adivinanzas.length)];
    const riddlesElement = document.getElementById("adivinanzas");
    if (riddlesElement) riddlesElement.textContent = currentRiddle.question;
    const input = document.getElementById("answer-input");
    if (input) {
        input.value = "";
        input.focus();
    }
    const result = document.getElementById("result");
    if (result) result.textContent = "";
}
document,addEventListener("DOMContentLoaded", function () {
    loadNewRiddle();
    const input = this.document.getElementById("answer-input"); {
        input.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
                e. preventDefault();
                checkAnswer();
            }
        });
    }

});
function checkAnswer() {
    const inputElement = document.getElementById("answer-input");
    if (!inputElement) return;
    const raw = inputElement.value || "";
    const userAnswer = raw.trim().toLowerCase();
    const resultElement = document.getElementById("result");
    if (!currentRiddle) {
        if (resultElement) {
            resultElement.textContent = "No Hay Adivinanzas";
            resultElement.style.color = "red";
        }
        return;
    }
    if (!userAnswer) {
        if (resultElement) {
            resultElement.textContent = "Escribe Tu Respuesta";
            resultElement.style.color = "red";
        }
        return;
    }
    if (userAnswer === currentRiddle.answer.toLowerCase()) {
        if (resultElement) {
            resultElement.textContent = "¡¡CORRECTO!!";
            resultElement.style.color = "green";
        }
        correctAnswer++;
        const scoreElement = document.getElementById("correctCount")
        if (scoreElement) scoreElement.textContent = String(correctAnswer);
        setTimeout(loadNewRiddle, 1500);
    } else {
        if (resultElement) {
            resultElement.textContent = "Intenta De Nuevo";
            resultElement.style.color = "orange";
        }
        inputElement.focus();
    }


}
