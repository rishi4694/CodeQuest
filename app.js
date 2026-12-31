// ========================================
// CODEQUEST - MAIN JAVASCRIPT
// ========================================

const STORAGE_KEY = "codequest_attempts";

// Question bank: 10 questions per category
const questionBank = {
    cpp: [
        {
            q: "Which symbol is used to end a statement in C++?",
            options: [":", ";", ".", ","],
            answer: 1
        },
        {
            q: "Which function is the starting point of a C++ program?",
            options: ["start()", "run()", "main()", "begin()"],
            answer: 2
        },
        {
            q: "Which keyword is used to create a class?",
            options: ["object", "class", "structs", "define"],
            answer: 1
        },
        {
            q: "Which header file is used for cout and cin?",
            options: ["<stdio.h>", "<string>", "<iostream>", "<math.h>"],
            answer: 2
        },
        {
            q: "Which operator is used to access members of an object?",
            options: [".", "->", "::", "#"],
            answer: 0
        },
        {
            q: "Which data type stores a whole number?",
            options: ["float", "char", "int", "double"],
            answer: 2
        },
        {
            q: "Which loop executes at least once?",
            options: ["for", "while", "do-while", "nested for"],
            answer: 2
        },
        {
            q: "Which keyword creates an object dynamically?",
            options: ["create", "new", "malloc", "object"],
            answer: 1
        },
        {
            q: "What does OOP stand for?",
            options: [
                "Object Oriented Programming",
                "Online Object Process",
                "Order Of Programming",
                "Object Operation Program"
            ],
            answer: 0
        },
        {
            q: "Which feature allows the same function name with different parameters?",
            options: ["Inheritance", "Encapsulation", "Overloading", "Abstraction"],
            answer: 2
        }
    ],

    python: [
        {
            q: "Which keyword is used to define a function in Python?",
            options: ["function", "def", "fun", "define"],
            answer: 1
        },
        {
            q: "Which symbol is used for comments in Python?",
            options: ["//", "/*", "#", "<!--"],
            answer: 2
        },
        {
            q: "Which data type stores True or False?",
            options: ["int", "bool", "str", "float"],
            answer: 1
        },
        {
            q: "Which function displays output in Python?",
            options: ["echo()", "display()", "print()", "show()"],
            answer: 2
        },
        {
            q: "Which brackets are used to create a list?",
            options: ["()", "{}", "[]", "<>"],
            answer: 2
        },
        {
            q: "What is the output of 2 ** 3?",
            options: ["6", "8", "9", "5"],
            answer: 1
        },
        {
            q: "Which keyword is used for a loop over a sequence?",
            options: ["repeat", "foreach", "for", "loop"],
            answer: 2
        },
        {
            q: "Which method adds an item to the end of a list?",
            options: ["add()", "append()", "insertEnd()", "push()"],
            answer: 1
        },
        {
            q: "Which function returns the length of a list?",
            options: ["size()", "count()", "length()", "len()"],
            answer: 3
        },
        {
            q: "Which keyword is used to handle exceptions?",
            options: ["try", "check", "error", "catch"],
            answer: 0
        }
    ],

    javascript: [
        {
            q: "Which keyword declares a block-scoped variable?",
            options: ["var", "let", "define", "dim"],
            answer: 1
        },
        {
            q: "Which method displays a message in the browser console?",
            options: ["print()", "echo()", "console.log()", "display()"],
            answer: 2
        },
        {
            q: "Which symbol is used for strict equality?",
            options: ["=", "==", "===", "!="],
            answer: 2
        },
        {
            q: "Which keyword declares a constant?",
            options: ["const", "fixed", "static", "final"],
            answer: 0
        },
        {
            q: "Which method selects an element by its ID?",
            options: [
                "getElementById()",
                "getByClass()",
                "selectId()",
                "findElement()"
            ],
            answer: 0
        },
        {
            q: "Which data type represents true or false?",
            options: ["String", "Boolean", "Number", "Object"],
            answer: 1
        },
        {
            q: "Which method adds an element to the end of an array?",
            options: ["pop()", "shift()", "push()", "remove()"],
            answer: 2
        },
        {
            q: "Which keyword is used to create a class?",
            options: ["object", "class", "struct", "newclass"],
            answer: 1
        },
        {
            q: "Which operator is used for logical AND?",
            options: ["||", "!", "&&", "&"],
            answer: 2
        },
        {
            q: "Which method converts JSON text into a JavaScript object?",
            options: [
                "JSON.stringify()",
                "JSON.parse()",
                "JSON.convert()",
                "JSON.object()"
            ],
            answer: 1
        }
    ],

    dsa: [
        {
            q: "Which data structure follows LIFO?",
            options: ["Queue", "Stack", "Array", "Linked List"],
            answer: 1
        },
        {
            q: "Which data structure follows FIFO?",
            options: ["Stack", "Tree", "Queue", "Graph"],
            answer: 2
        },
        {
            q: "What is the time complexity of binary search?",
            options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
            answer: 2
        },
        {
            q: "Which sorting algorithm repeatedly swaps adjacent elements?",
            options: ["Merge Sort", "Bubble Sort", "Quick Sort", "Selection Sort"],
            answer: 1
        },
        {
            q: "Which data structure uses nodes and pointers?",
            options: ["Array", "Linked List", "Stack only", "Matrix"],
            answer: 1
        },
        {
            q: "Which traversal visits the root first?",
            options: ["Inorder", "Postorder", "Preorder", "Level order"],
            answer: 2
        },
        {
            q: "What is the average time complexity of Quick Sort?",
            options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
            answer: 1
        },
        {
            q: "Which data structure is commonly used in BFS?",
            options: ["Stack", "Queue", "Heap", "Array only"],
            answer: 1
        },
        {
            q: "Which structure stores data in key-value pairs?",
            options: ["Stack", "Queue", "Hash Table", "Tree only"],
            answer: 2
        },
        {
            q: "What is the time complexity of accessing an array element by index?",
            options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
            answer: 2
        }
    ]
};

