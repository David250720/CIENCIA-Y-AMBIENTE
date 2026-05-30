// ==========================================
// DATA DEFINITIONS
// ==========================================

const TIMELINE_DATA = {
    origen: {
        badge: "Origen y Mito",
        title: "La Fundación del Cusco",
        period: "Siglo XII - XIII",
        description: "El nacimiento de la civilización inca se mezcla con hermosas leyendas. La más famosa es la de Manco Cápac y Mama Ocllo, quienes emergieron de las aguas sagradas del Lago Titicaca enviados por el Dios Sol (Inti) para fundar una gran capital en donde se hundiera su vara de oro. Esa tierra bendita fue el valle del Cusco.",
        highlight: "Manco Cápac clavó la vara de oro en el cerro Huanacauri, dando inicio al Cusco y al linaje imperial.",
        image: "https://images.unsplash.com/photo-1587547131116-a0655a526190?auto=format&fit=crop&w=800&q=80" // Cusco/Andes landscape
    },
    expansion: {
        badge: "El Gran Cambio",
        title: "Pachacútec: El Transformador",
        period: "1438 – 1471 d.C.",
        description: "Tras derrotar heroicamente a los invasores Chancas, el príncipe Cusi Yupanqui asumió el trono como Pachacútec ('El que cambia el rumbo de la tierra'). Él organizó el Tahuantinsuyo, dividiéndolo en 4 suyos, ordenó la edificación de majestuosos templos (como el Coricancha) y planificó la espectacular ciudadela de Machu Picchu.",
        highlight: "Bajo Pachacútec, los incas pasaron de ser un señorío local a convertirse en el imperio más grande de América.",
        image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=800&q=80" // Machu Picchu
    },
    apogeo: {
        badge: "Máxima Extensión",
        title: "El Imperio de los Cuatro Suyos",
        period: "1471 – 1527 d.C.",
        description: "Los sucesores de Pachacútec, Túpac Yupanqui (el gran navegante y conquistador) y Huayna Cápac, expandieron las fronteras del imperio desde el sur de Colombia hasta el centro de Chile y Argentina. Construyeron una red de caminos imperial de miles de kilómetros (Qhapaq Ñan) y establecieron centros administrativos clave.",
        highlight: "El Tahuantinsuyo albergó a más de 10 millones de personas de cientos de etnias distintas bajo un solo soberano.",
        image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80" // Peruvian Andes farming/terraces
    },
    caida: {
        badge: "El Fin de una Era",
        title: "Guerra Civil y Conquista",
        period: "1527 – 1572 d.C.",
        description: "La muerte de Huayna Cápac desató una devastadora guerra de sucesión entre sus hijos Huáscar y Atahualpa. En medio de esta debilidad interna llegaron los conquistadores españoles liderados por Francisco Pizarro en 1532. Capturaron y ejecutaron a Atahualpa en Cajamarca, marcando el colapso del imperio centralizado, a pesar de la valiente resistencia inca en Vilcabamba.",
        highlight: "Aunque el imperio cayó políticamente, el quechua, las tradiciones y la ingeniería inca sobreviven hasta hoy.",
        image: "https://images.unsplash.com/photo-1608976451610-d0966a4e320f?auto=format&fit=crop&w=800&q=80" // Old stones/colonial-inca wall in Cusco
    }
};

const VIDEOS_DATA = [
    {
        id: "868yJ0H2sK0",
        title: "¿Quiénes eran los incas? - Historia y Cultura",
        duration: "6:15 min"
    },
    {
        id: "kFwN87Hsp18",
        title: "El Imperio Inca en 10 minutos (Academia Play)",
        duration: "10:07 min"
    },
    {
        id: "d9SgN7S-V7k",
        title: "El Imperio de los Hijos del Sol - Tahuantinsuyo",
        duration: "12:45 min"
    },
    {
        id: "4gE4XzK-1-4",
        title: "Machu Picchu: La Maravilla de la Ingeniería Inca",
        duration: "5:20 min"
    }
];

