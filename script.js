/* =========================================================
   SHOW DO FISICÃO - LÓGICA DO JOGO
   Tudo funciona localmente, sem servidor ou bibliotecas.
   ========================================================= */

const QUESTIONS = {
  /* Ordem orientada por dificuldade (Fácil → Médio → Difícil → Fisicão) */
  facil: [
    {
      q: "Um estudante realizou uma medição e encontrou o valor 0,005060 m. Considerando as regras dos algarismos significativos, assinale a alternativa correta:",
      a: [
        "A medida possui 4 algarismos significativos, pois os zeros à esquerda não são significativos, enquanto os zeros localizados entre ou após algarismos significativos podem ser.",
        "A medida possui 6 algarismos significativos, pois todos os zeros presentes no número devem ser considerados.",
        "A medida possui 3 algarismos significativos, pois somente os algarismos diferentes de zero são significativos.",
        "A medida possui 6 algarismos significativos, pois todos os zeros depois da vírgula são automaticamente significativos.",
        "A medida possui 2 algarismos significativos, pois os zeros nunca são considerados significativos."
      ],
      c: 0,
      e: "Zeros à esquerda (antes do primeiro algarismo diferente de zero) nunca são significativos. A partir do 5, todos os algarismos contam: 5, 0, 6, 0 — totalizando 4 algarismos significativos.",
      formula: "Zeros à esquerda: nunca significativos. Zeros entre ou após algarismos significativos: contam."
    },
    {
      q: "A primeira Lei de Newton para o Movimento, ou Lei da Inércia, tem como consequência que:",
      a: [
        "Se um determinado objeto se encontrar em equilíbrio, então nenhuma força atua sobre ele.",
        "Se um objeto estiver em movimento, ele está sob ação de uma força e, assim que essa força cessa, o movimento também cessa.",
        "Se a soma das forças que agem num objeto for nula, ele estará com velocidade constante ou parado em relação a um referencial inercial.",
        "Se um objeto se deslocar com velocidade constante, em nenhuma hipótese ele pode ser descrito como estando parado.",
        "Se um objeto estiver com velocidade constante em relação a um referencial inercial, a soma das forças que atuam sobre ele não é nula."
      ],
      c: 2,
      e: "A Lei da Inércia afirma que um corpo permanece em repouso ou em MRU quando a resultante das forças que agem sobre ele é nula — não que nenhuma força atue, mas sim que elas se cancelam.",
      formula: "1ª Lei de Newton: ΣF = 0 ⇒ velocidade constante (repouso ou MRU)"
    },
    {
      q: "Um elevador está subindo com velocidade constante. Dentro dele, uma pessoa está parada sobre uma balança. Em determinado momento, o elevador começa a acelerar para cima. Sobre as forças que atuam na pessoa e a indicação da balança, é correto afirmar que:",
      a: [
        "Durante todo o movimento, a força normal é igual ao peso, pois a pessoa permanece em contato com a balança.",
        "Quando o elevador acelera para cima, a força normal exercida pela balança sobre a pessoa é maior que seu peso, pois existe uma força resultante para cima.",
        "Quando o elevador acelera para cima, o peso da pessoa aumenta, enquanto a força normal permanece constante.",
        "A força normal é sempre maior que o peso em qualquer situação em que o elevador esteja subindo.",
        "Como a pessoa está parada em relação ao elevador, a força resultante sobre ela é necessariamente nula."
      ],
      c: 1,
      e: "Aplicando a 2ª Lei de Newton na pessoa: N − P = ma. Quando o elevador acelera para cima, N = P + ma > P, ou seja, a normal supera o peso.",
      formula: "2ª Lei de Newton (elevador acelerando para cima): N − P = m·a"
    },
    {
      q: "Um passageiro está dentro de um ônibus inicialmente parado. Quando o ônibus começa a acelerar rapidamente para frente, o passageiro tende a se deslocar para trás. Esse fenômeno está relacionado principalmente a qual Lei de Newton?",
      a: [
        "1ª Lei de Newton – Lei da inércia: o passageiro tende a manter seu estado de repouso em relação ao solo enquanto o ônibus acelera para a frente.",
        "2ª Lei de Newton - a aceleração do ônibus gera uma força horizontal para trás sobre o passageiro.",
        "3ª Lei de Newton – Ação e Reação: o ônibus empurra o passageiro para trás, e o passageiro empurra o ônibus para a frente.",
        "2ª Lei de Newton - como o ônibus acelera para a frente, o passageiro sofre uma força resultante na mesma direção da aceleração e, por isso, move-se para trás em relação ao ônibus.",
        "1ª Lei de Newton – Lei da Inércia: o passageiro é empurrado para trás porque a inércia produz uma força contrária ao movimento do ônibus."
      ],
      c: 0,
      e: "Pela inércia, o corpo do passageiro tende a manter seu estado de repouso enquanto o ônibus acelera para frente, causando a sensação de ser jogado para trás.",
      formula: "1ª Lei de Newton (Inércia): um corpo tende a manter seu estado de repouso ou MRU."
    },
    {
      q: "Durante um jogo no estádio do Mineirão, o professor Allanzin se emociona com o gol e começa a girar sua bandeira do time em movimento circular. Em 5 segundos, a bandeira completa 10 voltas. Qual é a frequência desse movimento?",
      a: ["0,5 Hz", "1 Hz", "2 Hz", "5 Hz", "10 Hz"],
      c: 2,
      e: "A frequência é o número de voltas dividido pelo tempo: f = n/t = 10/5 = 2 Hz.",
      formula: "Frequência: f = n° de voltas / tempo"
    }
  ],

  medio: [
    {
      q: "Um carro percorre uma reta com movimento uniformemente variado. Sua velocidade inicial é de 10 m/s, e ele adquire uma aceleração constante de 3 m/s². Após 5 segundos de movimento, assinale a alternativa que indica corretamente a velocidade alcançada e o espaço percorrido pelo carro, respectivamente:",
      a: ["25 m/s e 87,5 m", "15 m/s e 62,5 m", "40 m/s e 125 m", "30 m/s e 75 m", "25 m/s e 97,5 m"],
      c: 0,
      e: "v = v₀ + at = 10 + 3·5 = 25 m/s. s = v₀t + at²/2 = 10·5 + 3·25/2 = 50 + 37,5 = 87,5 m.",
      formula: "MRUV: v = v₀ + a·t ; s = v₀·t + (a·t²)/2"
    },
    {
      q: "Dois vetores perpendiculares, ū e v̄, possuem módulos de 6 unidades e 8 unidades, respectivamente. Determine o módulo do vetor resultante S̄ = ū + v̄.",
      a: ["6 unidades", "8 unidades", "10 unidades", "14 unidades", "-10 unidades"],
      c: 2,
      e: "Para vetores perpendiculares, o módulo da resultante é dado pelo teorema de Pitágoras: |S̄| = √(6² + 8²) = √100 = 10 unidades.",
      formula: "Vetores perpendiculares: |S̄| = √(u² + v²)"
    },
    {
      q: "Um carrossel gira uniformemente, efetuando uma rotação completa a cada 4,0 segundos, sua circunferência é de raio 2 m. De acordo com essas informações, determine a velocidade escalar de um dos cavalinhos. Considere π = 3.",
      a: ["2 m/s", "3 m/s", "5 m/s", "10 m/s", "12 m/s"],
      c: 1,
      e: "v = 2πR/T = 2·3·2/4 = 12/4 = 3 m/s.",
      formula: "Movimento circular: v = 2πR / T"
    },
    {
      q: "Um portão elétrico de massa 80 kg está ligado, por meio de um cabo de massa desprezível que passa por uma polia com massa também desprezível, a um contrapeso de massa desconhecida. O sistema é liberado e o contrapeso desce, fazendo com que o portão suba com aceleração de módulo 2 m/s². Desprezando o atrito e qualquer força exercida pelo motor, determine a massa do contrapeso. Considere g = 10 m/s².",
      a: ["60 kg", "90 kg", "80 kg", "100 kg", "120 kg"],
      c: 4,
      e: "No portão (sobe): T − Pportão = Mportão·a ⇒ T = 80·(10+2) = 960 N. No contrapeso (desce): m·g − T = m·a ⇒ m·(10−2) = 960 ⇒ m = 120 kg.",
      formula: "Máquina de Atwood: T = M(g+a) no corpo que sobe; m = T / (g−a) no corpo que desce"
    },
    {
      q: "Um estudante percorre o trajeto de sua casa até a escola. No primeiro trecho, ele percorre 1,2 km em 10 minutos. Em seguida, continua caminhando e percorre mais 600 m em 5 minutos. Considerando todo o percurso, determine a velocidade média do estudante em m/s.",
      a: ["1,5 m/s", "1,8 m/s", "2,0 m/s", "2,2 m/s", "2,5 m/s"],
      c: 2,
      e: "Distância total = 1200 + 600 = 1800 m. Tempo total = 15 min = 900 s. vm = 1800/900 = 2,0 m/s.",
      formula: "Velocidade média: vₘ = distância total / tempo total"
    }
  ],

  dificil: [
    {
      q: "Uma pedra é lançada verticalmente para cima, a partir do topo de um prédio de 20 m de altura, com velocidade inicial de 30 m/s. Considere g = 10 m/s² e despreze a resistência do ar. Qual é a altura máxima atingida pela pedra em relação ao solo?",
      a: ["45 m", "55 m", "60 m", "65 m", "70 m"],
      c: 3,
      e: "Altura acima do ponto de lançamento: h = v₀²/(2g) = 900/20 = 45 m. Somando os 20 m do prédio: 45 + 20 = 65 m em relação ao solo.",
      formula: "Lançamento vertical: h = v₀² / (2g)"
    },
    {
      q: "Um corpo é lançado verticalmente para cima, com uma velocidade inicial de 10 m/s. Dois décimos de segundos depois, outro corpo foi lançado do mesmo ponto com a mesma velocidade inicial. A aceleração da gravidade é de 10 m/s². Quando ocorrerá o encontro dos corpos? Desconsidere a resistência do ar.",
      a: [
        "A uma altura de 4,70 m acima do ponto de lançamento.",
        "A uma altura de 4,95 m acima do ponto de lançamento.",
        "Um décimo de segundo após o lançamento da segunda partícula.",
        "A uma altura de 4,85 m acima do ponto de lançamento.",
        "1,1 s após o lançamento da segunda partícula."
      ],
      c: 1,
      e: "Igualando as posições dos dois corpos, o encontro ocorre 0,9 s após o lançamento do segundo corpo (1,1 s após o primeiro), a uma altura y = 10·0,9 − 5·0,9² = 4,95 m acima do ponto de lançamento.",
      formula: "Lançamento vertical: y(t) = v₀t − g·t²/2 (igualar as posições dos dois corpos)"
    },
    {
      q: "Em uma superfície lisa um corpo X descreve uma trajetória circular de raio 50 cm, realizando uma volta completa a cada 2 s. Ao passar pelo ponto H, o corpo abandona a trajetória circular pela tangente, passando a se mover com velocidade constante. Após 4 s, X encontra-se no ponto P. No mesmo instante em que X sai da circunferência pelo ponto H, um corpo K, inicialmente em repouso e situado a 13,5 m do ponto P, começa a se mover com aceleração constante em direção a P. Sabendo que os corpos se encontram em P após X sair pela tangente, determine o valor aproximado da aceleração do corpo K somado da velocidade linear do corpo X. Considere π = 3.",
      a: ["3,20 m/s²", "3,18 m/s²", "3,25 m/s²", "3,19 m/s²", "3,29 m/s²"],
      c: 3,
      e: "Velocidade tangencial de X: v = 2πR/T = 2·3·0,5/2 = 1,5 m/s. Como X leva 4 s para ir de H a P, a distância HP = 1,5·4 = 6 m. K percorre 13,5 m em 4 s partindo do repouso: 13,5 = a·4²/2 ⇒ a = 1,6875 m/s². Somando: 1,6875 + 1,5 ≈ 3,19 m/s².",
      formula: "v = 2πR/T (MCU) ; Δs = a·t²/2 (repouso, aceleração constante)"
    },
    {
      q: "Um sistema é formado por três polias. A polia A, de raio 10 cm, está ligada à polia B, de raio 25 cm, por uma correia que não desliza. A polia B está presa ao mesmo eixo da polia C, de raio 15 cm. Assim, B e C possuem a mesma velocidade angular. A velocidade linear de um ponto localizado na borda da polia A é 6 m/s. Considerando π = 3, qual é a velocidade linear de um ponto localizado na borda da polia C?",
      a: ["2,4 m/s", "3,6 m/s", "4,0 m/s", "4,5 m/s", "6,0 m/s"],
      c: 1,
      e: "Como a correia não desliza, v_B = v_A = 6 m/s. ω_B = v_B/r_B = 6/0,25 = 24 rad/s. Como B e C compartilham o eixo, ω_C = 24 rad/s. Logo, v_C = ω_C·r_C = 24·0,15 = 3,6 m/s.",
      formula: "Correia sem deslizar: v_A = v_B. Mesmo eixo: ω_B = ω_C. v = ω·r"
    }
  ],

  fisicao: [
    {
      q: "Um motorista que atende a uma chamada de celular é levado à desatenção, aumentando a possibilidade de acidentes ocorrerem em razão do aumento de seu tempo de reação. Considere dois motoristas, o primeiro atento e o segundo utilizando o celular enquanto dirige. Eles aceleram seus carros inicialmente a 1,00 m/s². Em resposta a uma emergência, freiam com uma desaceleração igual a 5,00 m/s². O motorista atento aciona o freio à velocidade de 14,0 m/s, enquanto o desatento, em situação análoga, leva 1,0 segundo a mais para iniciar a frenagem. Que distância o motorista desatento percorre a mais do que o motorista atento, até a parada total dos carros?",
      a: ["2,90 m", "14,0 m", "14,5 m", "17,4 m", "37,0 m"],
      c: 3,
      e: "Motorista atento: freia a partir de 14 m/s com a = −5 m/s². Distância de frenagem: v² = v₀² + 2aΔs ⇒ 0 = 196 − 10Δs ⇒ Δs = 19,6 m. Motorista desatento: continua 1 s a mais acelerando (v = 14 + 1·1 = 15 m/s) e percorre mais 14,5 m nesse 1 s. Depois freia de 15 m/s: Δs = 22,5 m. Total extra ≈ (14,5 + 22,5) − 19,6 = 17,4 m.",
      formula: "MRUV: v² = v₀² + 2aΔs ; Δs = v₀t + (a t²)/2"
    }
  ]
};

