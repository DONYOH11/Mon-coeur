// --- CONFIGURATION ---
const SECRET_CODE = "Emery&Izzy"; 
const POEM_TEXT = [
    "Mon amour,",
    "Depuis que tu es entré dans ma vie,",
    "Chaque jour est une aventure,",
    "L'espoir d'être aimé à nouveau refait surface,",
    "Ton sourire est mon soleil,",
    "Ta voix est ma mélodie préférée,",
    "Une journée sans toi est pire que les quatres (4) saisons,",
    "Enfin je peux dire que j'ai trouvé l'amour vrai ,",
    "L'amour pur et sincère,",
    "Je voulais te dire à quel point je t'aime,",
    "Je crois en toi,",
    "Merci d'être toi,",
    "Merci de faire de moi une femme comblée et heureuse,",
    "Ta future femme Izzy. ❤️"
];

// ÉLÉMENTS DOM
const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const page3 = document.getElementById('page3');
const page4 = document.getElementById('page4');
const page5 = document.getElementById('page5');

// --- PAGE 1 ---
const introText = document.getElementById('introText');
const btnNext1 = document.getElementById('btnNext1');

introText.addEventListener('animationend', () => {
    btnNext1.classList.remove('hidden');
    btnNext1.classList.add('visible-btn');
});

btnNext1.addEventListener('click', () => {
    switchPage(page1, page2);
    const video = document.getElementById('mainVideo');
    video.play(); 
});

// --- PAGE 2 ---
const video = document.getElementById('mainVideo');
const btnSecret = document.getElementById('btnSecret');

video.addEventListener('ended', () => {
    btnSecret.classList.remove('hidden');
    btnSecret.classList.add('visible-btn');
});

btnSecret.addEventListener('click', () => {
    switchPage(page2, page3);
});

// --- PAGE 3 ---
const btnUnlock = document.getElementById('btnUnlock');
const secretInput = document.getElementById('secretInput');
const errorMsg = document.getElementById('errorMsg');

btnUnlock.addEventListener('click', checkCode);
secretInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') checkCode();
});

function checkCode() {
    if (secretInput.value.trim() === SECRET_CODE) {
        switchPage(page3, page4);
        setTimeout(startPoemAnimation, 1200);
    } else {
        errorMsg.classList.remove('hidden');
        secretInput.style.borderColor = "red";
        secretInput.animate([
            { transform: 'translateX(0)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(0)' }
        ], { duration: 300 });
    }
}

// --- PAGE 4 (Karaoke) ---
const poemContainer = document.getElementById('poemContainer');
const btnFinal = document.getElementById('btnFinal');

function startPoemAnimation() {
    poemContainer.innerHTML = ''; 
    
    POEM_TEXT.forEach((line) => {
        const p = document.createElement('div');
        p.classList.add('poem-line');
        p.textContent = line;
        poemContainer.appendChild(p);
    });

    const lines = document.querySelectorAll('.poem-line');
    let currentIndex = 0;
    const lineHeight = 70; 

    function updateKaraoke() {
        if (currentIndex < lines.length) {
            lines.forEach(l => l.classList.remove('active-line'));
            lines[currentIndex].classList.add('active-line');
            
            const offset = -(currentIndex * lineHeight);
            poemContainer.style.transform = `translateY(${offset}px)`;
            
            currentIndex++;
            setTimeout(updateKaraoke, 2800); 
        } else {
            btnFinal.classList.remove('hidden');
            btnFinal.classList.add('visible-btn');
        }
    }

    updateKaraoke();
}

btnFinal.addEventListener('click', () => {
    switchPage(page4, page5);
    startMatrixRain();
});

// --- PAGE 5 ---
function startMatrixRain() {
    const container = document.getElementById('finalTextContainer');
    const emojis = ["❤️", "💖", "😍", "🥰", "💕", "Izzy & Emery"];
    
    setInterval(() => {
        const el = document.createElement('div');
        el.classList.add('falling-text');
        el.style.left = Math.random() * 100 + 'vw';
        el.style.animationDuration = (Math.random() * 3 + 2) + 's'; 
        el.style.fontSize = (Math.random() * 20 + 20) + 'px';
        
        if (Math.random() > 0.5) {
            el.textContent = "Izzy & Emery";
            el.style.color = "#ffb703"; 
        } else {
            el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        }

        container.appendChild(el);

        setTimeout(() => {
            el.remove();
        }, 5000);
    }, 200);
}

// --- UTILITAIRE ---
function switchPage(from, to) {
    from.classList.remove('active-section');
    from.classList.add('hidden-section');
    
    setTimeout(() => {
        from.style.display = 'none';
        to.style.display = 'flex'; 
        to.classList.remove('hidden-section');
        to.classList.add('active-section');
    }, 1000);
}