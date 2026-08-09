// EMAILJS CONFIGURATION
const EMAILJS_PUBLIC_KEY = "yy39J6cv-mn7ECUVs";
const EMAILJS_SERVICE_ID = "service_movie";
const EMAILJS_ADMIN_TEMPLATE_ID = "template_itbshjb"; // Email sent to you
const EMAILJS_REPLY_TEMPLATE_ID = "template_ve1q5qs"; // Confirmation sent to partner

(function() {
    if (typeof emailjs !== "undefined" && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }
})();

// AUDIO SYNTHESIZER
let audioCtx = null;
let soundEnabled = true;
let musicPlaying = false;
let musicInterval = null;
const STORAGE_KEY = 'lapd_fast_saga_progress';
const CASE_ACCEPT_KEY = 'lapd_case_accepted';

function getAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

function toggleAudio() {
    soundEnabled = !soundEnabled;
    const btn = document.getElementById('audioToggle');
    btn.innerText = soundEnabled ? '🔊 AUDIO ON' : '🔇 AUDIO OFF';
    
    if (!soundEnabled && musicPlaying) {
        stopBackgroundMusic();
    } else if (soundEnabled && !musicPlaying) {
        startBackgroundMusic();
    }
}

// SYNTHWAVE BACKGROUND MUSIC
function startBackgroundMusic() {
    if (musicPlaying || !soundEnabled) return;
    const ctx = getAudioContext();
    musicPlaying = true;

    const notes = [110.00, 110.00, 130.81, 110.00, 146.83, 130.81, 110.00, 98.00];
    let step = 0;

    musicInterval = setInterval(() => {
        if (!soundEnabled) return;
        const now = ctx.currentTime;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(notes[step % notes.length], now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(400, now);

        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.2);

        if (step % 4 === 0) {
            const kick = ctx.createOscillator();
            const kickGain = ctx.createGain();

            kick.frequency.setValueAtTime(130, now);
            kick.frequency.exponentialRampToValueAtTime(30, now + 0.15);

            kickGain.gain.setValueAtTime(0.08, now);
            kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

            kick.connect(kickGain);
            kickGain.connect(ctx.destination);

            kick.start(now);
            kick.stop(now + 0.15);
        }

        step++;
    }, 220);
}

function stopBackgroundMusic() {
    if (musicInterval) {
        clearInterval(musicInterval);
        musicInterval = null;
    }
    musicPlaying = false;
}

// SOUND EFFECTS
function playBlipSound() {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
}

function playSirenSound() {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.8);
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(1100, ctx.currentTime + 0.5);
    osc.frequency.linearRampToValueAtTime(600, ctx.currentTime + 1.0);
    osc.frequency.linearRampToValueAtTime(1100, ctx.currentTime + 1.5);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.8);
}

function playEngineRevSound() {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(70, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.4);
    osc.frequency.linearRampToValueAtTime(320, now + 0.9);
    osc.frequency.exponentialRampToValueAtTime(90, now + 1.6);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.8);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.7);
    
    const bufferSize = ctx.sampleRate * 1.5;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(200, now);
    noiseFilter.frequency.exponentialRampToValueAtTime(800, now + 0.8);
    noiseFilter.frequency.exponentialRampToValueAtTime(150, now + 1.5);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.06, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

    osc.connect(gain);
    gain.connect(ctx.destination);
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 1.7);
    noise.start(now);
    noise.stop(now + 1.5);
}

// EMAIL NOTIFICATION DISPATCHER WITH REMAINING COUNT
function sendGmailProgressNotification(actionType) {
    if (typeof emailjs === "undefined" || EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY") {
        return;
    }

    const savedAcceptance = JSON.parse(localStorage.getItem(CASE_ACCEPT_KEY) || '{}');
    const partnerName = savedAcceptance.name || 'Agent';
    const partnerEmail = savedAcceptance.email || '';
    const location = document.getElementById('opLocation').value || 'Couch HQ';
    const time = document.getElementById('opTime').value || 'Unspecified';

    // Calculate cleared vs remaining count
    const totalMovies = checkboxes.length;
    let completedCount = 0;
    let remainingMoviesList = [];

    checkboxes.forEach(chk => {
        if (chk.checked) {
            completedCount++;
        } else {
            const movieTitle = chk.closest('.timeline-item').querySelector('.movie-title').innerText;
            remainingMoviesList.push(movieTitle);
        }
    });

    const remainingCount = totalMovies - completedCount;
    const remainingText = remainingMoviesList.length > 0 
        ? remainingMoviesList.map((m, i) => `${i + 1}. ${m}`).join("\n") 
        : "ALL MOVIES CLEARED! SAGA COMPLETE.";

    const templateParams = {
        action_type: actionType,
        partner_name: partnerName,
        partner_email: partnerEmail,
        location: location,
        time: time,
        cleared_count: completedCount,
        remaining_count: remainingCount,
        total_count: totalMovies,
        remaining_movies_list: remainingText
    };

    // Send update email to Admin
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_ADMIN_TEMPLATE_ID, templateParams);

    // Send update email to Partner
    if (partnerEmail && EMAILJS_REPLY_TEMPLATE_ID !== "YOUR_REPLY_TEMPLATE_ID") {
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_REPLY_TEMPLATE_ID, templateParams);
    }
}