/* Banco de perguntas reservas (3 questões). Usadas quando o jogador ativa o "Pulo Quântico". */
const RESERVE_QUESTIONS = [
  {
    q: "Um bloco de 5 kg está sobre uma superfície sem atrito. Uma força horizontal de 20 N é aplicada sobre ele. Qual será a aceleração do bloco?",
    a: ["2 m/s²", "4 m/s²", "5 m/s²", "6 m/s²", "10 m/s²"],
    c: 1,
    e: "Pela 2ª Lei de Newton, F = m·a. Assim, a = F/m = 20/5 = 4 m/s².",
    formula: "2ª Lei de Newton: F = m·a",
    difficulty: "medio"
  },
  {
    q: "O ciclista Allan decide descer o morro da avenida Independência. Ele parte do repouso e acelera uniformemente. Após percorrer 100 m, sua velocidade é de 20 m/s. Em seguida, ele mantém essa velocidade constante por 8 segundos e depois freia uniformemente até parar, percorrendo mais 40 m. Qual é a distância total percorrida pelo Allan em todo o trajeto?",
    a: ["100 m", "140 m", "180 m", "260 m", "300 m"],
    c: 4,
    e: "A distância total é a soma dos três trechos: 100 m + (20 m/s × 8 s) + 40 m = 100 + 160 + 40 = 300 m.",
    formula: "Distância total = Δs₁ + Δs₂ + Δs₃",
    difficulty: "medio"
  },
  {
    q: "Duas cidades, A e B, estão separadas por uma distância de 189 km. Às 8h, um carro parte da cidade A em direção à cidade B, deslocando-se com velocidade constante de 72 km/h. Ao mesmo tempo, um ônibus parte da cidade B em direção à cidade A, com velocidade constante de 54 km/h. Considerando que ambos os motoristas mantêm suas velocidades constantes, em que horário os dois veículos se encontrarão?",
    a: ["9h00", "9h15", "9h25", "9h30", "9h40"],
    c: 3,
    e: "A velocidade de aproximação é 72 + 54 = 126 km/h. O tempo até o encontro é 189 ÷ 126 = 1,5 h, ou 1 h 30 min. Partindo às 8h, eles se encontram às 9h30.",
    formula: "MRU: t = Δs / (v₁ + v₂)",
    difficulty: "dificil"
  }
];

