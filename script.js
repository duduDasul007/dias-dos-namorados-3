// ==================== CONTADOR DETALHADO ====================
function calculateTimeTogether() {
    const startDate = new Date('2025-05-16T00:00:00');
    const now = new Date();

    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();

    if (months < 0 || (months === 0 && days < 0)) {
        years--;
        months += 12;
    }
    if (days < 0) {
        const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += lastMonth.getDate();
        months--;
    }

    const diffTime = now - startDate;
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(totalDays / 7);
    const remainingDays = totalDays % 7;

    const hours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diffTime % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diffTime % (1000 * 60)) / 1000);

    const counterHTML = `
        <div class="time-together">
            <div class="time-unit"><span class="number">${years}</span><span class="label">anos</span></div>
            <div class="time-unit"><span class="number">${months}</span><span class="label">meses</span></div>
            <div class="time-unit"><span class="number">${weeks}</span><span class="label">semanas</span></div>
            <div class="time-unit"><span class="number">${remainingDays}</span><span class="label">dias</span></div>
            <div class="time-unit"><span class="number">${hours}</span><span class="label">horas</span></div>
            <div class="time-unit"><span class="number">${minutes}</span><span class="label">min</span></div>
            <div class="time-unit"><span class="number">${seconds}</span><span class="label">seg</span></div>
        </div>
    `;

    const counterElement = document.getElementById('counter');
    if (counterElement) counterElement.innerHTML = counterHTML;
}



// ==================== Corações ====================
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = ['❤️','💖','💗','💕'][Math.floor(Math.random()*4)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 30 + 25) + 'px';
    heart.style.opacity = Math.random() * 0.7 + 0.5;
    document.querySelector('.hearts').appendChild(heart);

    setTimeout(() => heart.remove(), 13000);
}

// ==================== Razões ====================
const reasons = [
    "Seu sorriso ilumina todos os meus dias",
    "O jeito carinhoso que você me trata",
    "Nosso primeiro beijo em 16 de maio de 2025",
    "Você ser minha paz no meio do caos",
    "A sintonia absurda que temos",
    "Como você me faz rir tanto",
    "Seu olhar quando está comigo",
    "Você me fazer sentir amado de verdade",
    "Nossas conversas que nunca acabam",
    "O fato de você ser minha pessoa favorita no mundo",
    "Como você me apoia em tudo",
    "Porque com você tudo fica mais bonito",
    "Seu cheiro que eu amo tanto",
    "A forma como você segura minha mão",
    "Seus beijos que me deixam sem ar",
    "Você me entender só com o olhar",
    "Sua paciência comigo",
    "O jeito que você diz meu nome",
    "Quando você me manda mensagem de bom dia",
    "Suas risadas são minha música favorita",
    "Você ser tão linda por dentro e por fora",
    "Como você me faz querer ser uma pessoa melhor",
    "Nossos planos para o futuro",
    "Quando dormimos no telefone",
    "Você me fazer sentir em casa",
    "Seu carinho quando eu tô triste",
    "A forma como você me beija meu corpinho",
    "Nossas festinhas juninas juntos",
    "Você ter aceitado meu pedido de namoro",
    "Como você fica linda de qualquer jeito",
    "Seus abraços que curam tudo",
    "Você me incentivar nos meus objetivos",
    "Nossas caminhadas de mãos dadas",
    "Quando você me manda fotos sua",
    "Seu jeito de me zoar de forma carinhosa",
    "Você ser minha companheira em tudo",
    "Como você fica fofinha quando está com sono",
    "Você me amar mesmo nos meus dias ruins",
    "Nossa conexão espiritual",
    "Você ser tão inteligente",
    "Seus cabelos que eu amo mexer",
    "O jeito que você dança comigo",
    "Você me fazer acreditar no amor",
    "Nossas maratonas de série juntos",
    "Quando você me fala que tem orgulho de mim",
    "Seu coração enorme e generoso",
    "Você me escolher todos os dias",
    "A forma como você cuida de mim",
    "Porque você é o meu lar",
    "Simplesmente por ser você"
];

function showRandomReason() {
    const display = document.getElementById('reason-display');
    if (display) {
        const random = reasons[Math.floor(Math.random() * reasons.length)];
        display.innerHTML = `<strong>"${random}"</strong>`;
    }
}

