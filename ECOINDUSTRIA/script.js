
const questions = [
    {
        phase: 1,
        phaseName: "♻️ Separação de resíduos",
        emoji: "🧴",
        question: "Uma indústria utiliza garrafas plásticas em sua produção. Onde elas devem ser descartadas?",
        description: "Escolha a lixeira correta para esse material.",
        options: [
            "Lixeira azul",
            "Lixeira vermelha",
            "Lixeira verde",
            "Lixeira marrom"
        ],
        answer: 1,
        explanation: "Muito bem! A lixeira vermelha é destinada aos plásticos, conforme o padrão brasileiro de coleta seletiva."
    },
    {
        phase: 1,
        phaseName: "♻️ Separação de resíduos",
        emoji: "📄",
        question: "A fábrica acumulou muitas folhas de papel usadas. Qual é a atitude correta?",
        description: "Pense na melhor maneira de aproveitar esse material.",
        options: [
            "Queimar os papéis",
            "Jogar no lixo comum",
            "Encaminhar para reciclagem",
            "Descartar no rio"
        ],
        answer: 2,
        explanation: "Correto! A reciclagem do papel reduz o desperdício e ajuda a economizar recursos naturais."
    },
    {
        phase: 1,
        phaseName: "♻️ Separação de resíduos",
        emoji: "🛢️",
        question: "Uma máquina da indústria produziu óleo lubrificante usado. O que fazer?",
        description: "Esse resíduo exige atenção especial!",
        options: [
            "Jogar na pia",
            "Despejar no solo",
            "Misturar com alimentos",
            "Encaminhar para coleta especializada"
        ],
        answer: 3,
        explanation: "Excelente! Óleos usados precisam de armazenamento adequado e destinação especializada. Nunca devem ser jogados no solo ou na água."
    },
    {
        phase: 2,
        phaseName: "🌎 Combate à poluição",
        emoji: "💨",
        question: "A fábrica está liberando muita fumaça na atmosfera. Qual solução é mais adequada?",
        description: "Ajude a diminuir a poluição do ar.",
        options: [
            "Instalar filtros nas chaminés",
            "Aumentar a produção",
            "Ignorar a fumaça",
            "Retirar as árvores próximas"
        ],
        answer: 0,
        explanation: "Isso mesmo! Sistemas de controle e filtros adequados ajudam a reduzir a emissão de poluentes atmosféricos."
    },
    {
        phase: 2,
        phaseName: "🌎 Combate à poluição",
        emoji: "💧",
        question: "Uma indústria utiliza muita água durante a fabricação de seus produtos. O que ela pode fazer?",
        description: "Escolha uma solução sustentável.",
        options: [
            "Desperdiçar a água",
            "Reutilizar água nos processos quando possível",
            "Aumentar o consumo",
            "Jogar resíduos na rede de água"
        ],
        answer: 1,
        explanation: "Perfeito! O tratamento e o reúso de água em processos industriais reduzem a necessidade de captar novos recursos hídricos."
    },
    {
        phase: 2,
        phaseName: "🌎 Combate à poluição",
        emoji: "🔊",
        question: "Os equipamentos da fábrica produzem muito barulho. Qual medida ajuda a diminuir esse impacto?",
        description: "Pense também na saúde dos trabalhadores e da comunidade.",
        options: [
            "Deixar as máquinas ligadas à noite",
            "Aumentar o volume das máquinas",
            "Instalar isolamento acústico e fazer manutenção",
            "Ignorar o problema"
        ],
        answer: 2,
        explanation: "Muito bem! O isolamento acústico e a manutenção dos equipamentos ajudam a controlar a poluição sonora."
    },
    {
        phase: 3,
        phaseName: "🏭 Indústria sustentável",
        emoji: "☀️",
        question: "A indústria quer diminuir o uso de fontes de energia poluentes. Qual alternativa pode ajudar?",
        description: "Escolha uma fonte de energia renovável.",
        options: [
            "Carvão mineral",
            "Petróleo",
            "Diesel",
            "Energia solar"
        ],
        answer: 3,
        explanation: "Correto! A energia solar é renovável e pode ajudar a diminuir as emissões associadas ao consumo de energia."
    },
    {
        phase: 3,
        phaseName: "🏭 Indústria sustentável",
        emoji: "🌳",
        question: "A fábrica deseja se tornar referência em sustentabilidade. Qual atitude representa esse objetivo?",
        description: "Chegou o último desafio! Escolha com sabedoria.",
        options: [
            "Reduzir desperdícios, reciclar e controlar a poluição",
            "Produzir sem planejamento",
            "Descartar resíduos em rios",
            "Desperdiçar energia e água"
        ],
        answer: 0,
        explanation: "MISSÃO CUMPRIDA! Uma indústria sustentável busca reduzir impactos ambientais em todas as etapas de sua produção."
    }
];

let currentQuestion = 0;
let score = 0;
let lives = 3;
let streak = 0;
let correct = 0;
let wrong = 0;
let answered = false;