const PRIZES = [100, 200, 300, 500, 1000, 2000, 3000, 5000, 10000, 20000, 50000, 100000, 200000, 500000, 1000000];

/* Plano fixo do jogo: 5 fáceis + 5 médias + 4 difíceis + 1 Fisicão = 15 perguntas. */
const GAME_PLAN = [
  ...QUESTIONS.facil.slice(0, 5).map(q => ({ ...q, difficulty: "facil" })),
  ...QUESTIONS.medio.slice(0, 5).map(q => ({ ...q, difficulty: "medio" })),
  ...QUESTIONS.dificil.slice(0, 4).map(q => ({ ...q, difficulty: "dificil" })),
  ...QUESTIONS.fisicao.slice(0, 1).map(q => ({ ...q, difficulty: "fisicao" }))
];

let questions = [];
let reservePool = [];
let current = 0;
let correctCount = 0;
let score = 0;
let helpUses = 3;
let skipUses = 3;
let answered = false;
let paused = false;
let audienceUsed = false;
let formulaUsed = false;

const $ = id => document.getElementById(id);
const screens = {
  start: $("startScreen"),
  game: $("gameScreen"),
  end: $("endScreen")
};

$("startBtn").addEventListener("click", startGame);
$("pauseBtn").addEventListener("click", togglePause);
$("resumeBtn").addEventListener("click", togglePause);
$("helpBtn").addEventListener("click", openHelp);
$("closeHelp").addEventListener("click", closeHelp);
$("nextBtn").addEventListener("click", nextQuestion);
$("audienceBtn").addEventListener("click", openAudience);
$("closeAudience").addEventListener("click", closeAudience);
$("formulaBtn").addEventListener("click", openFormula);
$("closeFormula").addEventListener("click", closeFormula);
$("skipBtn").addEventListener("click", useSkip);
$("restartBtn").addEventListener("click", () => {
  screens.end.classList.remove("active");
  screens.start.classList.add("active");
});