// ========================================
// COMMON FUNCTIONS
// ========================================

function getAttempts() {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

function saveAttempt(attempt) {
    const attempts = getAttempts();
    attempts.push(attempt);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(attempts));
}

function getCategoryName(category) {
    const names = {
        cpp: "C++ Programming",
        python: "Python",
        javascript: "JavaScript",
        dsa: "Data Structures"
    };

    return names[category] || "Coding";
}

function formatDate(date) {
    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}

// ========================================
// QUIZ LOGIC
// ========================================

let questions = [];
let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let selectedAnswer = null;
let timeLeft = 15;
let timerInterval = null;
let answered = false;
let currentCategory = "";

function startQuiz() {
    const params = new URLSearchParams(window.location.search);
    currentCategory = params.get("category") || "cpp";

    if (!questionBank[currentCategory]) {
        currentCategory = "cpp";
    }

    questions = questionBank[currentCategory];

    const title = document.getElementById("quiz-title");
    if (!title) return;

    title.textContent = getCategoryName(currentCategory);

    showQuestion();
}

function showQuestion() {
    clearInterval(timerInterval);

    selectedAnswer = null;
    answered = false;
    timeLeft = 15;

    const question = questions[currentQuestion];

    document.getElementById("question").textContent = question.q;

    document.getElementById("question-count").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("score-display").textContent =
        `Score: ${score}`;

    document.getElementById("progress-bar").style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    document.getElementById("timer").textContent = timeLeft;

    document.getElementById("feedback").textContent =
        "Choose your answer carefully.";

    document.getElementById("feedback").className = "";

    const optionsBox = document.getElementById("options");
    optionsBox.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "option-btn";
        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        button.addEventListener("click", () => selectAnswer(index));

        optionsBox.appendChild(button);
    });

    const nextButton = document.getElementById("next-btn");
    nextButton.disabled = true;
    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "Finish Quiz →"
            : "Next Question →";

    startTimer();
}

function startTimer() {
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeLeft--;

        document.getElementById("timer").textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timeUp();
        }
    }, 1000);
}

function selectAnswer(index) {
    if (answered) return;

    answered = true;
    selectedAnswer = index;

    clearInterval(timerInterval);

    const correctIndex = questions[currentQuestion].answer;
    const buttons = document.querySelectorAll(".option-btn");
    const feedback = document.getElementById("feedback");

    buttons.forEach((button, i) => {
        button.disabled = true;

        if (i === correctIndex) {
            button.classList.add("correct");
        }

        if (i === selectedAnswer && i !== correctIndex) {
            button.classList.add("wrong");
        }
    });

    if (selectedAnswer === correctIndex) {
        score += 10;
        correctAnswers++;

        feedback.textContent = "Correct answer! +10 points";
        feedback.className = "correct-text";
    } else {
        feedback.textContent =
            `Incorrect! Correct answer: ${questions[currentQuestion].options[correctIndex]}`;

        feedback.className = "wrong-text";
    }

    document.getElementById("score-display").textContent =
        `Score: ${score}`;

    document.getElementById("next-btn").disabled = false;
}