const GLOSARIO_DATA = [
    { word: "Inti", translation: "Sol", meaning: "La deidad más importante de la religión oficial incaica. Considerado el padre protector del Sapa Inca y su imperio." },
    { word: "Killa", translation: "Luna", meaning: "Diosa de la luna y la feminidad, hermana y esposa del dios Inti. Asociada con la plata y los ciclos agrícolas." },
    { word: "Pachamama", translation: "Madre Tierra", meaning: "Deidad que representa la fertilidad de la tierra, la naturaleza y el sustento de la vida. Muy adorada en los Andes." },
    { word: "Chasqui", translation: "Mensajero", meaning: "Joven atleta que corría por el Qhapaq Ñan transmitiendo mensajes verbales u objetos a través de un sistema de postas." },
    { word: "Quipu", translation: "Nudo de contabilidad", meaning: "Herramienta de cuerdas de colores y nudos usada para registrar cantidades numéricas, censos y relatos históricos." },
    { word: "Tambo", translation: "Albergue / Depósito", meaning: "Estación de hospedaje al lado del Qhapaq Ñan que servía como almacén de alimentos y refugio para viajeros imperiales." },
    { word: "Sapa Inca", translation: "El Único Señor", meaning: "El gobernante supremo del Tahuantinsuyo, considerado hijo directo del Sol y poseedor de poder absoluto divino." },
    { word: "Ayni", translation: "Reciprocidad", meaning: "Principio de ayuda mutua familiar y comunitaria: 'Hoy por ti, mañana por mí'. Columna vertebral de la sociedad andina." },
    { word: "Minka", translation: "Trabajo Comunitario", meaning: "Trabajo colectivo voluntario en beneficio de toda la comunidad, como la construcción de puentes o andenes." },
    { word: "Suyo", translation: "Región / Sector", meaning: "Cada una de las cuatro grandes regiones geográficas en las que Pachacútec dividió el Tahuantinsuyo." },
    { word: "Chicha", translation: "Bebida Sagrada", meaning: "Bebida fermentada de maíz, crucial en rituales religiosos, festividades comunales e intercambios diplomáticos del Inca." },
    { word: "Pachacútec", translation: "Transformador del Mundo", meaning: "El noveno Inca que reconstruyó el Cusco, expandió el territorio y fundó el Tahuantinsuyo tras vencer a los Chancas." }
];

const QUIZ_QUESTIONS = [
    {
        question: "¿Cuál era la capital principal del Imperio Incaico, también conocida como el 'ombligo del mundo'?",
        options: [
            "Machu Picchu",
            "Cusco",
            "Quito",
            "Lima"
        ],
        correctIndex: 1,
        explanation: "Cusco (en quechua Qosqo) significa 'ombligo' o 'centro' del mundo. Era el corazón administrativo, político y religioso del vasto Tahuantinsuyo."
    },
    {
        question: "¿Qué sistema utilizaban los incas para registrar datos, censos e información contable mediante nudos y cuerdas?",
        options: [
            "Quipus",
            "Tocapus",
            "Andenes",
            "Chirimoyas"
        ],
        correctIndex: 0,
        explanation: "Los Quipus eran cuerdas de algodón o fibra de camélidos con nudos de colores que servían para llevar cuentas aritméticas y registros históricos."
    },
    {
        question: "¿Qué emperador inca derrotó a los Chancas, organizó el Tahuantinsuyo y mandó edificar Machu Picchu?",
        options: [
            "Manco Cápac",
            "Atahualpa",
            "Pachacútec",
            "Huayna Cápac"
        ],
        correctIndex: 2,
        explanation: "Pachacútec gobernó desde 1438. Fue el gran arquitecto, estratega y organizador militar que transformó el señorío del Cusco en un imperio."
    },
    {
        question: "¿Cómo se llamaban las ingeniosas terrazas de cultivo en las faldas de las montañas andinas?",
        options: [
            "Acueductos",
            "Chinampas",
            "Andenes",
            "Mitimaes"
        ],
        correctIndex: 2,
        explanation: "Los Andenes eran terrazas escalonadas que multiplicaban el área agrícola en terrenos empinados, regulaban el agua y prevenían desprendimientos de tierra."
    },
    {
        question: "¿Quiénes eran los veloces atletas encargados de correr por el Qhapaq Ñan para llevar noticias del imperio?",
        options: [
            "Amautas",
            "Chasquis",
            "Curacas",
            "Mitayos"
        ],
        correctIndex: 1,
        explanation: "Los Chasquis eran mensajeros oficiales de élite que recorrían los caminos imperiales de forma continua a través de relevos."
    },
    {
        question: "¿Cuál de estos conceptos andinos se resume en la frase: 'Hoy por ti, mañana por mí' (ayuda mutua)?",
        options: [
            "Ayni",
            "Minka",
            "Mita",
            "Suyo"
        ],
        correctIndex: 0,
        explanation: "El Ayni era el sistema de reciprocidad familiar: si alguien necesitaba ayuda para cosechar o construir su casa, los demás cooperaban sabiendo que recibirían la misma ayuda después."
    }
];

