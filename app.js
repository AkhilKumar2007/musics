/* ========================================================
   SonicWave — JavaScript Application
   Premium Spotify-like Music Player
   ======================================================== */

// ===== SONGS DATA =====
const SONGS = [
    {
        id: 1,
        title: "Jeans Love BGM",
        artist: "A.R. Rahman",
        album: "Jeans (1998)",
        cover: "assets/album1.png",
        url: "https://res.cloudinary.com/dz3lkkrki/video/upload/q_auto/f_auto/v1781687429/jeans_movie_love_bgm_ebx0tz.mp3",
        color: "#e91e63",
        accentGradient: "linear-gradient(135deg, #e91e63, #ff6f00)"
    },
    {
        id: 2,
        title: "Barbie Girl",
        artist: "Aqua",
        album: "Aquarium",
        cover: "assets/album2.png",
        url: "https://res.cloudinary.com/dz3lkkrki/video/upload/q_auto/f_auto/v1781687428/Aqua_-_Barbie_Girl__mp3.pm_kmezua.mp3",
        color: "#e91e8c",
        accentGradient: "linear-gradient(135deg, #e91e8c, #00bcd4)"
    },
    {
        id: 3,
        title: "Love Feel",
        artist: "Various Artists",
        album: "Love Feel Collection",
        cover: "assets/album3.png",
        url: "https://res.cloudinary.com/dz3lkkrki/video/upload/q_auto/f_auto/v1781687428/love_feel_all355.mp3",
        color: "#ce93d8",
        accentGradient: "linear-gradient(135deg, #ce93d8, #f48fb1)"
    },
    {
        id: 4,
        title: "Dhaam Dhoom",
        artist: "Anirudh Ravichander",
        album: "Dhaam Dhoom OST",
        cover: "assets/album4.png",
        url: "https://res.cloudinary.com/dz3lkkrki/video/upload/q_auto/f_auto/v1781687428/dhaam_dhoom_rgp1cr.mp3",
        color: "#ff6d00",
        accentGradient: "linear-gradient(135deg, #ff6d00, #2979ff)"
    },
    {
        id: 5,
        title: "96 BGM",
        artist: "Govind Vasantha",
        album: "96 (2018)",
        cover: "assets/album5.png",
        url: "https://res.cloudinary.com/dz3lkkrki/video/upload/q_auto/f_auto/v1781687427/96_bgm_tamil_rtpkxq.mp3",
        color: "#ff8f00",
        accentGradient: "linear-gradient(135deg, #ff8f00, #6d4c41)"
    },
    {
        id: 6,
        title: "3 (Moonu) BGM",
        artist: "Anirudh Ravichander",
        album: "3 (2012)",
        cover: "assets/album6.png",
        url: "https://res.cloudinary.com/dz3lkkrki/video/upload/q_auto/f_auto/v1781687427/3_tamil_movie_bgm_jsazze.mp3",
        color: "#00897b",
        accentGradient: "linear-gradient(135deg, #00897b, #7c4dff)"
    }
];

// ===== STATE =====
const state = {
    currentSongIndex: 0,
    isPlaying: false,
    isShuffle: false,
    repeatMode: 0, // 0: off, 1: all, 2: one
    volume: 0.7,
    previousVolume: 0.7,
    isMuted: false,
    queue: [...Array(SONGS.length).keys()],
    likedSongs: new Set(),
    currentPage: 'home',
    isFullscreen: false,
    isQueueOpen: false,
    audioContext: null,
    analyser: null,
    animationFrame: null,
    isSeeking: false,
    isVolumeSeeking: false
};