document.querySelectorAll(".help-options button").forEach(btn => {
  btn.addEventListener("click", () => useHelp(Number(btn.dataset.remove)));
});

function startGame() {
  questions = GAME_PLAN.map(q => ({ ...q }));
  reservePool = RESERVE_QUESTIONS.map(q => ({ ...q }));
  current = 0;
  correctCount = 0;
  score = 0;
  helpUses = 3;
  skipUses = 3;
  audienceUsed = false;
  formulaUsed = false;
  answered = false;
  paused = false;

  $("helpCount").textContent = helpUses;
  $("skipCount").textContent = skipUses;
  screens.start.classList.remove("active");
  screens.end.classList.remove("active");
  screens.game.classList.add("active");

  buildPrizeLadder();
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  closeHelp();
  closeAudience();
  closeFormula();
  $("explanation").classList.add("hidden");
  $("nextBtn").classList.add("hidden");
  $("helpBtn").disabled = helpUses <= 0;
  $("audienceBtn").disabled = audienceUsed;
  $("formulaBtn").disabled = formulaUsed;
  $("skipBtn").disabled = skipUses <= 0;

  const q = questions[current];
  const total = questions.length;
  const difficulty = q.difficulty || "facil";
  const labels = {
    facil: "FÁCIL",
    medio: "MÉDIO",
    dificil: "DIFÍCIL",
    fisicao: "PERGUNTA DO FISICÃO"
  };

  $("difficultyLabel").textContent = labels[difficulty];
  $("questionCounter").textContent = `Pergunta ${current + 1}/${total}`;
  $("questionNumber").textContent = `PERGUNTA ${current + 1}`;
  $("questionText").textContent = q.q;
  $("progressBar").style.width = `${((current + 1) / total) * 100}%`;

  renderAnswers(q);
  updatePrizeLadder();
}