// ==========================================
// SOUND SYNTHESIZER (ANDEAN FLUTE / QUENA)
// ==========================================

let audioCtx = null;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

// Synthesize a flute-like tone (Quena / Zampoña)
function playFluteTone(freq, duration = 0.5, type = 'triangle') {
    try {
        initAudio();
        if (!audioCtx) return;

        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        const filterNode = audioCtx.createBiquadFilter();

        // Connect oscillator to filter, filter to gain, gain to destination
        osc.connect(filterNode);
        filterNode.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

        // Andean flute characteristic: slight breathy vibrato
        const vibrato = audioCtx.createOscillator();
        const vibratoGain = audioCtx.createGain();
        vibrato.frequency.value = 6; // 6Hz vibrato
        vibratoGain.gain.value = freq * 0.015; // frequency depth
        vibrato.connect(vibratoGain);
        vibratoGain.connect(osc.frequency);
        vibrato.start();

        // Configure Lowpass filter to soften the triangle wave and make it sound hollow like wood
        filterNode.type = 'lowpass';
        filterNode.frequency.setValueAtTime(freq * 2.5, audioCtx.currentTime);
        filterNode.Q.setValueAtTime(1, audioCtx.currentTime);

        // Sound envelope (breath attack and natural release)
        const now = audioCtx.currentTime;
        gainNode.gain.setValueAtTime(0, now);
        // Soft attack (mimicking wind instrument blow)
        gainNode.gain.linearRampToValueAtTime(0.3, now + 0.1);
        // Sustain & decay
        gainNode.gain.setValueAtTime(0.3, now + duration - 0.15);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.start(now);
        osc.stop(now + duration);
        vibrato.stop(now + duration);
    } catch (e) {
        console.warn("Audio Context blocked or not supported", e);
    }
}

// Play jingles for feedback
function playCorrectJingle() {
    const now = 0.15;
    // Pentatonic scale arpeggio (Typical Andean scale: La - Do - Re - Mi - Sol)
    setTimeout(() => playFluteTone(440, 0.25), 0);     // A4
    setTimeout(() => playFluteTone(523.25, 0.25), 150); // C5
    setTimeout(() => playFluteTone(587.33, 0.25), 300); // D5
    setTimeout(() => playFluteTone(659.25, 0.4), 450);  // E5
}

function playIncorrectJingle() {
    setTimeout(() => playFluteTone(349.23, 0.3), 0);   // F4 (low clash)
    setTimeout(() => playFluteTone(293.66, 0.6), 250);  // D4 (low sad note)
}

function playClickSound() {
    playFluteTone(523.25, 0.08, 'sine'); // Quick high E sound
}