// INTRO DECISION LOGIC
function acceptCase() {
    const partnerName = document.getElementById('partnerName').value.trim() || 'Agent';
    const partnerEmail = document.getElementById('partnerEmail').value.trim();

    if (!partnerEmail) {
        alert("Please enter a valid email address to receive task force dispatch updates.");
        return;
    }

    playEngineRevSound();
    
    localStorage.setItem(CASE_ACCEPT_KEY, JSON.stringify({ name: partnerName, email: partnerEmail }));

    document.getElementById('displayPartnerName').value = partnerName;
    document.getElementById('introScreen').style.display = 'none';
    document.getElementById('mainFolder').style.display = 'block';

    startBackgroundMusic();
    sendGmailProgressNotification("UNDERCOVER CASE ACCEPTED");
}

function declineCase() {
    alert("MISSION ABORTED: Case file terminated. Exiting system...");
    document.body.innerHTML = `
        <div style="color: red; font-family: monospace; text-align: center; margin-top: 20%; font-size: 1.5rem;">
            <h1>[ ACCESS DENIED ]</h1>
            <p>CASE FILE DESTROYED. DISMISSED FROM TASK FORCE.</p>
        </div>`;
    
    setTimeout(() => {
        window.location.href = "about:blank";
    }, 2000);
}

// INSTANT AUTO-SAVING & AUTO-EMAIL NOTIFIER
let checkboxes;
let emailDebounceTimer;

function updateProgress(playSound = false) {
    if (!checkboxes) return;
    let completed = 0;
    const state = [];
    
    checkboxes.forEach(chk => {
        const li = chk.closest('.timeline-item');
        if (chk.checked) {
            completed++;
            li.classList.add('completed');
        } else {
            li.classList.remove('completed');
        }
        state.push(chk.checked);
    });

    const percent = Math.round((completed / checkboxes.length) * 100);
    
    document.getElementById('progressBar').style.width = percent + '%';
    document.getElementById('progressText').innerText = `${completed} / ${checkboxes.length} CLEARED (${percent}%)`;
    
    // Save to LocalStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    
    if (playSound) {
        playBlipSound();
        
        // Debounce email sending by 3 seconds so rapid clicking doesn't spam emails
        clearTimeout(emailDebounceTimer);
        emailDebounceTimer = setTimeout(() => {
            sendGmailProgressNotification("MANIFEST PROGRESS UPDATE");
        }, 3000);
    }
}

function loadProgress() {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
        const state = JSON.parse(savedData);
        checkboxes.forEach((chk, index) => {
            chk.checked = state[index] || false;
        });
    }
    updateProgress(false);
}

function clearProgress() {
    if (confirm("Are you sure you want to wipe this case file's progress?")) {
        localStorage.removeItem(STORAGE_KEY);
        checkboxes.forEach(chk => chk.checked = false);
        updateProgress(false);
        sendGmailProgressNotification("MANIFEST WIPED / RECORD CLEARED");
    }
}

// INITIALIZATION
window.addEventListener('DOMContentLoaded', () => {
    checkboxes = document.querySelectorAll('.movie-check');

    const now = new Date();
    now.setDate(now.getDate() + ((5 + 7 - now.getDay()) % 7 || 7));
    now.setHours(19, 0, 0, 0);
    const localIso = new Date(now.getTime() - (now.getTimezoneOffset() * 60000)).toISOString().slice(0, 16);
    document.getElementById('opTime').value = localIso;

    loadProgress();

    checkboxes.forEach(chk => {
        chk.addEventListener('change', () => {
            getAudioContext();
            updateProgress(true);
        });
    });

    const savedAcceptance = localStorage.getItem(CASE_ACCEPT_KEY);
    if (savedAcceptance) {
        const data = JSON.parse(savedAcceptance);
        document.getElementById('displayPartnerName').value = data.name;
        document.getElementById('introScreen').style.display = 'none';
        document.getElementById('mainFolder').style.display = 'block';
    }
});