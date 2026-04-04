function initChat() {
    const chatForm = document.getElementById('chatForm');
    const messageInput = document.getElementById('messageInput');
    const messagesArea = document.getElementById('messagesArea');
    const sendBtn = document.getElementById('sendBtn');

    // Mărirea automată a textarea-ului
    messageInput.addEventListener('input', () => {
        messageInput.style.height = 'auto';
        messageInput.style.height = messageInput.scrollHeight + 'px';
        
        if (messageInput.value.trim() === '') {
            sendBtn.disabled = true;
        } else {
            sendBtn.disabled = false;
        }
    });

    // Trimitere prin apăsarea Enter (fără Shift)
    messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (messageInput.value.trim() !== '') {
                chatForm.dispatchEvent(new Event('submit'));
            }
        }
    });

    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = messageInput.value.trim();
        if (!text) return;

        // Adaugă mesajul utilizatorului
        addMessage(text, 'user-message');
        
        // Resetare bară de input
        messageInput.value = '';
        messageInput.style.height = 'auto';
        sendBtn.disabled = true;

        // Pornim status-ul fictiv de procesare
        showTypingIndicator();

        // Generăm un delay realistic pentru a simula delay-ul de server
        const delay = Math.random() * 800 + 700; // între 700ms și 1500ms
        setTimeout(() => {
            removeTypingIndicator();
            const responseText = generateDummyResponse(text);
            addMessage(responseText, 'bot-message', true); // true = activează Typing Effect
        }, delay);
    });

    function addMessage(text, typeClass, shouldType = false) {
        const wrapper = document.createElement('div');
        wrapper.className = `message ${typeClass}`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        
        // Înlocuim cu FontAwesome Icons conform preferințelor generale
        const icon = document.createElement('i');
        if (typeClass === 'bot-message') {
            icon.className = 'fa-solid fa-wand-magic-sparkles';
            icon.style.color = 'var(--brand-accent)';
        } else {
            icon.className = 'fa-solid fa-user';
            icon.style.color = 'var(--text-muted)';
        }
        avatar.appendChild(icon);

        const bubble = document.createElement('div');
        bubble.className = 'message-bubble';

        wrapper.appendChild(avatar);
        wrapper.appendChild(bubble);
        messagesArea.appendChild(wrapper);

        if (shouldType && typeClass === 'bot-message') {
            typeMessage(text, bubble);
        } else {
            bubble.textContent = text;
            scrollToBottom();
        }
    }

    // Efect vizual de scriere (Streaming Text Simulation)
    function typeMessage(text, bubbleElement) {
        let index = 0;
        let isCodeBlock = false;
        const speed = 15; // Viteza textului (miligrame)
        
        // Creează nod de text pur pentru siguranță
        const textNode = document.createTextNode('');
        bubbleElement.appendChild(textNode);
        
        function type() {
            if (index < text.length) {
                // Pentru a oferi senzația de bot viu, variem micro-milisecundele (viteza scrierii)
                let currentSpeed = speed + (Math.random() * 20); 
                
                // Excepții pentru punctuație, unde botul are un delay natural
                const char = text.charAt(index);
                if (char === '.' || char === '!' || char === '?') {
                    currentSpeed += 150; 
                }

                textNode.nodeValue += char;
                index++;
                scrollToBottom();
                setTimeout(type, currentSpeed);
            }
        }
        type();
    }

    function showTypingIndicator() {
        const wrapper = document.createElement('div');
        wrapper.className = 'message bot-message typing-wrap';
        wrapper.id = 'typingIndicator';

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles" style="color: #fff;"></i>';

        const bubble = document.createElement('div');
        bubble.className = 'message-bubble typing-indicator';

        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('div');
            dot.className = 'typing-dot';
            bubble.appendChild(dot);
        }

        wrapper.appendChild(avatar);
        wrapper.appendChild(bubble);
        messagesArea.appendChild(wrapper);
        scrollToBottom();
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) {
            indicator.remove();
        }
    }

    function scrollToBottom() {
        messagesArea.scrollTop = messagesArea.scrollHeight;
    }

    // Bază de date logică (Simulare Hard-Codată)
    function generateDummyResponse(userInput) {
        const lowerInput = userInput.toLowerCase();
        
        // Verificăm și modelul setat din Switcher! Diferențiem răspunsurile pe baza memoriei locale.
        const modelMode = localStorage.getItem('selectedModel') || 'smart';
        
        let reply = "Aceasta este o interfață demonstrativă a asistentului AI. Nu am acces online complet, dar pot să răspund la o serie de cuvinte cheie pentru a simula inteligența artificială.";

        // Reguli de răspunsuri pre-stabilite
        if (lowerInput.includes('salut') || lowerInput.includes('buna') || lowerInput.includes('hello')) {
            reply = "Salutare! Sunt asistentul tău virtual Spark AI. Cu ce te pot ajuta astăzi?";
        } else if (lowerInput.includes('cine esti') || lowerInput.includes('ce esti')) {
            reply = "Sunt o demonstrație funcțională de interfață UI avansată, construită exclusiv prin Vanilla JavaScript și CSS3, special dezvoltată pentru CoderDojo! Funcționez total offline, codat hard pe frontend.";
        } else if (lowerInput.includes('gluma') || lowerInput.includes('glumă') || lowerInput.includes('banc')) {
            reply = "De ce nu le place programatorilor natura? Pentru că are prea multe bug-uri. 😀 Iată alta: Câți programatori sunt necesari pentru a schimba un bec? Niciunul, e o problemă de hardware!";
        } else if (lowerInput.includes('api rest') || lowerInput.includes('rest api') || lowerInput.includes('api')) {
            reply = "REST API (Representational State Transfer) este un hub de reguli arhitecturale strict folosite pentru construirea serviciilor web inteligente. Funcționează bazat pe operaționalizări HTTP (GET - a lua date, POST - a trimite date, PUT - a edita). Reprezintă coloana vertebrală dintre Front-End-ul de utilizator și Back-End.";
        } else if (lowerInput.includes('coderdojo') || lowerInput.includes('dojo')) {
            reply = "CoderDojo este o rețea globală senzațională de cluburi de programare gratuite pentru tineri. Acesta e locul perfect unde viitorii arhitecți de software experimentează scrierea primului cod real!";
        } else if (lowerInput.length < 5) {
            reply = "Hmm, te rog să detaliezi mai mult afirmația ta!";
        }

        // Alterăm personalitatea botului în funcție de Modul selectat din panoul de Switcher (sus pe centrul platformei)
        if (modelMode === 'creative') {
            reply = "✨ Gândește-te puțin! " + reply + " Orice este posibil când ești deschis să inovezi pe această pânză digitală infinită.";
        } else if (modelMode === 'precise') {
            reply = "[Analiză de sistem]: " + reply.split('.')[0] + ". Flux finalizat.";
        } else if (modelMode === 'balanced') {
            reply = reply; // Rămâne plat
        }

        return reply;
    }
}