// ===== DOM ELEMENTS =====
const dom = {
    // Audio
    audio: (() => { const a = new Audio(); a.crossOrigin = 'anonymous'; return a; })(),

    // Theme
    themeToggle: document.getElementById('themeToggle'),

    // Sidebar
    sidebar: document.getElementById('sidebar'),
    sidebarOverlay: document.getElementById('sidebarOverlay'),
    hamburgerBtn: document.getElementById('hamburgerBtn'),

    // Navigation
    navHome: document.getElementById('navHome'),
    navSearch: document.getElementById('navSearch'),

    // Search
    searchInputWrapper: document.getElementById('searchInputWrapper'),
    searchInput: document.getElementById('searchInput'),
    searchClear: document.getElementById('searchClear'),
    searchResults: document.getElementById('searchResults'),
    searchResultsList: document.getElementById('searchResultsList'),

    // Pages
    pageHome: document.getElementById('pageHome'),
    pageSearch: document.getElementById('pageSearch'),

    // Content
    greetingTitle: document.getElementById('greetingTitle'),
    madeForYouCards: document.getElementById('madeForYouCards'),
    songsList: document.getElementById('songsList'),

    // Player
    playerAlbumImg: document.getElementById('playerAlbumImg'),
    playerSongName: document.getElementById('playerSongName'),
    playerSongArtist: document.getElementById('playerSongArtist'),
    playerLikeBtn: document.getElementById('playerLikeBtn'),

    // Controls
    playPauseBtn: document.getElementById('playPauseBtn'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    shuffleBtn: document.getElementById('shuffleBtn'),
    repeatBtn: document.getElementById('repeatBtn'),

    // Progress
    progressBarWrapper: document.getElementById('progressBarWrapper'),
    progressFilled: document.getElementById('progressFilled'),
    timeCurrent: document.getElementById('timeCurrent'),
    timeTotal: document.getElementById('timeTotal'),

    // Volume
    volumeBtn: document.getElementById('volumeBtn'),
    volumeSlider: document.getElementById('volumeSlider'),
    volumeFilled: document.getElementById('volumeFilled'),

    // Queue
    queueBtn: document.getElementById('queueBtn'),
    queuePanel: document.getElementById('queuePanel'),
    queueCloseBtn: document.getElementById('queueCloseBtn'),
    queueNowPlaying: document.getElementById('queueNowPlaying'),
    queueNext: document.getElementById('queueNext'),

    // Fullscreen
    fullscreenPlayer: document.getElementById('fullscreenPlayer'),
    expandPlayerBtn: document.getElementById('expandPlayerBtn'),
    fsCloseBtn: document.getElementById('fsCloseBtn'),
    fsBg: document.getElementById('fsBg'),
    fsAlbumImg: document.getElementById('fsAlbumImg'),
    fsSongName: document.getElementById('fsSongName'),
    fsArtist: document.getElementById('fsArtist'),
    fsPlayPauseBtn: document.getElementById('fsPlayPauseBtn'),
    fsPrevBtn: document.getElementById('fsPrevBtn'),
    fsNextBtn: document.getElementById('fsNextBtn'),
    fsShuffleBtn: document.getElementById('fsShuffleBtn'),
    fsRepeatBtn: document.getElementById('fsRepeatBtn'),
    fsProgressBarWrapper: document.getElementById('fsProgressBarWrapper'),
    fsProgressFilled: document.getElementById('fsProgressFilled'),
    fsTimeCurrent: document.getElementById('fsTimeCurrent'),
    fsTimeTotal: document.getElementById('fsTimeTotal'),

    // Visualizer
    visualizerCanvas: document.getElementById('visualizerCanvas'),

    // Hero
    heroPlayBtn: document.getElementById('heroPlayBtn'),
    heroDisc: document.getElementById('heroDisc'),

    // Ambient
    ambientBg: document.getElementById('ambientBg'),

    // Toast
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toastMessage'),

    // Content scroll
    contentScroll: document.getElementById('contentScroll'),
};

// ===== INITIALIZATION =====
function init() {
    setupAudio();
    setGreeting();
    renderMadeForYou();
    renderSongsList();
    updatePlayerUI();
    setupEventListeners();
    updateVolumeUI();
    loadThemePreference();
}

// ===== AUDIO SETUP =====
function setupAudio() {
    dom.audio.volume = state.volume;
    dom.audio.preload = 'auto';
    dom.audio.crossOrigin = 'anonymous';

    dom.audio.addEventListener('timeupdate', onTimeUpdate);
    dom.audio.addEventListener('loadedmetadata', onMetadataLoaded);
    dom.audio.addEventListener('ended', onSongEnded);
    dom.audio.addEventListener('canplaythrough', () => {
        console.log('Audio ready to play through');
    });
    dom.audio.addEventListener('error', (e) => {
        const err = dom.audio.error;
        console.error('Audio error:', err ? `Code ${err.code}: ${err.message}` : 'Unknown');
        // If CORS fails with crossOrigin, retry without it
        if (dom.audio.crossOrigin === 'anonymous') {
            console.log('Retrying without crossOrigin...');
            dom.audio.crossOrigin = null;
            dom.audio.load();
        }
    });
    dom.audio.addEventListener('play', () => {
        state.isPlaying = true;
        updatePlayPauseUI();
    });
    dom.audio.addEventListener('pause', () => {
        state.isPlaying = false;
        updatePlayPauseUI();
    });
}

// ===== GREETING =====
function setGreeting() {
    const hour = new Date().getHours();
    let greeting;
    if (hour < 12) greeting = 'Good Morning';
    else if (hour < 17) greeting = 'Good Afternoon';
    else if (hour < 21) greeting = 'Good Evening';
    else greeting = 'Good Night';
    dom.greetingTitle.textContent = greeting;
}

// ===== RENDER FUNCTIONS =====

function renderMadeForYou() {
    dom.madeForYouCards.innerHTML = SONGS.map((song, index) => `
        <div class="song-card" data-song-index="${index}" id="songCard${index}">
            <div class="song-card-img-wrapper">
                <img src="${song.cover}" alt="${song.title}" class="song-card-img" loading="lazy">
                <button class="card-play-btn" aria-label="Play ${song.title}">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>
                </button>
            </div>
            <div class="song-card-title">${song.title}</div>
            <div class="song-card-subtitle">${song.artist}</div>
        </div>
    `).join('');
}

function renderSongsList() {
    dom.songsList.innerHTML = SONGS.map((song, index) => `
        <div class="song-row" data-song-index="${index}" id="songRow${index}">
            <div class="song-row-num">
                <span class="num-text">${index + 1}</span>
                <span class="play-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>
                </span>
                <div class="playing-bars">
                    <div class="playing-bar"></div>
                    <div class="playing-bar"></div>
                    <div class="playing-bar"></div>
                    <div class="playing-bar"></div>
                </div>
            </div>
            <div class="song-row-info">
                <img src="${song.cover}" alt="${song.title}" class="song-row-img" loading="lazy">
                <div class="song-row-text">
                    <span class="song-row-title">${song.title}</span>
                    <span class="song-row-artist">${song.artist}</span>
                </div>
            </div>
            <span class="song-row-album">${song.album}</span>
            <span class="song-row-duration">--:--</span>
        </div>
    `).join('');
}

function renderSearchResults(query) {
    const results = SONGS.filter(s =>
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.artist.toLowerCase().includes(query.toLowerCase()) ||
        s.album.toLowerCase().includes(query.toLowerCase())
    );

    if (results.length === 0) {
        dom.searchResultsList.innerHTML = `<p style="color: var(--text-secondary); padding: 24px 0;">No results found for "${query}"</p>`;
    } else {
        dom.searchResultsList.innerHTML = results.map(song => {
            const index = SONGS.findIndex(s => s.id === song.id);
            return `
                <div class="song-row" data-song-index="${index}">
                    <div class="song-row-num">
                        <span class="num-text">${index + 1}</span>
                        <span class="play-icon">
                            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>
                        </span>
                    </div>
                    <div class="song-row-info">
                        <img src="${song.cover}" alt="${song.title}" class="song-row-img" loading="lazy">
                        <div class="song-row-text">
                            <span class="song-row-title">${song.title}</span>
                            <span class="song-row-artist">${song.artist}</span>
                        </div>
                    </div>
                    <span class="song-row-album">${song.album}</span>
                    <span class="song-row-duration">--:--</span>
                </div>
            `;
        }).join('');
    }

    dom.searchResults.classList.add('visible');
}

function renderQueue() {
    const currentSong = SONGS[state.currentSongIndex];

    dom.queueNowPlaying.innerHTML = `
        <h4>Now Playing</h4>
        <div class="queue-song active">
            <img src="${currentSong.cover}" alt="${currentSong.title}" class="queue-song-img">
            <div class="queue-song-info">
                <span class="queue-song-title">${currentSong.title}</span>
                <span class="queue-song-artist">${currentSong.artist}</span>
            </div>
        </div>
    `;

    const nextSongs = getUpcomingSongs();
    dom.queueNext.innerHTML = `
        <h4>Next Up</h4>
        ${nextSongs.map(idx => {
            const song = SONGS[idx];
            return `
                <div class="queue-song" data-song-index="${idx}">
                    <img src="${song.cover}" alt="${song.title}" class="queue-song-img">
                    <div class="queue-song-info">
                        <span class="queue-song-title">${song.title}</span>
                        <span class="queue-song-artist">${song.artist}</span>
                    </div>
                </div>
            `;
        }).join('')}
    `;
}

function getUpcomingSongs() {
    const currentQueueIdx = state.queue.indexOf(state.currentSongIndex);
    const upcoming = [];
    for (let i = 1; i <= Math.min(5, state.queue.length - 1); i++) {
        const nextIdx = (currentQueueIdx + i) % state.queue.length;
        upcoming.push(state.queue[nextIdx]);
    }
    return upcoming;
}

// ===== PLAYER FUNCTIONS =====

function loadSong(index) {
    state.currentSongIndex = index;
    const song = SONGS[index];
    dom.audio.src = song.url;

    updatePlayerUI();
    updateActiveSongRow();
    updateAmbientColors(song);
    renderQueue();

    if (state.isPlaying) {
        dom.audio.play().catch(() => {});
    }
}

function playSong(index) {
    state.currentSongIndex = index;
    const song = SONGS[index];
    dom.audio.src = song.url;
    dom.audio.load();

    updatePlayerUI();
    updateActiveSongRow();
    updateAmbientColors(song);
    renderQueue();

    const playPromise = dom.audio.play();
    if (playPromise !== undefined) {
        playPromise.then(() => {
            state.isPlaying = true;
            updatePlayPauseUI();
            startVisualizer();
        }).catch((err) => {
            console.log('Playback prevented:', err);
            showToast('Click play to start');
        });
    }
}

function togglePlayPause() {
    if (!dom.audio.src || dom.audio.src === window.location.href) {
        playSong(state.currentSongIndex);
        return;
    }

    if (state.isPlaying) {
        dom.audio.pause();
    } else {
        dom.audio.play().then(() => {
            startVisualizer();
        }).catch(() => {});
    }
}

function playNext() {
    const currentQueueIdx = state.queue.indexOf(state.currentSongIndex);
    const nextQueueIdx = (currentQueueIdx + 1) % state.queue.length;
    playSong(state.queue[nextQueueIdx]);
}

function playPrev() {
    if (dom.audio.currentTime > 3) {
        dom.audio.currentTime = 0;
        return;
    }
    const currentQueueIdx = state.queue.indexOf(state.currentSongIndex);
    const prevQueueIdx = (currentQueueIdx - 1 + state.queue.length) % state.queue.length;
    playSong(state.queue[prevQueueIdx]);
}

function toggleShuffle() {
    state.isShuffle = !state.isShuffle;
    dom.shuffleBtn.classList.toggle('active', state.isShuffle);
    dom.fsShuffleBtn.classList.toggle('active', state.isShuffle);

    if (state.isShuffle) {
        // Fisher-Yates shuffle
        const currentSong = state.currentSongIndex;
        state.queue = [...Array(SONGS.length).keys()];
        for (let i = state.queue.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [state.queue[i], state.queue[j]] = [state.queue[j], state.queue[i]];
        }
        // Move current song to front
        const idx = state.queue.indexOf(currentSong);
        state.queue.splice(idx, 1);
        state.queue.unshift(currentSong);
        showToast('Shuffle enabled');
    } else {
        state.queue = [...Array(SONGS.length).keys()];
        showToast('Shuffle disabled');
    }
    renderQueue();
}

function toggleRepeat() {
    state.repeatMode = (state.repeatMode + 1) % 3;
    dom.repeatBtn.classList.toggle('active', state.repeatMode !== 0);
    dom.fsRepeatBtn.classList.toggle('active', state.repeatMode !== 0);

    const labels = ['Repeat off', 'Repeat all', 'Repeat one'];
    showToast(labels[state.repeatMode]);
}

function onSongEnded() {
    if (state.repeatMode === 2) {
        dom.audio.currentTime = 0;
        dom.audio.play();
    } else if (state.repeatMode === 1) {
        playNext();
    } else {
        const currentQueueIdx = state.queue.indexOf(state.currentSongIndex);
        if (currentQueueIdx < state.queue.length - 1) {
            playNext();
        } else {
            state.isPlaying = false;
            updatePlayPauseUI();
        }
    }
}

// ===== UI UPDATE FUNCTIONS =====

function updatePlayerUI() {
    const song = SONGS[state.currentSongIndex];

    // Bottom player
    dom.playerAlbumImg.src = song.cover;
    dom.playerSongName.textContent = song.title;
    dom.playerSongArtist.textContent = song.artist;

    // Like state
    dom.playerLikeBtn.classList.toggle('liked', state.likedSongs.has(song.id));

    // Fullscreen player
    dom.fsAlbumImg.src = song.cover;
    dom.fsSongName.textContent = song.title;
    dom.fsArtist.textContent = song.artist;
    dom.fsBg.style.backgroundImage = `url(${song.cover})`;
}

function updatePlayPauseUI() {
    const playing = state.isPlaying;

    dom.playPauseBtn.classList.toggle('playing', playing);
    dom.fsPlayPauseBtn.classList.toggle('playing', playing);
    dom.playPauseBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    dom.fsPlayPauseBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');

    // Hero disc
    dom.heroDisc.classList.toggle('spinning', playing);

    // Update document title
    if (playing) {
        const song = SONGS[state.currentSongIndex];
        document.title = `${song.title} · ${song.artist} — SonicWave`;
    } else {
        document.title = 'SonicWave — AI Music Player';
    }
}

function updateActiveSongRow() {
    document.querySelectorAll('.song-row').forEach(row => {
        row.classList.toggle('playing', parseInt(row.dataset.songIndex) === state.currentSongIndex);
    });
}

function updateAmbientColors(song) {
    const orbs = document.querySelectorAll('.ambient-orb');
    if (orbs[0]) orbs[0].style.background = `radial-gradient(circle, ${song.color}, transparent)`;
}

// ===== TIME UPDATE =====
function onTimeUpdate() {
    if (state.isSeeking) return;

    const { currentTime, duration } = dom.audio;
    if (isNaN(duration)) return;

    const percent = (currentTime / duration) * 100;
    dom.progressFilled.style.width = `${percent}%`;
    dom.fsProgressFilled.style.width = `${percent}%`;

    dom.timeCurrent.textContent = formatTime(currentTime);
    dom.fsTimeCurrent.textContent = formatTime(currentTime);
}

function onMetadataLoaded() {
    dom.timeTotal.textContent = formatTime(dom.audio.duration);
    dom.fsTimeTotal.textContent = formatTime(dom.audio.duration);
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// ===== SEEK =====
function handleSeek(wrapper, e) {
    const rect = wrapper.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    if (!isNaN(dom.audio.duration)) {
        dom.audio.currentTime = percent * dom.audio.duration;
    }
    dom.progressFilled.style.width = `${percent * 100}%`;
    dom.fsProgressFilled.style.width = `${percent * 100}%`;
}

function setupProgressSeek(wrapper) {
    let seeking = false;

    wrapper.addEventListener('mousedown', (e) => {
        seeking = true;
        state.isSeeking = true;
        handleSeek(wrapper, e);
    });

    document.addEventListener('mousemove', (e) => {
        if (seeking) handleSeek(wrapper, e);
    });

    document.addEventListener('mouseup', () => {
        if (seeking) {
            seeking = false;
            state.isSeeking = false;
        }
    });

    // Touch support
    wrapper.addEventListener('touchstart', (e) => {
        seeking = true;
        state.isSeeking = true;
        handleSeek(wrapper, e.touches[0]);
    });

    wrapper.addEventListener('touchmove', (e) => {
        if (seeking) {
            e.preventDefault();
            handleSeek(wrapper, e.touches[0]);
        }
    });

    wrapper.addEventListener('touchend', () => {
        seeking = false;
        state.isSeeking = false;
    });
}

// ===== VOLUME =====
function handleVolumeSeek(e) {
    const slider = dom.volumeSlider;
    const rect = slider.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setVolume(percent);
}

function setVolume(vol) {
    state.volume = vol;
    state.isMuted = vol === 0;
    dom.audio.volume = vol;
    updateVolumeUI();
}

function updateVolumeUI() {
    const percent = state.volume * 100;
    dom.volumeFilled.style.width = `${percent}%`;

    dom.volumeBtn.classList.remove('low', 'muted');
    if (state.volume === 0 || state.isMuted) {
        dom.volumeBtn.classList.add('muted');
    } else if (state.volume < 0.5) {
        dom.volumeBtn.classList.add('low');
    }
}

function toggleMute() {
    if (state.isMuted) {
        state.isMuted = false;
        state.volume = state.previousVolume || 0.7;
    } else {
        state.previousVolume = state.volume;
        state.isMuted = true;
        state.volume = 0;
    }
    dom.audio.volume = state.volume;
    updateVolumeUI();
}

// ===== THEME =====
function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('sonicwave-theme', next);
    showToast(`${next.charAt(0).toUpperCase() + next.slice(1)} mode enabled`);
}

function loadThemePreference() {
    const saved = localStorage.getItem('sonicwave-theme');
    if (saved) {
        document.documentElement.setAttribute('data-theme', saved);
    }
}

// ===== NAVIGATION =====
function navigateTo(page) {
    state.currentPage = page;

    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.page === page);
    });

    // Show/hide pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    if (page === 'home') {
        dom.pageHome.classList.add('active');
        dom.searchInputWrapper.classList.remove('visible');
    } else if (page === 'search') {
        dom.pageSearch.classList.add('active');
        dom.searchInputWrapper.classList.add('visible');
        setTimeout(() => dom.searchInput.focus(), 100);
    }

    // Close sidebar on mobile
    closeSidebar();

    // Scroll to top
    dom.contentScroll.scrollTop = 0;
}