// ==========================================
// INTERACTIVE MODULES LOGIC
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    // 1. Navbar scroll effect & mobile menu toggle
    const navbar = document.querySelector(".navbar");
    const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navLinks");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    if (navToggle) {
        navToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            playClickSound();
        });
    }

    // Close menu when clicking nav links on mobile
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            playClickSound();
        });
    });

    // 2. Timeline navigation
    const timelineTabs = document.querySelectorAll(".timeline-tab-btn");
    const timelineDisplay = document.getElementById("timelineDisplay");

    function renderTimeline(periodKey) {
        const data = TIMELINE_DATA[periodKey];
        if (!data) return;

        // Apply smooth transition effect by removing and re-adding content
        timelineDisplay.style.opacity = 0;
        timelineDisplay.style.transform = "translateY(15px)";

        setTimeout(() => {
            timelineDisplay.innerHTML = `
                <div class="timeline-content">
                    <div class="timeline-img-container">
                        <span class="timeline-badge">${data.badge}</span>
                        <img src="${data.image}" alt="${data.title}" class="timeline-img">
                    </div>
                    <div class="timeline-info">
                        <span class="timeline-period">${data.period}</span>
                        <h3>${data.title}</h3>
                        <p class="timeline-desc">${data.description}</p>
                        <div class="timeline-highlight-box">
                            <p>"${data.highlight}"</p>
                        </div>
                    </div>
                </div>
            `;
            timelineDisplay.style.opacity = 1;
            timelineDisplay.style.transform = "translateY(0)";
        }, 300);
    }

    timelineTabs.forEach(tab => {
        tab.addEventListener("click", (e) => {
            timelineTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            
            const key = tab.getAttribute("data-period");
            renderTimeline(key);
            
            // Play a specific note depending on period index for retro-flute interaction
            const index = Array.from(timelineTabs).indexOf(tab);
            const notes = [440, 493.88, 523.25, 587.33]; // A4, B4, C5, D5
            playFluteTone(notes[index] || 440, 0.3);
        });
    });

    // Initialize first timeline tab
    if (timelineTabs.length > 0) {
        renderTimeline("origen");
    }

    // 3. Video playlist management
    const videoItemsContainer = document.getElementById("videoPlaylist");
    const mainVideoIframe = document.getElementById("mainVideoIframe");

    function renderVideoPlaylist() {
        if (!videoItemsContainer) return;
        videoItemsContainer.innerHTML = "";
        
        VIDEOS_DATA.forEach((video, index) => {
            const videoItem = document.createElement("button");
            videoItem.className = `video-item ${index === 0 ? 'active' : ''}`;
            videoItem.innerHTML = `
                <div class="video-thumb-placeholder">
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
                <div class="video-item-info">
                    <span class="video-item-title">${video.title}</span>
                    <span class="video-item-duration">${video.duration}</span>
                </div>
            `;

            videoItem.addEventListener("click", () => {
                document.querySelectorAll(".video-item").forEach(item => item.classList.remove("active"));
                videoItem.classList.add("active");
                
                // Change iframe URL (embed)
                mainVideoIframe.src = `https://www.youtube.com/embed/${video.id}?autoplay=1`;
                
                // Play a pentatonic high chime
                playFluteTone(659.25, 0.15, 'sine');
            });

            videoItemsContainer.appendChild(videoItem);
        });
    }

    renderVideoPlaylist();

    // 4. Quechua Glossary
    const glossaryGrid = document.getElementById("glossaryGrid");
    const glossarySearchInput = document.getElementById("glossarySearch");

    function renderGlossary(filterText = "") {
        if (!glossaryGrid) return;
        glossaryGrid.innerHTML = "";

        const filtered = GLOSARIO_DATA.filter(item => 
            item.word.toLowerCase().includes(filterText.toLowerCase()) || 
            item.translation.toLowerCase().includes(filterText.toLowerCase()) ||
            item.meaning.toLowerCase().includes(filterText.toLowerCase())
        );

        if (filtered.length === 0) {
            glossaryGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">
                    No se encontraron términos para "${filterText}". ¡Prueba otra palabra!
                </div>
            `;
            return;
        }

        filtered.forEach(item => {
            const card = document.createElement("div");
            card.className = "glossary-card";
            card.innerHTML = `
                <div class="glossary-word-header">
                    <h4 class="glossary-word">${item.word}</h4>
                    <button class="glossary-pronounce-btn" title="Escuchar pronunciación">
                        <svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
                    </button>
                </div>
                <div class="glossary-translation">${item.translation}</div>
                <p class="glossary-meaning">${item.meaning}</p>
            `;

            // Pronounce button effect (uses synthesised pan flute tones corresponding to word length!)
            const pronounceBtn = card.querySelector(".glossary-pronounce-btn");
            pronounceBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                // We play 2-3 soft notes based on the Quechua word syllables to simulate flute speaking
                const wordLen = item.word.length;
                const freq1 = 440 + (wordLen * 15);
                const freq2 = freq1 * 1.2;
                
                playFluteTone(freq1, 0.25, 'sine');
                setTimeout(() => {
                    playFluteTone(freq2, 0.35, 'triangle');
                }, 150);
            });

            card.addEventListener("click", () => {
                pronounceBtn.click();
            });

            glossaryGrid.appendChild(card);
        });
    }

    if (glossarySearchInput) {
        glossarySearchInput.addEventListener("input", (e) => {
            renderGlossary(e.target.value);
        });
    }

    renderGlossary();

    // 5. Cuestionario / Evaluación (Reto Inca)
    let currentQuestionIdx = 0;
    let userScore = 0;
    let selectedOptionIdx = null;

    const quizSetupCard = document.getElementById("quizSetupCard");
    const quizActiveCard = document.getElementById("quizActiveCard");
    const quizResultCard = document.getElementById("quizResultCard");
    const studentNameInput = document.getElementById("studentName");
    const startQuizBtn = document.getElementById("startQuizBtn");

    const quizProgressText = document.getElementById("quizProgressText");
    const quizScoreBadge = document.getElementById("quizScoreBadge");
    const quizProgressBar = document.getElementById("quizProgressBar");
    
    const questionText = document.getElementById("questionText");
    const optionsContainer = document.getElementById("optionsContainer");
    const quizFeedback = document.getElementById("quizFeedback");
    const feedbackTitle = document.getElementById("feedbackTitle");
    const feedbackText = document.getElementById("feedbackText");
    const nextQuestionBtn = document.getElementById("nextQuestionBtn");

    const studentDiplomaName = document.getElementById("studentDiplomaName");
    const quizRankName = document.getElementById("quizRankName");
    const quizScoreSummary = document.getElementById("quizScoreSummary");
    const quizResultBadgeImg = document.getElementById("quizResultBadgeImg");
    const restartQuizBtn = document.getElementById("restartQuizBtn");

    // Start Quiz Button Click
    if (startQuizBtn) {
        startQuizBtn.addEventListener("click", () => {
            const name = studentNameInput.value.trim();
            if (!name) {
                alert("Por favor, ingresa tu nombre para registrar tu diploma al final.");
                return;
            }
            playClickSound();
            quizSetupCard.style.display = "none";
            quizActiveCard.style.display = "block";
            
            // Reset Quiz Stats
            currentQuestionIdx = 0;
            userScore = 0;
            
            loadQuestion();
        });
    }

    function loadQuestion() {
        selectedOptionIdx = null;
        quizFeedback.style.display = "none";
        nextQuestionBtn.style.display = "none";
        
        const q = QUIZ_QUESTIONS[currentQuestionIdx];
        
        // Progress Info
        quizProgressText.innerText = `Pregunta ${currentQuestionIdx + 1} de ${QUIZ_QUESTIONS.length}`;
        quizScoreBadge.innerText = `Puntos: ${userScore}/${QUIZ_QUESTIONS.length}`;
        
        // Update Progress Bar width
        const progressPercentage = ((currentQuestionIdx) / QUIZ_QUESTIONS.length) * 100;
        quizProgressBar.style.width = `${progressPercentage}%`;

        // Load Question Text
        questionText.innerText = q.question;

        // Load Options Buttons
        optionsContainer.innerHTML = "";
        q.options.forEach((opt, idx) => {
            const btn = document.createElement("button");
            btn.className = "option-btn";
            btn.innerHTML = `
                <span>${opt}</span>
                <span class="option-icon-indicator">${idx + 1}</span>
            `;
            
            btn.addEventListener("click", () => {
                if (selectedOptionIdx !== null) return; // Answer already submitted
                selectOption(idx, btn);
            });

            optionsContainer.appendChild(btn);
        });
    }

    function selectOption(optionIdx, buttonEl) {
        selectedOptionIdx = optionIdx;
        const q = QUIZ_QUESTIONS[currentQuestionIdx];
        const allOptionButtons = optionsContainer.querySelectorAll(".option-btn");
        
        // Disable all buttons to freeze choice
        allOptionButtons.forEach(btn => btn.disabled = true);
        
        if (optionIdx === q.correctIndex) {
            // Correct Answer!
            userScore++;
            buttonEl.classList.add("correct");
            
            feedbackTitle.innerHTML = `<span style="color:#8cebb2;">¡Correcto! ¡Excelente trabajo!</span>`;
            playCorrectJingle();
        } else {
            // Incorrect Answer
            buttonEl.classList.add("incorrect");
            // Highlight the correct one
            allOptionButtons[q.correctIndex].classList.add("correct");
            
            feedbackTitle.innerHTML = `<span style="color:#ffaa7a;">Incorrecto</span>`;
            playIncorrectJingle();
        }

        // Show educational explanation
        feedbackText.innerText = q.explanation;
        quizFeedback.style.display = "block";
        
        // Update score display in real-time
        quizScoreBadge.innerText = `Puntos: ${userScore}/${QUIZ_QUESTIONS.length}`;

        // Show the "Next" button
        nextQuestionBtn.style.display = "inline-flex";
    }

    if (nextQuestionBtn) {
        nextQuestionBtn.addEventListener("click", () => {
            playClickSound();
            currentQuestionIdx++;
            
            if (currentQuestionIdx < QUIZ_QUESTIONS.length) {
                loadQuestion();
            } else {
                showResults();
            }
        });
    }

    function showResults() {
        quizActiveCard.style.display = "none";
        quizResultCard.style.display = "block";
        
        // Set diploma name
        const studentName = studentNameInput.value.trim() || "Estudiante";
        studentDiplomaName.innerText = studentName;
        
        // Set Score Text
        quizScoreSummary.innerHTML = `Completaste las <span>${QUIZ_QUESTIONS.length}</span> preguntas del reto, respondiendo correctamente <span>${userScore}</span>.`;
        
        // Determine Rank
        let rank = "";
        let badgeIcon = "";
        let finalJingle = () => {};

        // Calculate score percentage
        const pct = (userScore / QUIZ_QUESTIONS.length) * 100;

        if (pct === 100) {
            rank = "Amauta (Gran Sabio)";
            badgeIcon = `
                <svg viewBox="0 0 24 24">
                    <!-- Majestic Sun Disc for Amauta -->
                    <circle cx="12" cy="12" r="6"/>
                    <path d="M12 2l2 4 4 1-3 3.5 1.5 4.5-4.5-2-4.5 2 1.5-4.5-3-3.5 4-1z"/>
                    <path d="M12 0v2M12 22v2M0 12h2M22 12h2M5 5l1.5 1.5M17.5 17.5l1.5 1.5M5 19l1.5-1.5M17.5 6.5l1.5-1.5"/>
                </svg>
            `;
            finalJingle = () => {
                setTimeout(() => playFluteTone(440, 0.15), 0);
                setTimeout(() => playFluteTone(523.25, 0.15), 150);
                setTimeout(() => playFluteTone(587.33, 0.15), 300);
                setTimeout(() => playFluteTone(659.25, 0.15), 450);
                setTimeout(() => playFluteTone(783.99, 0.15), 600); // G5
                setTimeout(() => playFluteTone(880, 0.6, 'triangle'), 750);   // A5 peak
            };
        } else if (pct >= 60) {
            rank = "Guerrero Inca (Aucaruna)";
            badgeIcon = `
                <svg viewBox="0 0 24 24">
                    <!-- Spear and shield layout -->
                    <path d="M12 2L2 22h20L12 2zm0 3.8l6.5 13H5.5L12 5.8z"/>
                    <circle cx="12" cy="13" r="3"/>
                </svg>
            `;
            finalJingle = () => {
                setTimeout(() => playFluteTone(440, 0.2), 0);
                setTimeout(() => playFluteTone(523.25, 0.2), 200);
                setTimeout(() => playFluteTone(659.25, 0.5), 400);
            };
        } else {
            rank = "Chasqui Veloz";
            badgeIcon = `
                <svg viewBox="0 0 24 24">
                    <!-- Winged messenger symbol -->
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14H11V8h2v8z"/>
                </svg>
            `;
            finalJingle = () => {
                setTimeout(() => playFluteTone(440, 0.25), 0);
                setTimeout(() => playFluteTone(587.33, 0.4), 250);
            };
        }

        quizRankName.innerText = rank;
        quizResultBadgeImg.innerHTML = badgeIcon;
        
        // Play final fanfare
        finalJingle();
    }

    if (restartQuizBtn) {
        restartQuizBtn.addEventListener("click", () => {
            playClickSound();
            quizResultCard.style.display = "none";
            quizSetupCard.style.display = "block";
            studentNameInput.value = "";
        });
    }
});