// ==================== TIMELINE ====================
function loadTimeline() {
    const timelineHTML = `
        <div class="timeline-item">
            <div class="date">16 de Maio 2025</div>
            <div class="content">
                <h3>Nosso Primeiro Beijo ❤️</h3>
                <p>Tudo começou neste dia. Nosso primeiro beijo, nosso primeiro contato... e o início de uma história linda.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">23 de Junho 2025</div>
            <div class="content">
                <h3>Descobri o que era amar de verdade</h3>
                <p>Meu coração mudou completamente. Pela primeira vez na vida, eu realmente entendi o significado de amar.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">Junho/Julho 2025</div>
            <div class="content">
                <h3>Nossa Primeira Festinha Junina</h3>
                <p>Vivemos momentos incríveis juntos no COC e no Med01. Muitos carinhos, beijinhos e risadas enquanto ainda estudávamos juntos.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">24 de Agosto 2025</div>
            <div class="content">
                <h3>Pedido de Namoro ❤️</h3>
                <p>Na tarde daquele domingo, no lago, eu te pedi em namoro. E você aceitou! O melhor "sim" da minha vida.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">4 de Outubro 2025</div>
            <div class="content">
                <h3>Pedido de Namoro Oficial aos Seus Pais</h3>
                <p>Fui à sua casa pedir sua mão aos seus pais. Estava nervoso, mas valeu muito a pena. Hoje tenho o carinho dos meus sogros.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">14 de Novembro 2025</div>
            <div class="content">
                <h3>Você conheceu minha família</h3>
                <p>Ensaiamos pra dançar juntos e você veio aqui conhecer minha família. Dia muito especial.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">5 de Dezembro 2025</div>
            <div class="content">
                <h3>Seu Aniversário de 18 anos 🎉</h3>
                <p>Um dia inesquecível. Dancei com você e celebrei ao lado da minha namorada maravilhosa.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">Fevereiro 2026</div>
            <div class="content">
                <h3>6 Meses de Namoro</h3>
                <p>Completamos 6 meses cheios de felicidade, superações e muito amor.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">Abril 2026</div>
            <div class="content">
                <h3>8 Meses + Meu Aniversário</h3>
                <p>Você veio comemorar meu aniversário. Foi um mês muito feliz para nós.</p>
            </div>
        </div>

        <div class="timeline-item">
            <div class="date">Hoje - Dia dos Namorados 2026</div>
            <div class="content">
                <h3>9 Meses e uma Declaração</h3>
                <p>Hoje, Dia dos Namorados, estamos aqui juntos. Quero te declarar todo o meu amor. Obrigado por fazer parte do meu mundo.</p>
            </div>
        </div>
    `;

    const timeline = document.getElementById('timeline');
    if (timeline) timeline.innerHTML = timelineHTML;
}

// ==================== ÁLBUM DE MEMÓRIAS - VERSÃO SIMPLES ====================
// ==================== ÁLBUM DE MEMÓRIAS - TESTE COM 2 FOTOS ====================

const memories = [
    { 
        src: "midia.fotos/WhatsApp Image 2026-06-07 at 21.04.13.jpeg", 
        caption: "Juntos em todas ocasiões", 
        date: "dia 6 de junho de 2026" 
    },
    { 
        src: "midia.fotos/WhatsApp Image 2026-06-07 at 21.13.40.jpeg", 
        caption: "Primeira vez que saimos", 
        date: "Junho 2025" 
    },
      { 
        src: "midia.fotos/WhatsApp Image 2026-06-07 at 21.13.41.jpeg", 
        caption: "Época do ano favorita de laura", 
        date: "Julho 2025" 
    },
      { 
        src: "midia.fotos/WhatsApp Image 2026-06-07 at 21.13.42 (1).jpeg", 
        caption: "Pois interclasse", 
        date: "Agosto 2025" 
    },
      { 
        src: "midia.fotos/WhatsApp Image 2026-06-07 at 21.13.43.jpeg", 
        caption: "Como e bom te fazer feliz ", 
        date: "Dezembro 2025" 
    },
      { 
        src: "midia.fotos/WhatsApp Image 2026-06-07 at 21.13.45.jpeg", 
        caption: "Nossa primeiro dia do ano juntos", 
        date: "Janeiro 2026" 
    },
      { 
        src: "midia.fotos/WhatsApp Image 2026-06-07 at 21.13.46 (1).jpeg", 
        caption: "Minha princesa", 
        date: "Dezembro 2025" 
    },
      { 
        src: "midia.fotos/WhatsApp Image 2026-06-07 at 21.13.47 (1).jpeg", 
        caption: "minha companheira", 
        date: "Dezembro 2025" 
    },  
    { 
        src: "midia.fotos/WhatsApp Image 2026-06-07 at 21.13.48 (2).jpeg", 
        caption: "Nossos passeios", 
        date: "Março 2025" 
    },
    { 
        src: "midia.fotos/WhatsApp Image 2026-06-07 at 21.13.45 (2).jpeg", 
        caption: "Sua festa de aniversário e tive a oportunidade de estar lá com você", 
        date: "Dezembro 2025" 
    },
     { 
        src: "midia.fotos/WhatsApp Image 2026-06-07 at 21.13.48 (3).jpeg", 
        caption: "Sua presença me completa", 
        date: "maio de 2026" 
    },
     { 
        src: "midia.fotos/WhatsApp Image 2026-06-07 at 21.13.49 (1).jpeg", 
          caption: "eu te amo", 
        date: "outubro 2025"
    },
];

