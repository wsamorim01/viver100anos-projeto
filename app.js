const motivationMessages = [
    "Voce nao precisa mudar tudo hoje: escolha uma pequena acao que o seu eu futuro agradecera.",
    "A consistencia vale mais que a perfeicao. Continue, mesmo devagar.",
    "Seu corpo muda quando recebe cuidado repetido, nao quando recebe pressão.",
    "Descansar, alimentar-se bem e mover-se sao formas de respeito consigo mesmo.",
    "Um dia dificil nao apaga os dias em que voce cuidou de si.",
    "Progresso tambem e conseguir levantar, caminhar ou sorrir um pouco melhor.",
    "Procure apoio quando precisar. Pedir ajuda e uma demonstracao de coragem."
];

const motivationButton = document.getElementById("motivationButton");
const dailyQuote = document.getElementById("dailyQuote");

if (motivationButton && dailyQuote) {
    motivationButton.addEventListener("click", () => {
        const message = motivationMessages[Math.floor(Math.random() * motivationMessages.length)];
        dailyQuote.textContent = message;
    });
}

document.querySelectorAll("[data-affirmation]").forEach((button) => {
    button.addEventListener("click", () => {
        document.querySelectorAll("[data-affirmation]").forEach((item) => item.classList.remove("selected"));
        button.classList.add("selected");
        dailyQuote?.replaceChildren(document.createTextNode(button.dataset.affirmation));
    });
});

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