// ===== SIDEBAR =====
function openSidebar() {
    dom.sidebar.classList.add('open');
    dom.sidebarOverlay.classList.add('show');
}

function closeSidebar() {
    dom.sidebar.classList.remove('open');
    dom.sidebarOverlay.classList.remove('show');
}

// ===== FULLSCREEN PLAYER =====
function openFullscreen() {
    state.isFullscreen = true;
    dom.fullscreenPlayer.classList.add('open');
    document.body.style.overflow = 'hidden';
    startVisualizer();
}

function closeFullscreen() {
    state.isFullscreen = false;
    dom.fullscreenPlayer.classList.remove('open');
    document.body.style.overflow = '';
}

// ===== QUEUE =====
function toggleQueue() {
    state.isQueueOpen = !state.isQueueOpen;
    dom.queuePanel.classList.toggle('open', state.isQueueOpen);
    dom.queueBtn.classList.toggle('active', state.isQueueOpen);

    if (state.isQueueOpen) {
        renderQueue();
    }
}

// ===== LIKE =====
function toggleLike() {
    const song = SONGS[state.currentSongIndex];
    if (state.likedSongs.has(song.id)) {
        state.likedSongs.delete(song.id);
        showToast('Removed from Liked Songs');
    } else {
        state.likedSongs.add(song.id);
        showToast('Added to Liked Songs');
    }
    dom.playerLikeBtn.classList.toggle('liked', state.likedSongs.has(song.id));
}