function loadGallery() {
    const gallery = document.getElementById('gallery');
    if (!gallery) return;

    gallery.innerHTML = '';

    memories.forEach(photo => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${photo.src}" alt="${photo.caption}" style="width:100%; height:100%; object-fit:cover;">
            <div class="gallery-overlay">
                <p class="gallery-caption">${photo.caption}</p>
                <small>${photo.date}</small>
            </div>
        `;
        gallery.appendChild(item);
    });
}
// ==================== Inicialização ====================
document.addEventListener('DOMContentLoaded', () => {
    calculateTimeTogether();
    setInterval(calculateTimeTogether, 1000);

    setInterval(createHeart, 450);
    showRandomReason();
    loadTimeline();
    
    // Carrega o Álbum de Fotos
    loadGallery();
});

// ==================== QUIZ - JOGO DO NOSSO AMOR ====================

const quizQuestions = [
    {
        question: "Quando foi nosso primeiro beijo? ❤️",
        options: ["15 de Maio de 2025", "16 de Maio de 2025", "20 de Maio de 2025", "24 de Agosto de 2025"],
        correct: 1
    },
    {
        question: "Onde eu te pedi em namoro oficialmente?",
        options: ["No shopping", "No cinema", "No lago", "Na sua casa"],
        correct: 2
    },
    {
        question: "Qual foi o primeiro evento junino que vivemos juntos?",
        options: ["Só no COC", "Só no Med01", "Nos dois", "Nenhum"],
        correct: 2
    },
    {
        question: "Quando completamos 6 meses de namoro?",
        options: ["Janeiro 2026", "Fevereiro 2026", "Março 2026", "Abril 2026"],
        correct: 1
    },
    {
        question: "Qual música estamos ouvindo neste site?",
        options: ["Evidências", "Tudo Aconteceu", "Amor da Minha Vida", "Eu Te Amo Tanto"],
        correct: 1
    },
    {
        question: "Quando foi seu aniversário de 18 anos que eu comemorei com você?",
        options: ["5 de Dezembro 2025", "15 de Dezembro 2025", "20 de Dezembro 2025", "25 de Dezembro 2025"],
        correct: 0
    },
    {
        question: "O que eu mais amo em você?",
        options: ["Seu sorriso", "Seu jeito carinhoso", "Sua inteligência", "Todas as anteriores"],
        correct: 3
    },
    {
        question: "Quando eu fui pedir sua mão aos seus pais?",
        options: ["Agosto 2025", "Setembro 2025", "4 de Outubro 2025", "Novembro 2025"],
        correct: 2
    },
    {
        question: "Qual momento você conheceu minha família?",
        options: ["Junho 2025", "14 de Novembro 2025", "Dezembro 2025", "Janeiro 2026"],
        correct: 1
    },
    {
        question: "Qual é minha pessoa favorita no mundo inteiro?",
        options: ["Meu cachorro", "Você", "Minha mãe", "Meu melhor amigo"],
        correct: 1
    },
    {
        question: "Qual foi o dia que eu disse que descobri o que era amar de verdade?",
        options: ["16 de Maio 2025", "23 de Junho 2025", "24 de Agosto 2025", "5 de Dezembro 2025"],
        correct: 1
    },
    {
        question: "O que você transformou na minha vida?",
        options: ["Em diversão", "Em um mundo inteiro de felicidade", "Em paz", "Em aventura"],
        correct: 1
    },
    {
        question: "Qual é uma das razões que eu te amo?",
        options: ["Seu sorriso ilumina meus dias", "Você joga bem futebol", "Você dirige bem", "Você cozinha muito bem"],
        correct: 0
    },
    {
        question: "Qual data estamos celebrando agora?",
        options: ["Dia dos Namorados 2026", "Meu aniversário", "Seu aniversário", "Aniversário de 1 ano"],
        correct: 0
    },
    {
        question: "O que eu mais quero para o futuro?",
        options: ["Viajar muito", "Construir nossa vida juntos", "Ter muitos filhos", "Ficar rico"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const q = quizQuestions[currentQuestion];
    
    document.getElementById('question').innerHTML = `
        <strong>Pergunta ${currentQuestion + 1} de ${quizQuestions.length}</strong><br>
        ${q.question}
    `;

    const optionsContainer = document.getElementById('options');
    optionsContainer.innerHTML = '';

    q.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'quiz-option';
        button.textContent = option;
        button.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(button);
    });

    document.getElementById('next-btn').style.display = 'none';
}

function selectAnswer(selectedIndex) {
    const q = quizQuestions[currentQuestion];
    const allOptions = document.querySelectorAll('.quiz-option');

    allOptions.forEach((btn, index) => {
        btn.disabled = true;
        if (index === q.correct) {
            btn.style.background = '#22c55e';
            btn.style.color = 'white';
        }
        if (index === selectedIndex && index !== q.correct) {
            btn.style.background = '#ef4444';
            btn.style.color = 'white';
        }
    });

    if (selectedIndex === q.correct) {
        score++;
    }

    document.getElementById('next-btn').style.display = 'block';
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        loadQuestion();
    } else {
        showFinalResult();
    }
}

function showFinalResult() {
    const percentage = Math.round((score / quizQuestions.length) * 100);
    
    let message = '';
    if (percentage === 100) message = "💍 Você me conhece perfeitamente! Eu te amo demais!";
    else if (percentage >= 80) message = "❤️ Você me conhece muito bem! Sou muito sortudo por te ter.";
    else if (percentage >= 60) message = "😍 Quase lá! Mas o mais importante é que nos amamos.";
    else message = "💕 O importante não é acertar todas, mas sim estar comigo todos os dias ❤️";

    const container = document.getElementById('quiz-container');
    container.innerHTML = `
        <div class="quiz-result">
            <h3>Quiz Finalizado! 🎉</h3>
            <p>Você acertou <strong>${score} de ${quizQuestions.length}</strong> perguntas</p>
            <p class="score-percentage">${percentage}%</p>
            <p class="result-message">${message}</p>
            <button onclick="restartQuiz()" class="restart-btn">Jogar Novamente</button>
        </div>
    `;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    const container = document.getElementById('quiz-container');
    container.innerHTML = `
        <p id="question" class="quiz-question"></p>
        <div id="options" class="quiz-options"></div>
        <button id="next-btn" onclick="nextQuestion()" style="display:none;">Próxima pergunta</button>
    `;
    loadQuestion();
}

// Adicionar estilos do quiz no final do script (ou podemos colocar no CSS)
function addQuizStyles() {
    const style = document.createElement('style');
    style.innerHTML = `
        .quiz-option {
            display: block;
            width: 100%;
            padding: 16px;
            margin: 12px 0;
            background: #fff0f5;
            border: 2px solid #ffb6c1;
            border-radius: 12px;
            font-size: 1.1rem;
            cursor: pointer;
            transition: all 0.3s;
        }
        .quiz-option:hover {
            background: #ffe4e9;
            transform: translateX(8px);
        }
        .quiz-result {
            text-align: center;
            padding: 40px 20px;
        }
        .score-percentage {
            font-size: 4rem;
            font-weight: bold;
            color: #e11d8c;
            margin: 20px 0;
        }
        .restart-btn {
            background: #ff1493;
            color: white;
            border: none;
            padding: 16px 40px;
            font-size: 1.2rem;
            border-radius: 50px;
            cursor: pointer;
            margin-top: 20px;
        }
    `;
    document.head.appendChild(style);
}

// ==================== Inicialização (atualizada) ====================
document.addEventListener('DOMContentLoaded', () => {
    calculateTimeTogether();
    setInterval(calculateTimeTogether, 1000);

    setInterval(createHeart, 450);
    showRandomReason();
    loadTimeline();
    
    // Inicializa o Quiz
    addQuizStyles();
    loadQuestion();
});