function addChatMessage(text, sender) {
    if (!chatMessages) return;
    const message = document.createElement("div");
    message.className = `message ${sender}`;
    message.textContent = text;
    chatMessages.appendChild(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getTherapyResponse(text) {
    const value = text.toLowerCase();

    if (/(suicid|matar|machucar|n[aã]o quero viver|me ferir)/.test(value)) {
        return "Sinto muito que voce esteja passando por isso. Isso precisa de apoio humano agora. Se estiver em perigo, ligue para o 192 ou procure o pronto-socorro. No Brasil, o CVV atende pelo 188. Fale tambem com alguem de confiança e nao fique sozinho.";
    }
    if (/(i[oó]ga|posi[cç][aã]o|postura|alongar|relaxamento)/.test(value)) {
        const yogaResponses = [
            "Uma boa postura para começar é a Pose da Montanha: fique em pé, pés firmes e joelhos suaves. Solte os ombros e observe três inspirações lentas. Ela ajuda a criar estabilidade e presença sem exigir flexibilidade.",
            "Experimente a Postura da Criança. Ajoelhe-se, sente os glúteos sobre os calcanhares e incline o tronco, apoiando a testa no chão, por até cinco respirações. É uma postura acolhedora para aliviar tensão nas costas.",
            "Para relaxar, tente Deitado com Pernas Elevadas: deite de costas e apoie as pernas em uma parede ou cadeira. Deixe os braços soltos por cinco minutos. Pare se houver formigamento, dor ou desconforto.",
            "Gato e Vaca é suave e fácil: em quatro apoios, arqueie as costas ao inspirar e arredonde ao expirar, por oito ciclos lentos. Isso mobiliza a coluna e ajuda a sincronizar movimento e respiração.",
            "Uma sequência curta pode unir a Pose da Montanha, Gato e Vaca e a Postura da Criança. Faça cada parte sem forçar a amplitude e volte à respiração normal se sentir tontura ou dor."
        ];
        return yogaResponses[Math.floor(Math.random() * yogaResponses.length)];
    }
    if (/(respira[cç][aã]o|respirar|guie|guiar)/.test(value)) {
        const breathingResponses = [
            "Vamos fazer uma pausa: inspire pelo nariz por 4 segundos, mantenha por 2 e expire pela boca por 6. Repita apenas 3 vezes. Se sentir tontura, volte a respirar naturalmente.",
            "Apoie os pés no chão e relaxe o maxilar. Inspire lentamente contando até 4 e expire contando até 6, sem prender o ar. Observe onde o corpo está mais rígido.",
            "Coloque uma mão no peito e outra na barriga. Faça uma inspiração suave pela barriga por 4 segundos e uma expiração longa por 6. Continue por um minuto, sem competir com sua respiração."
        ];
        return breathingResponses[Math.floor(Math.random() * breathingResponses.length)];
    }
    if (/(ansied|nervos|preocup|medo|p[aâ]nico)/.test(value)) {
        const anxietyResponses = [
            "Vamos reduzir o volume aos poucos: solte os ombros, apoie os pés no chão e expire por mais tempo que o tempo da inspiração, por cerca de um minuto. Depois, escolha apenas uma coisa pequena que você pode fazer agora.",
            "Quando a ansiedade ganha força, tente orientar os cinco sentidos: nomeie 3 coisas que vê, 2 que ouve e 1 sensação física. Isso pode ajudar a trazer a atenção para o momento presente.",
            "Você não precisa resolver tudo agora. Primeiro faça uma pausa segura, relaxando a mandíbula e respirando sem prender o ar. Em seguida, escreva o que está preocupando você e separe o urgente do que pode esperar."
        ];
        return anxietyResponses[Math.floor(Math.random() * anxietyResponses.length)];
    }
    if (/(triste|deprim|baixo|chatead|sozinh|chor)/.test(value)) {
        const sadnessResponses = [
            "O que voce sente merece acolhimento. Não precisa resolver tudo agora. Procure um lugar seguro, tome um pouco de água e pense em alguém em quem confie para conversar.",
            "Você não precisa esconder este peso para parecer bem. Que tal anotar em poucas palavras o que aconteceu hoje e o que você mais precisou sentir ou ouvir?",
            "Dias mais baixos podem apertar tudo ao redor. Faça apenas uma gentileza prática consigo: descansar um pouco, comer algo leve ou enviar uma mensagem a alguém próximo."
        ];
        return sadnessResponses[Math.floor(Math.random() * sadnessResponses.length)];
    }
    if (/(sono|dormir|acord)/.test(value)) {
        return "O sono melhora com horarios regulares, menos telas antes de dormir, ambiente escuro e uma rotina tranquila. Evite tentar compensar excesso com culpa. Como esta o seu sono ultimamente?";
    }
    if (/(exerc|caminh|moviment|força|academ)/.test(value)) {
        return "Movimento pode comecar pequeno: uma caminhada curta, alongamento ou rotina adaptada. Prefira progresso gradual e procure orientacao profissional diante de dor, lesao ou condicao cardiaca.";
    }
    if (/(comida|comer|aliment|dieta|nutri)/.test(value)) {
        return "Pense em variedade e regularidade, nao em perfeicao. Frutas, verduras, proteinas e grãos podem construir uma base mais equilibrada. Consulte um nutricionista para necessidades individuais.";
    }
    if (/(stress|estresse|cansad|exaust)/.test(value)) {
        const stressResponses = [
            "Quando o sistema fica sobrecarregado, diminuir exigências temporariamente pode ajudar. Identifique uma tarefa que pode esperar e reserve dez minutos para descansar.",
            "Liste apenas as três prioridades mais importantes do momento. Faça a menor delas primeiro e permita que o restante aguarde sem culpa.",
            "Cansaço não é sempre falta de esforço. Experimente parar uma tarefa por alguns minutos, respirar e observar se o corpo também precisa de água, comida ou descanso."
        ];
        return stressResponses[Math.floor(Math.random() * stressResponses.length)];
    }
    const generalResponses = [
        "Eu estou ouvindo. Que parte do que aconteceu hoje parece mais difícil neste momento?",
        "Antes de procurar uma solução, podemos entender o peso: o que está acontecendo e como isso está afetando seu corpo?",
        "Me conte o que você gostaria que estivesse diferente hoje. Podemos dividir isso em um próximo passo pequeno.",
        "Você não precisa explicar tudo em uma frase perfeita. Comece por uma sensação: o que você sente agora?"
    ];
    return generalResponses[Math.floor(Math.random() * generalResponses.length)];
}

if (chatForm && chatInput && chatMessages) {
    chatForm.addEventListener("submit", (event) => {
        event.preventEventDefault?.();
        event.preventDefault();
        const text = chatInput.value.trim();
        if (!text) return;
        addChatMessage(text, "user");
        chatInput.value = "";

        window.setTimeout(() => addChatMessage(getTherapyResponse(text), "bot"), 350);
    });
}

document.querySelectorAll("[data-chat-prompt]").forEach((button) => {
    button.addEventListener("click", () => {
        if (!chatInput || !chatForm) return;
        chatInput.value = button.dataset.chatPrompt;
        chatForm.requestSubmit();
        chatInput.focus();
    });
});

const copyPixButton = document.getElementById("copyPix");
const pixKey = document.getElementById("pixKey");
const copyStatus = document.getElementById("copyStatus");

if (copyPixButton && pixKey) {
    copyPixButton.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(pixKey.textContent.trim());
            if (copyStatus) copyStatus.textContent = "Chave Pix copiada.";
            copyPixButton.textContent = "Copiada";
        } catch (error) {
            if (copyStatus) copyStatus.textContent = "Selecione a chave para copiar.";
        }
    });
}