function renderAnswers(q) {
  const letters = ["A", "B", "C", "D", "E"];
  $("answers").innerHTML = "";

  q.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.dataset.index = index;
    button.innerHTML = `<span class="answer-letter">${letters[index]}</span>${answer}`;
    button.addEventListener("click", () => answerQuestion(index));
    $("answers").appendChild(button);
  });
}

function answerQuestion(index) {
  if (answered || paused) return;
  answered = true;

  const q = questions[current];
  const buttons = [...document.querySelectorAll(".answer-btn")];
  buttons.forEach(btn => btn.disabled = true);

  if (index === q.c) {
    buttons[index].classList.add("correct");
    correctCount++;
    score += PRIZES[Math.min(current, PRIZES.length - 1)];
    showExplanation(true, q);
  } else {
    buttons[index].classList.add("wrong");
    buttons[q.c].classList.add("correct");
    showExplanation(false, q);
  }

  $("helpBtn").disabled = true;
  $("audienceBtn").disabled = true;
  $("formulaBtn").disabled = true;
  $("skipBtn").disabled = true;
  $("nextBtn").textContent = current === questions.length - 1 ? "Ver resultado" : "Próxima Pergunta →";
  $("nextBtn").classList.remove("hidden");
}

function showExplanation(correct, q) {
  $("explanation").innerHTML = correct
    ? `<strong>✓ Correto!</strong> ${q.e}`
    : `<strong>✕ Resposta incorreta.</strong> ${q.e}`;
  $("explanation").classList.remove("hidden");
}

