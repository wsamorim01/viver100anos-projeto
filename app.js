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
    if (/(ansied|nervos|preocup|medo|p[aâ]nico)/.test(value)) {
        return "Vamos respirar juntos: relaxe os ombros, inspire por 4 segundos e expire por 6, por cerca de um minuto. Depois, nomeie uma coisa que voce pode controlar agora e escolha apenas o menor proximo passo.";
    }
    if (/(triste|deprim|baixo|chatead|sozinh|chor)/.test(value)) {
        return "O que voce sente merece acolhimento. Nao precisa resolver tudo agora. Beba agua, procure um ambiente seguro e contacte alguem em quem confie. O que aconteceu hoje que ficou mais pesado?";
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
        return "Quando o sistema fica sobrecarregado, diminuir exigencias temporariamente pode ajudar. Identifique uma tarefa que pode esperar e separe um intervalo curto para respirar, comer ou descansar.";
    }
    return "Eu estou ouvindo. Voce pode me contar o que esta acontecendo sem precisar resumir tudo em uma explicacao perfeita. Que parte parece mais dificil neste momento?";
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