// ===== TOAST =====
function showToast(message) {
    dom.toastMessage.textContent = message;
    dom.toast.classList.add('show');
    clearTimeout(state.toastTimeout);
    state.toastTimeout = setTimeout(() => {
        dom.toast.classList.remove('show');
    }, 2500);
}

// ===== AUDIO VISUALIZER =====
// NOTE: We intentionally do NOT use createMediaElementSource() because it
// intercepts the audio pipeline and silently mutes cross-origin audio (CORS).
// Instead, we use an animated visualizer driven by math that responds to playback state.

function startVisualizer() {
    if (state.animationFrame) return; // Already running
    drawAnimatedVisualizer();
}

function drawAnimatedVisualizer() {
    const canvas = dom.visualizerCanvas;
    const ctx = canvas.getContext('2d');
    let barValues = new Array(64).fill(0);
    let targetValues = new Array(64).fill(0);
    let lastBeat = 0;

    function render() {
        state.animationFrame = requestAnimationFrame(render);

        const dpr = window.devicePixelRatio || 1;
        const w = canvas.offsetWidth;
        const h = canvas.offsetHeight;
        if (w === 0 || h === 0) return;

        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, w, h);

        const barCount = 64;
        const barWidth = w / barCount;
        const time = Date.now() / 1000;

        // Generate new target values periodically to simulate beats
        if (state.isPlaying && time - lastBeat > 0.12) {
            lastBeat = time;
            for (let i = 0; i < barCount; i++) {
                // Simulate frequency spectrum: bass heavy, treble light
                const bassBoost = Math.max(0, 1 - i / (barCount * 0.4));
                const wave1 = Math.sin(time * 4.2 + i * 0.25) * 0.35;
                const wave2 = Math.sin(time * 7.1 + i * 0.4) * 0.2;
                const wave3 = Math.cos(time * 2.8 + i * 0.15) * 0.15;
                const randomness = (Math.random() - 0.5) * 0.3;
                targetValues[i] = Math.max(0.03, Math.min(1, 
                    0.35 + bassBoost * 0.3 + wave1 + wave2 + wave3 + randomness
                ));
            }
        } else if (!state.isPlaying) {
            for (let i = 0; i < barCount; i++) {
                targetValues[i] = 0.03;
            }
        }

        // Smooth interpolation toward targets
        for (let i = 0; i < barCount; i++) {
            barValues[i] += (targetValues[i] - barValues[i]) * 0.18;
        }

        // Draw bars
        for (let i = 0; i < barCount; i++) {
            const value = barValues[i];
            const barHeight = Math.max(2, value * h * 0.92);

            const hue = 140 + (i / barCount) * 80;
            const lightness = 45 + value * 20;
            ctx.fillStyle = `hsla(${hue}, 75%, ${lightness}%, ${0.5 + value * 0.5})`;

            const x = i * barWidth;
            const radius = Math.min(barWidth / 2 - 1, 3);

            ctx.beginPath();
            ctx.roundRect(x + 1, h - barHeight, barWidth - 2, barHeight, [radius, radius, 0, 0]);
            ctx.fill();
        }
    }

    render();
}