function nextQuestion() {
  if (!answered) return;

  if (current >= questions.length - 1) {
    endGame("complete");
    return;
  }

  current++;
  renderQuestion();
}

/* Botão Pulo Quântico: substitui a pergunta atual por uma do banco de reservas (até 3 vezes). */
function useSkip() {
  if (answered || paused || skipUses <= 0) return;

  if (reservePool.length === 0) {
    // Sem reservas restantes: apenas avança sem responder
    skipUses--;
    $("skipCount").textContent = skipUses;
    $("skipBtn").disabled = skipUses <= 0;
    if (current >= questions.length - 1) {
      endGame("complete");
      return;
    }
    current++;
    renderQuestion();
    return;
  }

  // Substitui a pergunta atual por uma reserva
  const reserve = reservePool.shift();
  questions[current] = { ...reserve };
  skipUses--;
  $("skipCount").textContent = skipUses;
  $("skipBtn").disabled = skipUses <= 0;

  // Re-renderiza a nova pergunta no mesmo slot
  renderQuestion();
}

/* Cartas de Newton: elimina de 1 a 3 alternativas erradas. */
function openHelp() {
  if (answered || helpUses <= 0 || paused) return;
  $("helpModal").classList.remove("hidden");
}

function closeHelp() {
  $("helpModal").classList.add("hidden");
}

function useHelp(amount) {
  if (helpUses <= 0 || answered || paused) return;

  amount = Math.min(amount, helpUses);
  const q = questions[current];
  const wrongIndexes = q.a
    .map((_, i) => i)
    .filter(i => i !== q.c && !document.querySelector(`.answer-btn[data-index="${i}"]`).classList.contains("removed"));

  shuffle(wrongIndexes).slice(0, amount).forEach(i => {
    const btn = document.querySelector(`.answer-btn[data-index="${i}"]`);
    btn.classList.add("removed");
    btn.disabled = true;
  });

  helpUses -= amount;
  $("helpCount").textContent = helpUses;
  $("helpBtn").disabled = helpUses <= 0;
  closeHelp();
}

/* Plateia Fisicona: gera uma votação plausível, favorecendo a resposta correta. */
function openAudience() {
  if (answered || audienceUsed || paused) return;

  const q = questions[current];
  const percentages = generateAudienceVotes(q.c, q.a.length);
  const letters = ["A", "B", "C", "D", "E"];

  $("audienceResults").innerHTML = percentages.map((value, i) => `
    <div class="audience-row">
      <span class="audience-letter">${letters[i]}</span>
      <div class="audience-bar"><div class="audience-fill" style="width:${value}%"></div></div>
      <strong>${value}%</strong>
    </div>
  `).join("");

  audienceUsed = true;
  $("audienceBtn").disabled = true;
  $("audienceModal").classList.remove("hidden");
}

function closeAudience() {
  $("audienceModal").classList.add("hidden");
}

function generateAudienceVotes(correctIndex, count) {
  const raw = Array.from({ length: count }, () => Math.random() * 18 + 8);
  raw[correctIndex] += 25 + Math.random() * 20;
  const total = raw.reduce((a, b) => a + b, 0);
  const values = raw.map(v => Math.max(3, Math.round(v / total * 100)));
  let diff = 100 - values.reduce((a, b) => a + b, 0);
  while (diff !== 0) {
    const index = diff > 0 ? correctIndex : values.findIndex((v, i) => i !== correctIndex && v > 3);
    if (index === -1) break;
    values[index] += diff > 0 ? 1 : -1;
    diff += diff > 0 ? -1 : 1;
  }
  return values;
}

