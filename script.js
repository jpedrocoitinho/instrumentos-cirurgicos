const filterButtons = document.querySelectorAll('[data-filter]');
const instrumentCards = document.querySelectorAll('.instrument-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    instrumentCards.forEach((card) => {
      card.hidden = filter !== 'Todos' && card.dataset.role !== filter;
    });
  });
});

const quizQuestions = [
  { question: 'O que tornou possíveis cirurgias mais longas no século XIX?', options: ['A anestesia', 'O aço inoxidável', 'A cirurgia robótica'], answer: 0, explanation: 'A anestesia controlou a dor e permitiu operações mais longas e cuidadosas.' },
  { question: 'Qual mudança facilitou a esterilização dos instrumentos?', options: ['Cabos de madeira', 'Superfícies metálicas lisas', 'Lâminas de pedra'], answer: 1, explanation: 'Metais lisos e resistentes ao calor são mais fáceis de limpar e esterilizar.' },
  { question: 'Qual instrumento permite observar o interior do corpo por pequenas incisões?', options: ['Endoscópio', 'Serra manual', 'Estetoscópio'], answer: 0, explanation: 'O endoscópio leva luz e imagem ao interior do corpo e é essencial na cirurgia minimamente invasiva.' },
  { question: 'Na cirurgia robótica, quem toma as decisões e controla os movimentos?', options: ['O robô sozinho', 'Um programa automático', 'O cirurgião'], answer: 2, explanation: 'O sistema robótico amplia a precisão, mas é controlado pelo cirurgião.' }
];

const quizStage = document.querySelector('.quiz-stage');
const quizQuestion = document.querySelector('.quiz-question');
const answers = document.querySelector('.answers');
const feedback = document.querySelector('.feedback');
const quizProgress = document.querySelector('.quiz-progress');
let currentQuestion = 0;
let score = 0;
let changingQuestion = false;

function renderQuestion() {
  const item = quizQuestions[currentQuestion];
  quizProgress.textContent = `PERGUNTA ${currentQuestion + 1} DE ${quizQuestions.length}`;
  quizQuestion.textContent = item.question;
  feedback.textContent = '';
  answers.innerHTML = '';
  item.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.innerHTML = `<span class="answer-text">${option}</span><span aria-hidden="true">→</span>`;
    button.addEventListener('click', () => selectAnswer(button, index));
    answers.appendChild(button);
  });
}

function selectAnswer(button, selectedIndex) {
  if (changingQuestion) return;
  changingQuestion = true;
  const item = quizQuestions[currentQuestion];
  const isCorrect = selectedIndex === item.answer;
  if (isCorrect) score += 1;
  button.classList.add(isCorrect ? 'correct' : 'wrong');
  button.lastElementChild.textContent = isCorrect ? '✓' : '×';
  feedback.textContent = `${isCorrect ? 'Correto!' : 'Quase!'} ${item.explanation}`;
  answers.querySelectorAll('button').forEach((itemButton) => { itemButton.disabled = true; });
  window.setTimeout(() => {
    quizStage.classList.add('quiz-leaving');
    window.setTimeout(() => {
      currentQuestion += 1;
      if (currentQuestion < quizQuestions.length) renderQuestion();
      else renderResult();
      quizStage.classList.remove('quiz-leaving');
      quizStage.classList.add('quiz-entering');
      requestAnimationFrame(() => requestAnimationFrame(() => quizStage.classList.remove('quiz-entering')));
      changingQuestion = false;
    }, 420);
  }, 1350);
}

function renderResult() {
  quizProgress.textContent = 'RESULTADO FINAL';
  quizQuestion.textContent = `Você acertou ${score} de ${quizQuestions.length}!`;
  answers.innerHTML = '<button class="restart-quiz">Refazer o quiz <span aria-hidden="true">↻</span></button>';
  feedback.textContent = score === quizQuestions.length ? 'Excelente! Você acompanhou toda a evolução dos instrumentos.' : 'Muito bem! Refaça o teste para revisar os momentos mais importantes.';
  answers.querySelector('button').addEventListener('click', () => {
    currentQuestion = 0;
    score = 0;
    renderQuestion();
  });
}

renderQuestion();

const timeline = document.querySelector('.timeline');

if (timeline) {
  let dragging = false;
  let startX = 0;
  let startScroll = 0;

  timeline.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragging = true;
    startX = event.clientX;
    startScroll = timeline.scrollLeft;
    timeline.classList.add('dragging');
    timeline.setPointerCapture(event.pointerId);
  });

  timeline.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    timeline.scrollLeft = startScroll - (event.clientX - startX) * 1.35;
  });

  const stopDragging = (event) => {
    if (!dragging) return;
    dragging = false;
    timeline.classList.remove('dragging');
    if (timeline.hasPointerCapture(event.pointerId)) timeline.releasePointerCapture(event.pointerId);
  };

  timeline.addEventListener('pointerup', stopDragging);
  timeline.addEventListener('pointercancel', stopDragging);
  timeline.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    timeline.scrollBy({ left: event.key === 'ArrowRight' ? 348 : -348, behavior: 'smooth' });
  });
}
