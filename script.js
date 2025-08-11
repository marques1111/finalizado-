// ==================== aleatorio.js ====================
const nomes = ["Laer", "Gaucho", "Vitor", "Davi", "Roger", "Joao", "Mateus"];

function aleatorio(lista) {
    const posicao = Math.floor(Math.random() * lista.length);
    return lista[posicao];
}

const nome = aleatorio(nomes);


const perguntas = [
    {
        enunciado: "Qual a importância da reciclagem para o meio ambiente?",
        alternativas: [
            {
                texto: "Reduz a quantidade de lixo nos aterros sanitários.",
                afirmacao: [
                    "Você entende que reciclar ajuda a diminuir o impacto ambiental.",
                    "Reconhece que a reciclagem é essencial para preservar recursos naturais."
                ],
                proxima: 1,
            },
            {
                texto: "Não é tão importante assim, pois o lixo vai acabar sendo tratado de alguma forma.",
                afirmacao: [
                    "Você acredita que o tratamento do lixo é suficiente sem reciclagem.",
                    "Tem uma visão mais tradicional sobre o manejo de resíduos."
                ],
                proxima: 1,
            },
        ]
    },
    {
        enunciado: "Quais atitudes você considera mais efetivas para economizar água em casa?",
        alternativas: [
            {
                texto: "Fechar a torneira enquanto escova os dentes e tomar banhos rápidos.",
                afirmacao: [
                    "Sabe que pequenas atitudes fazem grande diferença na economia de água.",
                    "Valoriza a conscientização para o uso racional dos recursos."
                ],
                proxima: 2,
            },
            {
                texto: "Usar a água normalmente, pois o abastecimento é constante e não é problema.",
                afirmacao: [
                    "Tem dificuldade em enxergar a necessidade da economia de água no dia a dia.",
                    "Acredita que o consumo pessoal não afeta o meio ambiente."
                ],
                proxima: 2,
            },
        ]
    },
    {
        enunciado: "Você já participou de alguma ação para plantar árvores ou conservar áreas verdes?",
        alternativas: [
            {
                texto: "Sim, acredito que é fundamental para combater as mudanças climáticas.",
                afirmacao: [
                    "Reconhece a importância do reflorestamento e da preservação do verde urbano.",
                    "Está engajado em práticas que beneficiam o meio ambiente."
                ],
                proxima: 3,
            },
            {
                texto: "Não, nunca participei, acho que outras pessoas deveriam fazer isso.",
                afirmacao: [
                    "Acredita que a responsabilidade ambiental não é pessoal.",
                    "Ainda não se envolveu em ações práticas para o meio ambiente."
                ],
                proxima: 3,
            },
        ]
    },
    {
        enunciado: "O que você acha sobre o uso de energia renovável em sua cidade?",
        alternativas: [
            {
                texto: "É o futuro e devemos incentivar mais projetos sustentáveis.",
                afirmacao: [
                    "Está atento às vantagens da energia limpa para o planeta.",
                    "Quer ver a tecnologia sustentável crescer para benefício geral."
                ],
                proxima: 4,
            },
            {
                texto: "É caro e complicado, prefiro a energia convencional mesmo.",
                afirmacao: [
                    "Tem receio quanto ao custo e à implementação de energias renováveis.",
                    "Prefere soluções tradicionais, mesmo com impacto ambiental."
                ],
                proxima: 4,
            },
        ]
    },
    {
        enunciado: "Como você acha que a tecnologia pode ajudar na proteção do meio ambiente?",
        alternativas: [
            {
                texto: "Criando sistemas para monitorar e reduzir poluição e desperdício.",
                afirmacao: [
                    "Acredita no potencial da inovação para resolver problemas ambientais.",
                    "Está aberto a novas tecnologias sustentáveis."
                ],
            },
            {
                texto: "Não vejo muita relação entre tecnologia e meio ambiente.",
                afirmacao: [
                    "Tem dúvidas sobre o impacto positivo da tecnologia na sustentabilidade.",
                    "Prefere métodos tradicionais para cuidar do planeta."
                ],
            },
        ]
    }
];



// ==================== script.js ====================
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");
const botaoJogarNovamente = document.querySelector(".novamente-btn");
const botaoIniciar = document.querySelector(".iniciar-btn");
const telaInicial = document.querySelector(".tela-inicial");

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

botaoIniciar.addEventListener('click', iniciaJogo);
botaoJogarNovamente.addEventListener("click", jogaNovamente);

function iniciaJogo() {
    atual = 0;
    historiaFinal = "";
    telaInicial.style.display = 'none';
    mostraPergunta();
}

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.innerHTML = "";
    mostraAlternativas();
}

function mostraAlternativas() {
    for (const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = aleatorio(opcaoSelecionada.afirmacao);
    historiaFinal += afirmacoes + " ";
    if (opcaoSelecionada.proxima !== undefined) {
        atual = opcaoSelecionada.proxima;
        mostraPergunta();
    } else {
        mostraResultado();
    }
}

function mostraResultado() {
    caixaPerguntas.textContent = `Em 2049, ${nome}`;
    textoResultado.textContent = historiaFinal.trim();
    caixaAlternativas.innerHTML = "";
    caixaResultado.classList.add("mostrar");
}

function jogaNovamente() {
    atual = 0;
    historiaFinal = "";
    caixaResultado.classList.remove("mostrar");
    mostraPergunta();
}

function substituiNome() {
    for (const pergunta of perguntas) {
        pergunta.enunciado = pergunta.enunciado.replace(/você/g, nome);
    }
}

substituiNome();