/* Fórmula de Bolso: mostra a fórmula relacionada à questão atual. */
function openFormula() {
  if (answered || formulaUsed || paused) return;

  const q = questions[current];
  $("formulaContent").textContent = q.formula || inferFormula(q);
  formulaUsed = true;
  $("formulaBtn").disabled = true;
  $("formulaModal").classList.remove("hidden");
}

function closeFormula() {
  $("formulaModal").classList.add("hidden");
}

function inferFormula(q) {
  const text = `${q.q} ${q.e}`.toLowerCase();
  if (text.includes("velocidade média") || text.includes("razão entre distância e tempo")) return "Velocidade média: vₘ = Δs/Δt";
  if (text.includes("força") && (text.includes("aceleração") || text.includes("unidade de medida da força"))) return "2ª Lei de Newton: F = m·a";
  if (text.includes("velocidade") && text.includes("aceleração")) return "v = v₀ + a·t";
  if (text.includes("velocidade da luz")) return "Velocidade da luz no vácuo: c ≈ 3·10⁸ m/s";
  if (text.includes("energia cinética")) return "Ec = (m·v²)/2";
  if (text.includes("energia potencial")) return "Ep = m·g·h";
  if (text.includes("energia potencial elástica") || text.includes("mola")) return "Ee = (k·x²)/2";
  if (text.includes("resistor") || text.includes("lei de ohm")) return "Lei de Ohm: U = R·i";
  if (text.includes("frequência")) return "f = 1/T";
  if (text.includes("trabalho")) return "W = F·d·cos(θ)";
  if (text.includes("pressão") || text.includes("gás ideal")) return "Gás ideal: P·V = n·R·T";
  if (text.includes("resistência equivalente")) return "Paralelo: 1/Rₑq = 1/R₁ + 1/R₂";
  if (text.includes("alcance horizontal")) return "Lançamento oblíquo: R = v₀²·sen(2θ)/g";
  if (text.includes("aceleração centrípeta")) return "a_c = v²/R";
  if (text.includes("queda livre") || text.includes("gravidade")) return "Queda livre: Δs = v₀t + (g·t²)/2";
  return "Fórmula de bolso: identifique as grandezas do enunciado e procure a relação física que liga os dados fornecidos.";
}

function togglePause() {
  if (!screens.game.classList.contains("active")) return;

  paused = !paused;
  $("pauseOverlay").classList.toggle("hidden", !paused);
  $("pauseBtn").textContent = paused ? "▶" : "Ⅱ";

  if (paused) {
    closeHelp();
    closeAudience();
    closeFormula();
  }
}

function endGame(reason) {
  screens.game.classList.remove("active");
  screens.end.classList.add("active");

  $("finalScore").textContent = score.toLocaleString("pt-BR");
  $("finalCorrect").textContent = correctCount;
  $("finalQuestions").textContent = questions.length;

  if (reason === "complete" && correctCount === questions.length) {
    $("resultIcon").textContent = "🏆";
    $("resultTitle").textContent = "Você é o Fisicão!";
    $("resultMessage").textContent = "Incrível! Você acertou todas as perguntas.";
  } else if (correctCount >= 11) {
    $("resultIcon").textContent = "🥇";
    $("resultTitle").textContent = "Excelente!";
    $("resultMessage").textContent = "Seu conhecimento de Física está voando alto!";
  } else if (correctCount >= 6) {
    $("resultIcon").textContent = "👏";
    $("resultTitle").textContent = "Bom trabalho!";
    $("resultMessage").textContent = "Você mandou bem. Continue estudando para subir ainda mais!";
  } else {
    $("resultIcon").textContent = "📚";
    $("resultTitle").textContent = "Quase lá!";
    $("resultMessage").textContent = "Revise os conteúdos e tente novamente. O próximo prêmio pode ser seu!";
  }
}

function buildPrizeLadder() {
  $("prizeLadder").innerHTML = PRIZES.slice().reverse().map((value, reversedIndex) => {
    const index = PRIZES.length - 1 - reversedIndex;
    return `<div class="prize-step" data-prize="${index}"><span>${index + 1}</span><strong>R$ ${value.toLocaleString("pt-BR")}</strong></div>`;
  }).join("");
}

function updatePrizeLadder() {
  document.querySelectorAll(".prize-step").forEach(step => {
    const p = Number(step.dataset.prize);
    step.classList.toggle("current", p === Math.min(current, PRIZES.length - 1));
    step.classList.toggle("safe", p === 4 || p === 9 || p === 14);
  });
}

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
