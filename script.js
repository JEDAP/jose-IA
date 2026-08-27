let missaoAtual = 1;
let pontos = 0;

const totalMissoes = 4;


// COMEÇAR

function iniciarMissao() {
    document.getElementById("missoes").scrollIntoView({
        behavior: "smooth"
    });
}


// RESPONDER

function responder(missao, correta) {

    const card = document.getElementById(`mission${missao}`);
    const feedback = document.getElementById(`feedback${missao}`);
    const botoes = card.querySelectorAll(".answers button");

    // Impede múltiplos cliques
    botoes.forEach(botao => {
        botao.disabled = true;
    });


    if (correta) {

        pontos++;

        feedback.textContent =
            "✅ Resposta correta! Você ganhou 1 ponto.";

        feedback.className = "feedback correct";

    } else {

        feedback.textContent =
            "❌ Resposta incorreta. Continue tentando nas próximas missões.";

        feedback.className = "feedback wrong";
    }


    feedback.style.display = "block";


    // Mostra botão de próxima missão

    if (missao < totalMissoes) {

        document.getElementById(`next${missao}`)
            .style.display = "block";

    } else {

        document.getElementById("finish")
            .style.display = "block";
    }


    atualizarProgresso();
}


// PRÓXIMA MISSÃO

function proximaMissao(numero) {

    document
        .getElementById(`mission${missaoAtual}`)
        .classList.remove("active");


    missaoAtual = numero;


    document
        .getElementById(`mission${missaoAtual}`)
        .classList.add("active");


    atualizarProgresso();

    document
        .getElementById("missoes")
        .scrollIntoView({
            behavior: "smooth"
        });
}


// PROGRESSO

function atualizarProgresso() {

    const porcentagem =
        ((missaoAtual - 1) / totalMissoes) * 100;


    document.getElementById("progress").style.width =
        `${porcentagem}%`;


    document.getElementById("progressText").textContent =
        `${missaoAtual - 1} / ${totalMissoes}`;
}


// FINALIZAR

function finalizarMissao() {

    document
        .getElementById(`mission${missaoAtual}`)
        .classList.remove("active");


    document.getElementById("quiz").style.display =
        "none";


    document.getElementById("resultado").style.display =
        "block";


    document.getElementById("progress").style.width =
        "100%";


    document.getElementById("progressText").textContent =
        `${totalMissoes} / ${totalMissoes}`;


    document.getElementById("score").textContent =
        `${pontos} / ${totalMissoes}`;


    const mensagem =
        document.getElementById("resultMessage");


    if (pontos === 4) {

        mensagem.textContent =
            "🏆 Perfeito! Você completou todas as missões com sucesso.";

    } else if (pontos >= 3) {

        mensagem.textContent =
            "🚀 Excelente trabalho! Você entende muito de IA.";

    } else if (pontos >= 2) {

        mensagem.textContent =
            "👏 Muito bem! Você já conhece conceitos importantes.";

    } else {

        mensagem.textContent =
            "📚 Continue estudando. A próxima missão será ainda melhor!";
    }


    document
        .getElementById("resultado")
        .scrollIntoView({
            behavior: "smooth"
        });
}


// REINICIAR

function reiniciar() {
    window.location.reload();
}


// INICIALIZAÇÃO

atualizarProgresso();
