const cenariosRPG = {
    inicio: {
        titulo: "Capítulo 1: Segurança da Informação - Missão 1",
        texto: "É sua primeira semana na empresa. Enquanto toma o seu café, você recebe uma mensagem urgente no chat corporativo de alguém dizendo ser do suporte de TI, alegando que sua conta será bloqueada em 10 minutos se você não confirmar sua senha atual através de um link enviado. O que você faz?",
        opcoes: [
            {
                texto: "Clica no link e digita a senha rapidamente. Afinal, você não pode ficar sem acesso no início do expediente.",
                feedback: "⚠️ Cuidado! O time de TI nunca solicita senhas por chat ou links suspeitos. Você acabou de cair em um ataque de phishing de credenciais.",
                impacto: { seguranca: -25, reputacao: -10 },
                proximo: "missao_2"
            },
            {
                texto: "Ignora a mensagem e deleta o chat. Se for importante, eles ligarão de novo.",
                feedback: "👍 Você se protegeu temporariamente, mas o invasor pode continuar tentando atacar seus colegas de equipe.",
                impacto: { seguranca: 0, reputacao: 5 },
                proximo: "missao_2"
            },
            {
                texto: "Não clica no link, desconfia da urgência e reporta a mensagem imediatamente para o time oficial de Cyber Security.",
                feedback: "🌟 Excelente! Você agiu como uma linha de defesa ativa. O time de segurança pôde bloquear o golpista para toda a empresa.",
                impacto: { seguranca: 20, reputacao: 20 },
                proximo: "missao_2"
            }
        ]
    },
    missao_2: {
        titulo: "Capítulo 1: Segurança da Informação - Missão 2",
        texto: "A caminho do almoço, você percebe que um colega de equipe se levantou apressado para ir a uma reunião e deixou o computador completamente desbloqueado, com a tela exibindo dados confidenciais de clientes. Qual sua atitude?",
        opcoes: [
            {
                texto: "Não faz nada. Mexer no computador alheio é invasão de privacidade e falta de ética.",
                feedback: "❌ Omitir-se também é um risco. Qualquer pessoa ou visitante mal-intencionado que passasse por ali teria acesso aos dados dos clientes.",
                impacto: { seguranca: -15, reputacao: 0 },
                proximo: "missao_3"
            },
            {
                texto: "Aproveita e envia uma mensagem engraçada no chat dele para brincar com o esquecimento e alertá-lo.",
                feedback: "⚠️ Embora o alerte, expor o erro do colega publicamente no chat pode prejudicar o clima e não resolve o perigo imediato se outra pessoa ver a tela.",
                impacto: { seguranca: -5, reputacao: -5 },
                proximo: "missao_3"
            },
            {
                texto: "Usa o atalho rápido do teclado (Windows + L) para bloquear a tela dele imediatamente e deixa um bilhete amigável avisando.",
                feedback: "🔒 Perfeito! Você garantiu o princípio da 'Mesa Limpa e Tela Bloqueada', protegendo a empresa e ajudando o colega de forma profissional.",
                impacto: { seguranca: 15, reputacao: 15 },
                proximo: "missao_3"
            }
        ]
    },
    missao_3: {
        titulo: "Capítulo 1: Segurança da Informação - Missão 3",
        texto: "O dia está corrido e um consultor terceirizado, que está arrumando a impressora ao lado da sua mesa, pede 'só um minutinho' do seu usuário e senha da rede para testar se o driver de impressão está autenticando corretamente. Como você reage?",
        opcoes: [
            {
                texto: "Como ele já está trabalhando dentro do escritório, você dita a senha para acelerar o processo.",
                feedback: "🚨 Erro grave! Credenciais são estritamente pessoais e intransferíveis. Se o consultor cometer um erro ou roubo de dados, a culpa legal será registrada no seu usuário.",
                impacto: { seguranca: -30, reputacao: -20 },
                proximo: "fim_capitulo"
            },
            {
                texto: "Diz que não pode passar, mas digita você mesmo a senha no notebook dele para ajudar sem que ele veja os caracteres.",
                feedback: "⚠️ Arriscado. Mesmo sem ele ver os caracteres, logar o seu usuário corporativo em uma máquina de terceiros que você não controla pode expor sua senha a keyloggers (softwares espiões).",
                impacto: { seguranca: -10, reputacao: 5 },
                proximo: "fim_capitulo"
            },
            {
                texto: "Recusa firmemente e orienta que ele abra um chamado ou use uma conta de testes específica do time de TI/Suporte.",
                feedback: "🛡️ Brilhante! Você manteve a integridade dos seus acessos e impediu uma quebra grave de conformidade e segurança.",
                impacto: { seguranca: 25, reputacao: 15 },
                proximo: "fim_capitulo"
            }
        ]
    },
    fim_capitulo: {
        titulo: "Capítulo 1 Concluído!",
        texto: "Parabéns! Você concluiu a Trilha de Segurança da Informação. Seu comportamento moldou o nível de proteção da organização.",
        opcoes: [
            {
                texto: "Reiniciar Treinamento",
                feedback: "",
                impacto: { reset: true },
                proximo: "inicio"
            }
        ]
    }
};