// ===== RIPPLE EFFECT =====
function createRipple(e, element) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Theme toggle
    dom.themeToggle.addEventListener('click', toggleTheme);

    // Navigation
    dom.navHome.addEventListener('click', (e) => { e.preventDefault(); navigateTo('home'); });
    dom.navSearch.addEventListener('click', (e) => { e.preventDefault(); navigateTo('search'); });

    // Sidebar mobile
    dom.hamburgerBtn.addEventListener('click', () => {
        dom.sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
    });
    dom.sidebarOverlay.addEventListener('click', closeSidebar);

    // Player controls
    dom.playPauseBtn.addEventListener('click', togglePlayPause);
    dom.fsPlayPauseBtn.addEventListener('click', togglePlayPause);
    dom.prevBtn.addEventListener('click', playPrev);
    dom.fsPrevBtn.addEventListener('click', playPrev);
    dom.nextBtn.addEventListener('click', playNext);
    dom.fsNextBtn.addEventListener('click', playNext);
    dom.shuffleBtn.addEventListener('click', toggleShuffle);
    dom.fsShuffleBtn.addEventListener('click', toggleShuffle);
    dom.repeatBtn.addEventListener('click', toggleRepeat);
    dom.fsRepeatBtn.addEventListener('click', toggleRepeat);

    // Progress seek
    setupProgressSeek(dom.progressBarWrapper);
    setupProgressSeek(dom.fsProgressBarWrapper);

    // Volume
    dom.volumeBtn.addEventListener('click', toggleMute);

    let volumeSeeking = false;
    const volumeWrapper = dom.volumeSlider.parentElement;

    volumeWrapper.addEventListener('mousedown', (e) => {
        volumeSeeking = true;
        handleVolumeSeek(e);
    });

    document.addEventListener('mousemove', (e) => {
        if (volumeSeeking) handleVolumeSeek(e);
    });

    document.addEventListener('mouseup', () => {
        volumeSeeking = false;
    });

    // Like
    dom.playerLikeBtn.addEventListener('click', toggleLike);

    // Fullscreen player
    dom.expandPlayerBtn.addEventListener('click', openFullscreen);
    dom.fsCloseBtn.addEventListener('click', closeFullscreen);

    // Queue
    dom.queueBtn.addEventListener('click', toggleQueue);
    dom.queueCloseBtn.addEventListener('click', () => {
        state.isQueueOpen = false;
        dom.queuePanel.classList.remove('open');
        dom.queueBtn.classList.remove('active');
    });

    // Hero play
    dom.heroPlayBtn.addEventListener('click', () => {
        playSong(0);
    });

    // Song card clicks (delegation)
    document.addEventListener('click', (e) => {
        // Song cards
        const songCard = e.target.closest('.song-card');
        if (songCard) {
            const index = parseInt(songCard.dataset.songIndex);
            playSong(index);
            createRipple(e, songCard);
            return;
        }

        // Quick cards
        const quickCard = e.target.closest('.quick-card');
        if (quickCard) {
            const index = parseInt(quickCard.dataset.songIndex);
            playSong(index);
            createRipple(e, quickCard);
            return;
        }

        // Song rows
        const songRow = e.target.closest('.song-row');
        if (songRow) {
            const index = parseInt(songRow.dataset.songIndex);
            playSong(index);
            return;
        }

        // Queue songs
        const queueSong = e.target.closest('.queue-song:not(.active)');
        if (queueSong) {
            const index = parseInt(queueSong.dataset.songIndex);
            if (!isNaN(index)) {
                playSong(index);
            }
            return;
        }

        // Playlist cards
        const playlistCard = e.target.closest('.playlist-card');
        if (playlistCard) {
            createRipple(e, playlistCard);
            showToast(`Playing ${playlistCard.querySelector('.playlist-card-name').textContent}`);
            playSong(0);
            return;
        }
    });

    // Search
    dom.searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        dom.searchClear.classList.toggle('visible', query.length > 0);

        if (query.length > 0) {
            renderSearchResults(query);
        } else {
            dom.searchResults.classList.remove('visible');
        }
    });

    dom.searchClear.addEventListener('click', () => {
        dom.searchInput.value = '';
        dom.searchClear.classList.remove('visible');
        dom.searchResults.classList.remove('visible');
        dom.searchInput.focus();
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT') return;

        switch (e.code) {
            case 'Space':
                e.preventDefault();
                togglePlayPause();
                break;
            case 'ArrowRight':
                if (dom.audio.duration) {
                    dom.audio.currentTime = Math.min(dom.audio.duration, dom.audio.currentTime + 5);
                }
                break;
            case 'ArrowLeft':
                dom.audio.currentTime = Math.max(0, dom.audio.currentTime - 5);
                break;
            case 'ArrowUp':
                e.preventDefault();
                setVolume(Math.min(1, state.volume + 0.05));
                break;
            case 'ArrowDown':
                e.preventDefault();
                setVolume(Math.max(0, state.volume - 0.05));
                break;
            case 'KeyN':
                playNext();
                break;
            case 'KeyP':
                playPrev();
                break;
            case 'KeyM':
                toggleMute();
                break;
            case 'KeyS':
                toggleShuffle();
                break;
            case 'KeyR':
                toggleRepeat();
                break;
            case 'KeyF':
                state.isFullscreen ? closeFullscreen() : openFullscreen();
                break;
            case 'KeyQ':
                toggleQueue();
                break;
            case 'Escape':
                if (state.isFullscreen) closeFullscreen();
                if (state.isQueueOpen) {
                    state.isQueueOpen = false;
                    dom.queuePanel.classList.remove('open');
                    dom.queueBtn.classList.remove('active');
                }
                break;
        }
    });

    // Top bar scroll effect
    dom.contentScroll.addEventListener('scroll', () => {
        const topBar = document.getElementById('topBar');
        if (dom.contentScroll.scrollTop > 60) {
            topBar.style.background = `var(--bg-topbar)`;
        } else {
            topBar.style.background = 'transparent';
        }
    });
    // Window resize - close sidebar if desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeSidebar();
        }
    });
}

