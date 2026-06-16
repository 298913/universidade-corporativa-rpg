const cenariosRPG = {
    // ==========================================
    // CAPÍTULO 1: SEGURANÇA DA INFORMAÇÃO
    // ==========================================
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
                feedback: "🌟 Excelente! Você agiu como uma linha de defesa activa. O time de segurança pôde bloquear o golpista para toda a empresa.",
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
                proximo: "fim_capitulo_1"
            },
            {
                texto: "Diz que não pode passar, mas digita você mesmo a senha no notebook dele para ajudar sem que ele veja os caracteres.",
                feedback: "⚠️ Arriscado. Mesmo sem ele ver os caracteres, logar o seu usuário corporativo em uma máquina de terceiros que você não controla pode expor sua senha a keyloggers (softwares espiões).",
                impacto: { seguranca: -10, reputacao: 5 },
                proximo: "fim_capitulo_1"
            },
            {
                texto: "Recusa firmemente e orienta que ele abra um chamado ou use uma conta de testes específica do time de TI/Suporte.",
                feedback: "🛡️ Brilhante! Você manteve a integridade dos seus acessos e impediu uma quebra grave de conformidade e segurança.",
                impacto: { seguranca: 25, reputacao: 15 },
                proximo: "fim_capitulo_1"
            }
        ]
    },
    fim_capitulo_1: {
        titulo: "Capítulo 1 Concluído com Sucesso!",
        texto: "Seu primeiro dia defendendo os dados da empresa terminou. Suas ações foram registradas nos servidores de Cyber Defense. Prepare-se, o próximo desafio envolve a cultura de Ética e Governança da empresa.",
        opcoes: [
            {
                texto: "Iniciar Capítulo 2: Compliance, Riscos e Governança ➔",
                feedback: "Carregando módulos de GRC...",
                impacto: {},
                proximo: "compliance_1"
            }
        ]
    },

    // ==========================================
    // CAPÍTULO 2: COMPLIANCE, RISCOS E GOVERNANÇA
    // ==========================================
    compliance_1: {
        titulo: "Capítulo 2: Compliance, Riscos e Governança - Missão 1",
        texto: "Sua área está prestes a fechar um grande contrato de renovação de softwares. O representante comercial do fornecedor envia para o seu endereço residencial um tablet de última geração com uma nota escrita: 'Um agradecimento pela nossa parceria de longa data'. O que as diretrizes de Compliance determinam?",
        opcoes: [
            {
                texto: "Aceitar o presente. Afinal, foi enviado para sua casa como pessoa física e não interfere em nada na sua avaliação técnica sobre o contrato.",
                feedback: "🚨 Conflito de Interesses! Aceitar presentes de alto valor de fornecedores em período de negociação viola frontalmente o Código de Ética e pode ser interpretado como suborno.",
                impacto: { seguranca: -10, reputacao: -30 },
                proximo: "compliance_2"
            },
            {
                texto: "Recusar educadamente o tablet, enviar um e-mail ao fornecedor explicando a política de brindes da empresa e notificar a área de Compliance.",
                feedback: "🌟 Perfeito! Você agiu com transparência absoluta. A integridade da tomada de decisão da empresa foi preservada.",
                impacto: { seguranca: 10, reputacao: 25 },
                proximo: "compliance_2"
            },
            {
                texto: "Ficar com o tablet, mas doá-lo para uma instituição de caridade ou sortear entre a equipe para mostrar que você não agiu por interesse próprio.",
                feedback: "⚠️ Embora a intenção pareça nobre, o recebimento do item de alto valor por si só já fere a governança. O correto é nunca aceitar o item.",
                impacto: { seguranca: 0, reputacao: -10 },
                proximo: "compliance_2"
            }
        ]
    },
    compliance_2: {
        titulo: "Capítulo 2: Compliance, Riscos e Governança - Missão 2",
        texto: "Durante uma análise de notas fiscais do departamento, você descobre indícios claros de que um colega muito querido (e que está na empresa há anos) está adulterando reembolsos de viagens para obter vantagens financeiras. Como você procede?",
        opcoes: [
            {
                texto: "Conversa com ele em particular, avisa que você descobriu e pede para ele parar antes que outra pessoa perceba.",
                feedback: "❌ Ineficaz e perigoso. Além de acobertar uma fraude financeira contra a organização, você se torna cúmplice por omissão corporativa.",
                impacto: { seguranca: -20, reputacao: -20 },
                proximo: "compliance_3"
            },
            {
                texto: "Não faz nada para não prejudicar o colega de trabalho, presumindo que a auditoria externa vai pegar o erro mais cedo ou mais tarde de qualquer forma.",
                feedback: "⚠️ A omissão aumenta o rombo financeiro e expõe a empresa a riscos regulatórios sérios. A cultura de Compliance depende de todos.",
                impacto: { seguranca: -15, reputacao: -10 },
                proximo: "compliance_3"
            },
            {
                texto: "Relata o fato detalhadamente através do Canal de Denúncias / Linha Ética oficial da empresa, guaranteeing o anonimato e a apuração justa.",
                feedback: "🛡️ Atitude correta! O Canal de Denúncias existe exatamente para proteger a empresa e os colaboradores, tratando os casos com sigilo e profissionalismo.",
                impacto: { seguranca: 20, reputacao: 30 },
                proximo: "compliance_3"
            }
        ]
    },
    compliance_3: {
        titulo: "Capítulo 2: Compliance, Riscos e Governança - Missão 3",
        texto: "Em um almoço de domingo com amigos de faculdade, alguém comenta sobre ações na Bolsa de Valores. Você se lembra de ter visto na intranet na sexta-feira que a sua empresa vai comprar uma grande concorrente amanhã de manhã – informação que ainda não foi publicada ao mercado. O que você faz?",
        opcoes: [
            {
                texto: "Muda discretamente de assunto. Você entende que informações confidenciais estratégicas não podem ser compartilhadas sob hipótese alguma.",
                feedback: "🌟 Excelente! Você seguiu as regras estritas de Insider Trading (Uso de Informações Privilegiadas), protegendo a empresa e a si mesmo de crimes financeiros.",
                impacto: { seguranca: 15, reputacao: 20 },
                proximo: "fim_capitulo_2"
            },
            {
                texto: "Comenta apenas de forma enigmática ('Se eu fosse você, comprava ações da nossa empresa amanhã bem cedo...') para ajudar o amigo sem contar o segredo inteiro.",
                feedback: "🚨 Prática ilegal! Dar dicas ou induzir negócios baseados em dados internos confidenciais configura vazamento de informação privilegiada e pode gerar demissão por justa causa e processos criminais.",
                impacto: { seguranca: -30, reputacao: -30 },
                proximo: "fim_capitulo_2"
            },
            {
                texto: "Conta os detalhes para o seu melhor amigo ali na mesa, mas faz ele prometer por juramento que não vai contar para ninguém e nem operar na Bolsa.",
                feedback: "🚨 Vazamento grave! A governança corporativa exige sigilo total. Uma vez que a informação sai do seu controle, o risco reputacional e o impacto no valor de mercado da companhia são gigantescos.",
                impacto: { seguranca: -25, reputacao: -25 },
                proximo: "fim_capitulo_2"
            }
        ]
    },
    fim_capitulo_2: {
        titulo: "Capítulo 2 Concluído com Sucesso!",
        texto: "Módulos de conformidade e integridade checados no sistema. O próximo passo do seu onboarding envolve a conexão humana, o respeito no ambiente de trabalho e o DNA cultural da empresa.",
        opcoes: [
            {
                texto: "Iniciar Capítulo 3: Recursos Humanos ➔",
                feedback: "Acessando diretrizes de Cultura e Pessoas...",
                impacto: {},
                proximo: "rh_1"
            }
        ]
    },

    // ==========================================
    // CAPÍTULO 3: RECURSOS HUMANOS
    // ==========================================
    rh_1: {
        titulo: "Capítulo 3: Recursos Humanos - Missão 1",
        texto: "O clima na sua equipe está um pouco tenso devido aos prazos apertados. Durante um alinhamento, um colega de equipe discorda de uma ideia sua e responde de maneira visivelmente grosseira e ríspida na frente de outros colaboradores. Como você reage?",
        opcoes: [
            {
                texto: "Responde à altura imediatamente para não demonstrar fraqueza perante a equipe e deixar claro que você não aceita desaforo.",
                feedback: "❌ Alerta de conflito! Responder com agressividade gera um ciclo destrutivo, quebra o clima organizacional e pode ser visto como má conduta profissional por ambas as partes.",
                impacto: { seguranca: 0, reputacao: -20 },
                proximo: "rh_2"
            },
            {
                texto: "Mantém a calma no momento, foca na resolução do problema técnico e, após a reunião, chama o colega para um feedback individual, aplicando a Comunicação Não-Violenta.",
                feedback: "🌟 Exemplo de inteligência emocional! Você desarmou o conflito de forma madura, manteve o respeito profissional e fortaleceu sua liderança e reputação.",
                impacto: { seguranca: 5, reputacao: 25 },
                proximo: "rh_2"
            },
            {
                texto: "Fica em silêncio, mas envia uma mensagem para o gestor dele reclamando na mesma hora, exigindo uma punição pública para o colega.",
                feedback: "⚠️ Embora você tenha o direito de reportar grosserias, tentar 'escalar' o problema imediatamente sem tentar um diálogo maduro antes pode saturar os canais de gestão por problemas interpessoais cotidianos.",
                impacto: { seguranca: 0, reputacao: -5 },
                proximo: "rh_2"
            }
        ]
    },
    rh_2: {
        titulo: "Capítulo 3: Recursos Humanos - Missão 2",
        texto: "Durante o período de avaliação para uma nova vaga de liderança na área, você ouve um gestor fazer comentários preconceituosos de forma 'descontraída' sobre o gênero ou orientação de um candidato muito qualificado, justificando que o perfil dele 'não se encaixaria na cultura agressiva da área'. O que você faz?",
        opcoes: [
            {
                texto: "Ri da piada para não criar um clima chato com o gestor, considerando que a decisão de contratação não é sua mesmo.",
                feedback: "🚨 Discriminação por omissão. Rir ou fingir que não ouviu discursos preconceituosos valida e perpetua ambientes tóxicos, ferindo gravemente a política de diversidade e inclusão da empresa.",
                impacto: { seguranca: -10, reputacao: -25 },
                proximo: "rh_3"
            },
            {
                texto: "Não concorda com a atitude, mas prefere não se envolver para evitar sofrer retaliações políticas dentro do departamento.",
                feedback: "⚠️ A neutralidade diante do preconceito enfraquece os pilares do RH. Ambientes inclusivos são construídos pela coragem moral de todos.",
                impacto: { seguranca: 0, reputacao: -10 },
                proximo: "rh_3"
            },
            {
                texto: "Se posiciona contra o comentário de maneira profissional e formaliza o ocorrido para o Business Partner (BP) de RH ou canal ético para garantir um processo justo.",
                feedback: "🛡️ Defensor da Cultura! Você garantiu o respeito aos direitos humanos e à meritocracia ativa dentro da companhia. Essa é a verdadeira governança de pessoas.",
                impacto: { seguranca: 10, reputacao: 30 },
                proximo: "rh_3"
            }
        ]
    },
    rh_3: {
        titulo: "Capítulo 3: Recursos Humanos - Missão 3",
        texto: "Frustrado com um atraso na aprovação do seu orçamento de viagem, você sente vontade de desabafar na sua rede social pessoal (LinkedIn ou Instagram). Você digita um texto criticando a burocracia excessiva e o 'engessamento' dos processos internos da empresa. Você clica em publicar?",
        opcoes: [
            {
                texto: "Sim. É sua rede social privada, você tem direito à liberdade de expressão e à sua opinião sincera sobre a sua rotina.",
                feedback: "🚨 Risco de imagem! Desabafos corporativos negativos públicos expõem processos internos da empresa, prejudicam a marca no mercado (Employer Branding) e quebram as políticas de uso de mídias digitais do RH.",
                impacto: { seguranca: -15, reputacao: -20 },
                proximo: "fim_jogo"
            },
            {
                texto: "Não publica. Você compreende que insatisfações internas devem ser resolvidas com os gestores, RH ou canais de feedback oficiais, e não na internet.",
                feedback: "🌟 Postura impecável. Você soube separar a esfera pública da privada e usou a maturidade profissional para resolver os gargalos organizacionais internamente.",
                impacto: { seguranca: 5, reputacao: 20 },
                proximo: "fim_jogo"
            },
            {
                texto: "Publica de forma indireta e anônima em fóruns de internet para continuar reclamando sem que ninguém consiga descobrir seu nome real.",
                feedback: "⚠️ Embora reduza o risco imediato de demissão, o foco na reclamação externa em vez da busca por soluções internas mantém a insatisfação e não ajuda a melhorar a governança da equipe.",
                impacto: { seguranca: -5, reputacao: 0 },
                proximo: "fim_jogo"
            }
        ]
    },
    fim_jogo: {
        titulo: "Treinamento Finalizado!",
        texto: "Excelente trabalho! Você cruzou com sucesso a Trilha de Segurança da Informação, Compliance e Recursos Humanos da nossa Universidade Corporativa. Seu perfil operacional está se consolidando de forma ética e protegida.",
        opcoes: [
            {
                texto: "Reiniciar Simulador (Voltar ao Início)",
                feedback: "Reiniciando histórico...",
                impacto: { reset: true },
                proximo: "inicio"
            }
        ]
    }
};
