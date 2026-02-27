
const quizData = [
    {
        pergunta: "1-Qual ano de fundação do Corinthians", 
        opcoes: { A: "1910", B: "1907", C: "1908", D: "1911" }, 
        resposta: "A" 
    },
    {
        pergunta: "2-Qual o Estádio do Corinthians",
        opcoes: { A: "Pacaembu", B: "Neo Quimica Arena", C: "Morumbi", D: "Maracana" },
        resposta: "B"
    },
    {
        pergunta: "3-Qual o ano do primeiro titulo mundial do Corinthians",
        opcoes: { A: "1999", B: "2003", C: "1990", D: "2000" },
        resposta: "D"
    },
    {
        pergunta: "4-Qual o ano do primeiro titulo libertadores do Corinthians",
        opcoes: { A: "2011", B: "2009", C: "20010", D: "2012" },
        resposta: "D"
    },
    {
        pergunta: "5-Jogador com mais jogos no Corinthians",
        opcoes: { A: "Cassio Ramos", B: "Ronaldo Giovaneli", C: "Wladimir", D: "Luizinho" },
        resposta: "C"
    },
    {
        pergunta: "6-Qual jogador do Corinthians, conhecido como “Rei do Passe”, também é o maior assistente da história do clube?",
        opcoes: { A: "Rivellino", B: "Marcelinho Carioca", C: "Casagrande", D: "Sócrates" },
        resposta: "B"
    },
    {
        pergunta: "7-Quem é o jogador com mais gols marcados em uma única edição do Campeonato Brasileiro pelo Corinthians, e quantos gols ele marcou?",
        opcoes: { A: "Cláudio", B: "Luizinho", C: "Ronaldo Fenomeno", D: "Marcelinho Carioca" },
        resposta: "C"
    },
    {
        pergunta: "8-Contra qual time o Sport Club Corinthians Paulista conquistou seu primeiro Campeonato Brasileiro em 1990?",
        opcoes: { A: "São Paulo", B: "Vasco", C: "Grêmio", D: "Atlético-MG" },
        resposta: "D"
    },
    {
        pergunta: "9-Quem é o maior artilheiro do Corinthians na história do Campeonato Brasileiro?",
        opcoes: { A: "Cláudio", B: "Sócrates", C: "Teleco", D: "Marcelinho Carioca" },
        resposta: "D"
    },
    {
        pergunta: "10-O Sport Club Corinthians Paulista recebeu esse nome em homenagem a qual clube estrangeiro que excursionava pelo Brasil em 1910?",
        opcoes: { A: "Sheffield FC", B: "Corinthians Casuals", C: "Corinthian FC", D: "Nottingham Forest" },
        resposta: "C"
    },
];

let perguntaAtual = 0;
let pontuacao = 0;


function carregarPergunta() {
    const q = quizData[perguntaAtual];
    document.querySelector(".pergunta").textContent = q.pergunta;
    document.getElementById("btnA").textContent = "A) " + q.opcoes.A;
    document.getElementById("btnB").textContent = "B) " + q.opcoes.B;
    document.getElementById("btnC").textContent = "C) " + q.opcoes.C;
    document.getElementById("btnD").textContent = "D) " + q.opcoes.D;
    document.getElementById("resultado").textContent = "";
}


function verificar(opcao) {
    const q = quizData[perguntaAtual];
    const resultado = document.getElementById("resultado");

    if (opcao === q.resposta) {
        resultado.textContent = "✅ Resposta correta!";
        resultado.style.color = "green";
        pontuacao++;
    } else {
        resultado.textContent = "❌ Resposta errada! Resposta certa: " + q.opcoes[q.resposta];
        resultado.style.color = "red";
    }

    perguntaAtual++;
    if (perguntaAtual < quizData.length) {
        setTimeout(carregarPergunta, 1500); 
    } else {
        setTimeout(() => {
            document.querySelector("main").innerHTML = `<h2>Fim do quiz!</h2><p>Você acertou ${pontuacao} de ${quizData.length}</p>`;
        }, 1500);
    }
    
}

carregarPergunta();