// ===== INITIALIZATION =====
function init() {
    setupAudio();
    setGreeting();
    loadUserSongs();
    renderMadeForYou();
    renderSongsList();
    updatePlayerUI();
    setupEventListeners();
    setupAuthListeners();
    setupAddSongListeners();
    setupProfileListeners();
    updateVolumeUI();
    loadThemePreference();
    checkAuth();
}

// ===== ROUNDRECT POLYFILL (for older browsers) =====
if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, radii) {
        const r = Array.isArray(radii) ? radii[0] : (radii || 0);
        this.moveTo(x + r, y);
        this.lineTo(x + w - r, y);
        this.quadraticCurveTo(x + w, y, x + w, y + r);
        this.lineTo(x + w, y + h - r);
        this.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        this.lineTo(x + r, y + h);
        this.quadraticCurveTo(x, y + h, x, y + h - r);
        this.lineTo(x, y + r);
        this.quadraticCurveTo(x, y, x + r, y);
        this.closePath();
    };
}

// ========================================================
// AUTH SYSTEM (localStorage-based)
// ========================================================

const USERS_KEY = 'sonicwave_users';
const SESSION_KEY = 'sonicwave_session';
const USER_SONGS_KEY = 'sonicwave_user_songs';

// Simple hash function for passwords (not for production — use bcrypt server-side)
async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password + 'sonicwave_salt_2026');
    const hash = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch { return []; }
}

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getSession() {
    try {
        return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch { return null; }
}

function setSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({
        name: user.name,
        email: user.email,
        loggedInAt: Date.now()
    }));
}

function clearSession() {
    localStorage.removeItem(SESSION_KEY);
}

function checkAuth() {
    const session = getSession();
    const overlay = document.getElementById('authOverlay');

    if (session) {
        // User is logged in
        overlay.classList.add('hidden');
        updateProfileUI(session);
    } else {
        // Show login
        overlay.classList.remove('hidden');
    }
}

function updateProfileUI(session) {
    const initial = session.name.charAt(0).toUpperCase();
    document.getElementById('userAvatar').innerHTML = `<span>${initial}</span>`;
    document.getElementById('profileInitial').textContent = initial;
    document.getElementById('profileName').textContent = session.name;
    document.getElementById('profileEmail').textContent = session.email;
}

// Auth form toggle
let isSignupMode = false;

function toggleAuthMode() {
    isSignupMode = !isSignupMode;
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const title = document.getElementById('authTitle');
    const subtitle = document.getElementById('authSubtitle');
    const switchText = document.getElementById('authSwitchText');
    const switchBtn = document.getElementById('authSwitchBtn');

    if (isSignupMode) {
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
        title.textContent = 'Create Account';
        subtitle.textContent = 'Sign up to start your SonicWave journey';
        switchText.textContent = 'Already have an account?';
        switchBtn.textContent = 'Log In';
    } else {
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
        title.textContent = 'Welcome Back';
        subtitle.textContent = 'Log in to SonicWave to continue';
        switchText.textContent = "Don't have an account?";
        switchBtn.textContent = 'Sign Up';
    }

    // Clear errors
    document.getElementById('loginError').textContent = '';
    document.getElementById('signupError').textContent = '';
}

function showAuthError(formId, message) {
    const el = document.getElementById(formId);
    el.textContent = '⚠ ' + message;
    // Re-trigger animation
    el.style.animation = 'none';
    el.offsetHeight; // force reflow
    el.style.animation = '';
}