function timeUp() {
    if (answered) return;

    answered = true;

    const correctIndex = questions[currentQuestion].answer;
    const buttons = document.querySelectorAll(".option-btn");

    buttons.forEach((button, i) => {
        button.disabled = true;

        if (i === correctIndex) {
            button.classList.add("correct");
        }
    });

    const feedback = document.getElementById("feedback");
    feedback.textContent =
        `Time's up! Correct answer: ${questions[currentQuestion].options[correctIndex]}`;

    feedback.className = "wrong-text";

    document.getElementById("next-btn").disabled = false;
}

function nextQuestion() {
    if (!answered) return;

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    clearInterval(timerInterval);

    const attempt = {
        category: currentCategory,
        score: score,
        correct: correctAnswers,
        wrong: questions.length - correctAnswers,
        accuracy: Math.round((correctAnswers / questions.length) * 100),
        date: new Date().toISOString()
    };

    saveAttempt(attempt);

    window.location.href = "result.html";
}

// ========================================
// RESULT PAGE
// ========================================

function loadResult() {
    const scoreElement = document.getElementById("final-score");
    if (!scoreElement) return;

    const attempts = getAttempts();
    const latest = attempts[attempts.length - 1];

    if (!latest) {
        document.getElementById("result-category").textContent =
            "No quiz result found. Start a quiz first.";

        return;
    }

    scoreElement.textContent = latest.score;

    document.getElementById("result-category").textContent =
        getCategoryName(latest.category);

    document.getElementById("correct-count").textContent =
        latest.correct;

    document.getElementById("wrong-count").textContent =
        latest.wrong;

    document.getElementById("accuracy").textContent =
        `${latest.accuracy}%`;

    let message = "Keep practicing! You are improving.";

    if (latest.score === 100) {
        message = "Perfect score! You are a coding champion!";
    } else if (latest.score >= 70) {
        message = "Excellent work! Keep it up!";
    } else if (latest.score >= 40) {
        message = "Good effort! You can do even better!";
    }

    document.getElementById("result-message").textContent = message;
}

// ========================================
// LEADERBOARD PAGE
// ========================================

function loadLeaderboard() {
    const body = document.getElementById("leaderboard-body");
    if (!body) return;

    const attempts = getAttempts();

    attempts.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return new Date(b.date) - new Date(a.date);
    });

    body.innerHTML = "";

    document.getElementById("empty-leaderboard").style.display =
        attempts.length ? "none" : "block";

    attempts.forEach((attempt, index) => {
        const row = document.createElement("tr");

        const values = [
            `#${index + 1}`,
            getCategoryName(attempt.category),
            `${attempt.score}/100`,
            `${attempt.accuracy}%`,
            formatDate(attempt.date)
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        body.appendChild(row);
    });
}

// ========================================
// PROFILE PAGE
// ========================================

function loadProfile() {
    const historyBox = document.getElementById("profile-history");
    if (!historyBox) return;

    const attempts = getAttempts();

    const total = attempts.length;

    const best = total
        ? Math.max(...attempts.map(a => a.score))
        : 0;

    const average = total
        ? Math.round(
            attempts.reduce((sum, a) => sum + a.score, 0) / total
        )
        : 0;

    document.getElementById("total-attempts").textContent = total;
    document.getElementById("best-score").textContent = best;
    document.getElementById("average-score").textContent = average;

    document.getElementById("empty-profile").style.display =
        total ? "none" : "block";

    historyBox.innerHTML = "";

    attempts.slice().reverse().slice(0, 10).forEach(attempt => {
        const item = document.createElement("div");
        item.className = "activity-item";

        const info = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = getCategoryName(attempt.category);

        const date = document.createElement("small");
        date.textContent = formatDate(attempt.date);

        info.appendChild(title);
        info.appendChild(date);

        const result = document.createElement("span");
        result.className = "activity-score";
        result.textContent = `${attempt.score}/100`;

        item.appendChild(info);
        item.appendChild(result);

        historyBox.appendChild(item);
    });
}

// ========================================
// PAGE INITIALIZATION
// ========================================

document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("question")) {
        startQuiz();

        document.getElementById("next-btn")
            .addEventListener("click", nextQuestion);
    }

    loadResult();
    loadLeaderboard();
    loadProfile();
});
