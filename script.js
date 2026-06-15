let pontosSeguranca = 50;
let pontosReputacao = 50;

function atualizarStatus() {
    // Garante que os pontos fiquem entre 0 e 100
    pontosSeguranca = Math.max(0, Math.min(100, pontosSeguranca));
    pontosReputacao = Math.max(0, Math.min(100, pontosReputacao));

    document.getElementById('bar-seguranca').style.width = pontosSeguranca + '%';
    document.getElementById('bar-reputacao').style.width = pontosReputacao + '%';
}

function carregarCenario(idCenario) {
    const cenario = cenariosRPG[idCenario];
    if (!cenario) return;

    document.getElementById('fase-titulo').innerText = cenario.titulo;
    document.getElementById('fase-texto').innerText = cenario.texto;
    
    const opcoesContainer = document.getElementById('opcoes-container');
    opcoesContainer.innerHTML = ''; // Limpa as opções antigas
    
    const feedbackBox = document.getElementById('feedback-box');
    feedbackBox.classList.add('hidden'); // Esconde o feedback anterior

    cenario.opcoes.forEach(opcao => {
        const botao = document.createElement('button');
        botao.innerText = opcao.texto;
        
        botao.onclick = () => {
            // Se for botão de reset, reinicia o score
            if (opcao.impacto.reset) {
                pontosSeguranca = 50;
                pontosReputacao = 50;
                atualizarStatus();
                carregarCenario(opcao.proximo);
                return;
            }

            // Aplica os impactos da escolha
            pontosSeguranca += opcao.impacto.seguranca || 0;
            pontosReputacao += opcao.impacto.reputacao || 0;
            atualizarStatus();

            // Mostra o feedback educativo da resposta
            feedbackBox.innerText = opcao.feedback;
            feedbackBox.classList.remove('hidden');
            
            // Trava temporariamente os botões para leitura do feedback antes de avançar
            opcoesContainer.innerHTML = '';
            const botaoAvancar = document.createElement('button');
            botaoAvancar.innerText = "Continuar para o próximo desafio ➔";
            botaoAvancar.style.background = "#3b82f6";
            botaoAvancar.style.color = "#ffffff";
            botaoAvancar.onclick = () => carregarCenario(opcao.proximo);
            opcoesContainer.appendChild(botaoAvancar);
        };
        
        opcoesContainer.appendChild(botao);
    });
}

// Inicia o jogo assim que a página carrega
window.onload = () => {
    atualizarStatus();
    carregarCenario('inicio');
};