// Password strength
function checkPasswordStrength(password) {
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const bar = document.getElementById('strengthBar');
    const text = document.getElementById('strengthText');
    const levels = [
        { width: '0%', color: '', label: '' },
        { width: '20%', color: '#ef4444', label: 'Very weak' },
        { width: '40%', color: '#f97316', label: 'Weak' },
        { width: '60%', color: '#eab308', label: 'Fair' },
        { width: '80%', color: '#22c55e', label: 'Strong' },
        { width: '100%', color: '#1DB954', label: 'Very strong' }
    ];

    const level = levels[score];
    bar.style.width = level.width;
    bar.style.background = level.color;
    text.textContent = level.label;
    text.style.color = level.color;
}

function setupAuthListeners() {
    // Toggle between login and signup
    document.getElementById('authSwitchBtn').addEventListener('click', toggleAuthMode);

    // Toggle password visibility
    document.querySelectorAll('.toggle-password').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = document.getElementById(btn.dataset.target);
            const isPassword = target.type === 'password';
            target.type = isPassword ? 'text' : 'password';
            btn.classList.toggle('showing', isPassword);
        });
    });

    // Password strength
    document.getElementById('signupPassword').addEventListener('input', (e) => {
        checkPasswordStrength(e.target.value);
    });

    // Login form
    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        const btn = document.getElementById('loginBtn');

        if (!email || !password) {
            showAuthError('loginError', 'Please fill in all fields');
            return;
        }

        btn.classList.add('loading');

        // Simulate network delay
        await new Promise(r => setTimeout(r, 800));

        const hashedPw = await hashPassword(password);
        const users = getUsers();
        const user = users.find(u =>
            (u.email === email || u.name === email) && u.password === hashedPw
        );

        btn.classList.remove('loading');

        if (user) {
            setSession(user);
            document.getElementById('authOverlay').classList.add('hidden');
            updateProfileUI(user);
            showToast(`Welcome back, ${user.name}! 🎵`);
        } else {
            showAuthError('loginError', 'Invalid email or password');
        }
    });

    // Signup form
    document.getElementById('signupForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value;
        const confirm = document.getElementById('signupConfirm').value;
        const btn = document.getElementById('signupBtn');

        if (!name || !email || !password || !confirm) {
            showAuthError('signupError', 'Please fill in all fields');
            return;
        }

        if (password.length < 6) {
            showAuthError('signupError', 'Password must be at least 6 characters');
            return;
        }

        if (password !== confirm) {
            showAuthError('signupError', 'Passwords do not match');
            return;
        }

        const users = getUsers();
        if (users.find(u => u.email === email)) {
            showAuthError('signupError', 'An account with this email already exists');
            return;
        }

        btn.classList.add('loading');
        await new Promise(r => setTimeout(r, 800));

        const hashedPw = await hashPassword(password);
        const newUser = { name, email, password: hashedPw, createdAt: Date.now() };
        users.push(newUser);
        saveUsers(users);
        setSession(newUser);

        btn.classList.remove('loading');
        document.getElementById('authOverlay').classList.add('hidden');
        updateProfileUI(newUser);
        showToast(`Welcome to SonicWave, ${name}! 🎉`);
    });
}

// ========================================================
// USER SONG MANAGEMENT
// ========================================================

function getUserSongs() {
    try {
        return JSON.parse(localStorage.getItem(USER_SONGS_KEY)) || [];
    } catch { return []; }
}

function saveUserSongs(songs) {
    localStorage.setItem(USER_SONGS_KEY, JSON.stringify(songs));
}

// Generate gradient-based cover art color from string
function stringToColor(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = Math.abs(hash) % 360;
    return `hsl(${hue}, 65%, 50%)`;
}

function stringToGradient(str) {
    const c1 = stringToColor(str);
    const c2 = stringToColor(str + '_accent');
    return `linear-gradient(135deg, ${c1}, ${c2})`;
}

function loadUserSongs() {
    const userSongs = getUserSongs();
    userSongs.forEach(song => {
        // Check if already in SONGS array (avoid duplicates on reload)
        if (!SONGS.find(s => s.url === song.url && s.title === song.title)) {
            SONGS.push(song);
        }
    });
    // Rebuild queue
    state.queue = [...Array(SONGS.length).keys()];
}

let previewAudio = null;
let selectedFile = null;

function openAddSongModal() {
    document.getElementById('addSongOverlay').classList.add('open');
    document.getElementById('addSongForm').reset();
    document.getElementById('songPreview').style.display = 'none';
    document.getElementById('fileName').textContent = '';
    selectedFile = null;
}

function closeAddSongModal() {
    document.getElementById('addSongOverlay').classList.remove('open');
    if (previewAudio) {
        previewAudio.pause();
        previewAudio = null;
    }
}

function setupAddSongListeners() {
    // Open via sidebar + button
    document.getElementById('createPlaylistBtn').addEventListener('click', openAddSongModal);

    // Close
    document.getElementById('addSongCloseBtn').addEventListener('click', closeAddSongModal);
    document.getElementById('addSongOverlay').addEventListener('click', (e) => {
        if (e.target === document.getElementById('addSongOverlay')) closeAddSongModal();
    });

    // Source tabs
    document.getElementById('sourceUrlTab').addEventListener('click', () => {
        document.getElementById('sourceUrlTab').classList.add('active');
        document.getElementById('sourceFileTab').classList.remove('active');
        document.getElementById('urlSourcePanel').style.display = 'block';
        document.getElementById('fileSourcePanel').style.display = 'none';
    });

    document.getElementById('sourceFileTab').addEventListener('click', () => {
        document.getElementById('sourceFileTab').classList.add('active');
        document.getElementById('sourceUrlTab').classList.remove('active');
        document.getElementById('fileSourcePanel').style.display = 'block';
        document.getElementById('urlSourcePanel').style.display = 'none';
    });

    // File drop zone
    const dropZone = document.getElementById('fileDropZone');
    const fileInput = document.getElementById('songFile');

    dropZone.addEventListener('click', () => fileInput.click());

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('drag-over');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('drag-over');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
        if (e.dataTransfer.files.length) {
            handleFileSelect(e.dataTransfer.files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length) {
            handleFileSelect(e.target.files[0]);
        }
    });

    // Preview play button
    document.getElementById('previewPlayBtn').addEventListener('click', () => {
        const title = document.getElementById('songTitle').value.trim();
        const artist = document.getElementById('songArtist').value.trim();
        const url = document.getElementById('songUrl').value.trim();
        const isFileMode = document.getElementById('sourceFileTab').classList.contains('active');

        let audioSrc = isFileMode && selectedFile ? URL.createObjectURL(selectedFile) : url;

        if (!audioSrc) {
            showToast('Please add a song URL or file first');
            return;
        }

        if (!previewAudio) {
            previewAudio = new Audio();
        }

        if (previewAudio.paused || previewAudio.src !== audioSrc) {
            previewAudio.src = audioSrc;
            previewAudio.play().catch(() => showToast('Could not preview'));
        } else {
            previewAudio.pause();
        }
    });

    // URL input changes - auto-show preview
    document.getElementById('songUrl').addEventListener('input', updatePreview);
    document.getElementById('songTitle').addEventListener('input', updatePreview);
    document.getElementById('songArtist').addEventListener('input', updatePreview);

    // Submit form
    document.getElementById('addSongForm').addEventListener('submit', (e) => {
        e.preventDefault();
        addNewSong();
    });
}

