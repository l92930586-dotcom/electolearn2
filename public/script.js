document.addEventListener('DOMContentLoaded', () => {
    // Vote Simulation Logic
    const simulateBtn = document.getElementById('simulateBtn');
    const barA = document.getElementById('barA');
    const barB = document.getElementById('barB');
    const valA = document.getElementById('valA');
    const valB = document.getElementById('valB');

    simulateBtn.addEventListener('click', () => {
        simulateBtn.disabled = true;
        simulateBtn.innerText = 'Counting...';
        
        let progress = 0;
        const targetA = Math.floor(Math.random() * 40) + 30; // 30-70%
        const targetB = 100 - targetA;

        const interval = setInterval(() => {
            progress += 2;
            const currentA = Math.min(progress * (targetA / 100), targetA);
            const currentB = Math.min(progress * (targetB / 100), targetB);

            barA.style.width = `${currentA}%`;
            barB.style.width = `${currentB}%`;
            valA.innerText = `${Math.round(currentA)}%`;
            valB.innerText = `${Math.round(currentB)}%`;

            if (progress >= 100) {
                clearInterval(interval);
                simulateBtn.innerText = 'Simulation Complete';
                setTimeout(() => {
                    simulateBtn.disabled = false;
                    simulateBtn.innerText = 'Run Simulation Again';
                }, 2000);
            }
        }, 30);
    });

    // Quiz Logic
    const quizData = [
        {
            question: "What is the first step in participating in an election?",
            options: ["Casting a ballot", "Voter registration", "Watching the news", "Running for office"],
            correct: 1
        },
        {
            question: "Is your vote secret?",
            options: ["Only in some places", "No, it's public record", "Yes, it's a fundamental right", "Only if you ask"],
            correct: 2
        },
        {
            question: "When are votes usually counted?",
            options: ["The week before", "Immediately after polls close", "Only if it's a tie", "Next morning"],
            correct: 1
        }
    ];

    let currentQuestion = 0;
    const questionEl = document.getElementById('question');
    const optionsEl = document.getElementById('options');
    const feedbackEl = document.getElementById('feedback');

    function loadQuestion() {
        feedbackEl.innerText = '';
        const q = quizData[currentQuestion];
        questionEl.innerText = q.question;
        optionsEl.innerHTML = '';
        
        q.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerText = opt;
            btn.onclick = () => checkAnswer(index);
            optionsEl.appendChild(btn);
        });
    }

    function checkAnswer(index) {
        const correct = quizData[currentQuestion].correct;
        const buttons = optionsEl.querySelectorAll('.option-btn');
        
        buttons.forEach(btn => btn.disabled = true);

        if (index === correct) {
            feedbackEl.innerText = 'Correct! Great job.';
            feedbackEl.className = 'feedback correct';
        } else {
            feedbackEl.innerText = `Incorrect. The correct answer was: ${quizData[currentQuestion].options[correct]}`;
            feedbackEl.className = 'feedback wrong';
        }

        setTimeout(() => {
            currentQuestion = (currentQuestion + 1) % quizData.length;
            loadQuestion();
        }, 2500);
    }

    loadQuestion();
});