function startGame() {
    currentQuestion = 0;
    score = 0;
    lives = 3;
    streak = 0;
    correct = 0;
    wrong = 0;
    answered = false;

    document.getElementById("intro").classList.add("hidden");
    document.getElementById("resultScreen").classList.add("hidden");
    document.getElementById("gameScreen").classList.remove("hidden");

    updateStats();
    showQuestion();
}

function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    document.getElementById("levelBadge").textContent =
        "FASE 0" + q.phase;

    document.getElementById("phaseName").textContent =
        q.phaseName;

    document.getElementById("questionNumber").textContent =
        (currentQuestion + 1) + "/" + questions.length;

    document.getElementById("progressFill").style.width =
        (currentQuestion / questions.length * 100) + "%";

    document.getElementById("challengeTag").textContent =
        "DESAFIO " + (currentQuestion + 1);

    document.getElementById("questionEmoji").textContent =
        q.emoji;

    document.getElementById("question").textContent =
        q.question;

    document.getElementById("description").textContent =
        q.description;

    document.getElementById("feedback").classList.add("hidden");
    document.getElementById("nextButton").classList.add("hidden");

    const optionsContainer = document.getElementById("options");

    optionsContainer.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "option-button";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        optionsContainer.appendChild(button);
    });
}

function checkAnswer(selected) {
    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];

    const buttons = document.querySelectorAll(".option-button");
    const feedback = document.getElementById("feedback");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selected === q.answer) {

        correct++;
        streak++;

        const points = 100 + (streak - 1) * 20;

        score += points;

        buttons[selected].classList.add("correct");

        feedback.innerHTML =
            "✅ <strong>Resposta correta! +" + points +
            " pontos</strong><br>" + q.explanation;

        feedback.className = "feedback good";

    } else {

        wrong++;
        lives--;
        streak = 0;

        buttons[selected].classList.add("wrong");
        buttons[q.answer].classList.add("correct");

        feedback.innerHTML =
            "❌ <strong>Ops! Você perdeu uma vida.</strong><br>" +
            "A resposta correta era: <strong>" +
            q.options[q.answer] + "</strong>.<br>" +
            q.explanation;

        feedback.className = "feedback bad";
    }

    updateStats();

    feedback.classList.remove("hidden");

    const nextButton = document.getElementById("nextButton");

    nextButton.textContent =
        lives <= 0
        ? "VER RESULTADO 🏆"
        : currentQuestion === questions.length - 1
        ? "FINALIZAR MISSÃO 🏆"
        : "PRÓXIMO DESAFIO ➜";

    nextButton.classList.remove("hidden");

    if (lives <= 0) {
        document.getElementById("progressFill").style.width =
            ((currentQuestion + 1) / questions.length * 100) + "%";
    }
}

function nextQuestion() {

    if (lives <= 0 || currentQuestion === questions.length - 1) {
        showResult();
        return;
    }

    currentQuestion++;
    showQuestion();
}

function updateStats() {

    document.getElementById("score").textContent = score;

    document.getElementById("lives").textContent =
        "❤️".repeat(lives) + "🖤".repeat(3 - lives);

    document.getElementById("streak").textContent = streak;
}

function showResult() {

    document.getElementById("gameScreen").classList.add("hidden");

    document.getElementById("resultScreen").classList.remove("hidden");

    document.getElementById("progressFill").style.width = "100%";

    document.getElementById("finalScore").textContent = score;

    document.getElementById("correctAnswers").textContent = correct;

    document.getElementById("wrongAnswers").textContent = wrong;

    document.getElementById("finalLives").textContent = lives;

    let title;
    let message;
    let icon;
    let achievement;

    if (correct === 8) {

        title = "PERFEITO! 🏆";
        message = "Você dominou todos os desafios e mostrou que entende muito de sustentabilidade industrial!";
        icon = "🌎";
        achievement = "🏆 Lenda da Sustentabilidade";

    } else if (correct >= 6) {

        title = "MISSÃO CONCLUÍDA!";
        message = "Muito bem! Você conseguiu transformar a indústria em um ambiente mais sustentável!";
        icon = "🌱";
        achievement = "🥇 Guardião do Planeta";

    } else if (correct >= 4) {

        title = "BOA TENTATIVA!";
        message = "Você está no caminho certo! Continue aprendendo sobre o meio ambiente industrial.";
        icon = "🌿";
        achievement = "🌱 Aprendiz Sustentável";

    } else {

        title = "NÃO DESISTA!";
        message = "Sua indústria ainda precisa de melhorias. Aprenda com os desafios e tente novamente!";
        icon = "🏭";
        achievement = "♻️ Futuro Protetor do Planeta";
    }

    document.getElementById("resultTitle").textContent = title;

    document.getElementById("resultMessage").textContent = message;

    document.getElementById("resultIcon").textContent = icon;

    document.getElementById("achievement").textContent = achievement;

    document.getElementById("levelBadge").textContent = "MISSÃO FINALIZADA";
}