function handleFileSelect(file) {
    if (!file.type.startsWith('audio/')) {
        showToast('Please select an audio file');
        return;
    }
    selectedFile = file;
    document.getElementById('fileName').textContent = `✓ ${file.name}`;

    // Auto-fill title from filename if empty
    const titleInput = document.getElementById('songTitle');
    if (!titleInput.value) {
        titleInput.value = file.name.replace(/\.[^.]+$/, '').replace(/[_-]/g, ' ');
    }

    updatePreview();
}

function updatePreview() {
    const title = document.getElementById('songTitle').value.trim();
    const artist = document.getElementById('songArtist').value.trim();
    const preview = document.getElementById('songPreview');

    if (title || artist) {
        preview.style.display = 'flex';
        document.getElementById('previewTitle').textContent = title || 'Untitled';
        document.getElementById('previewArtist').textContent = artist || 'Unknown artist';
        document.getElementById('previewArt').style.background = stringToGradient(title || 'song');
        document.getElementById('previewArt').textContent = '🎵';
    } else {
        preview.style.display = 'none';
    }
}

function addNewSong() {
    const title = document.getElementById('songTitle').value.trim();
    const artist = document.getElementById('songArtist').value.trim();
    const album = document.getElementById('songAlbum').value.trim() || 'Singles';
    const isFileMode = document.getElementById('sourceFileTab').classList.contains('active');
    const url = document.getElementById('songUrl').value.trim();

    if (!title || !artist) {
        showToast('Please fill in the song title and artist');
        return;
    }

    let songUrl = '';
    if (isFileMode) {
        if (!selectedFile) {
            showToast('Please select an audio file');
            return;
        }
        songUrl = URL.createObjectURL(selectedFile);
    } else {
        if (!url) {
            showToast('Please enter a song URL');
            return;
        }
        songUrl = url;
    }

    const color = stringToColor(title);
    const newSong = {
        id: Date.now(),
        title,
        artist,
        album,
        cover: '', // Will use gradient
        url: songUrl,
        color,
        accentGradient: stringToGradient(title),
        isUserAdded: true
    };

    // Add to active array
    SONGS.push(newSong);
    state.queue = [...Array(SONGS.length).keys()];

    // Save to localStorage (for URL-based songs only; blob URLs won't persist)
    if (!isFileMode) {
        const userSongs = getUserSongs();
        userSongs.push(newSong);
        saveUserSongs(userSongs);
    }

    // Re-render
    renderMadeForYou();
    renderSongsList();
    renderQuickPicksDynamic();

    if (previewAudio) {
        previewAudio.pause();
        previewAudio = null;
    }

    closeAddSongModal();
    showToast(`"${title}" added to your library! 🎶`);
}

// Render quick picks dynamically for new songs
function renderQuickPicksDynamic() {
    const quickGrid = document.querySelector('.quick-grid');
    if (!quickGrid) return;

    // Show the first 6 songs as quick picks
    quickGrid.innerHTML = SONGS.slice(0, 6).map((song, idx) => `
        <div class="quick-card" data-song-index="${idx}">
            ${song.cover
                ? `<img src="${song.cover}" alt="${song.title}" class="quick-card-img" loading="lazy">`
                : `<div class="quick-card-img" style="background: ${song.accentGradient}; display:flex; align-items:center; justify-content:center; font-size:1.4rem;">🎵</div>`
            }
            <span class="quick-card-title">${song.title}</span>
            <button class="quick-play-btn" aria-label="Play ${song.title}">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>
            </button>
        </div>
    `).join('');
}

// Override renderMadeForYou to handle user-added songs without covers
const _origRenderMadeForYou = renderMadeForYou;

// ========================================================
// PROFILE DROPDOWN
// ========================================================

function setupProfileListeners() {
    const avatar = document.getElementById('userAvatar');
    const dropdown = document.getElementById('profileDropdown');

    avatar.addEventListener('click', (e) => {
        e.stopPropagation();
        const session = getSession();
        if (!session) {
            // Not logged in, show auth
            document.getElementById('authOverlay').classList.remove('hidden');
            return;
        }
        dropdown.classList.toggle('open');
    });

    // Close dropdown on outside click
    document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target) && e.target !== avatar) {
            dropdown.classList.remove('open');
        }
    });

    // Add song from profile
    document.getElementById('profileAddSongBtn').addEventListener('click', () => {
        dropdown.classList.remove('open');
        openAddSongModal();
    });

    // Settings
    document.getElementById('profileSettingsBtn').addEventListener('click', () => {
        dropdown.classList.remove('open');
        showToast('Settings coming soon!');
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', () => {
        dropdown.classList.remove('open');
        clearSession();
        document.getElementById('authOverlay').classList.remove('hidden');
        showToast('Logged out successfully');

        // Reset forms
        document.getElementById('loginForm').reset();
        document.getElementById('signupForm').reset();
        if (isSignupMode) toggleAuthMode();
    });
}

// ===== START =====
document.addEventListener('DOMContentLoaded', init);
