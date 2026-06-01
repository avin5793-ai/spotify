const songs = [
    {
        title: "Aura 10-10",
        artist: "Unknown Artist",
        url: "https://res.cloudinary.com/dzom8nhux/video/upload/v1780320792/Aura_10-10_lhgcjt.mp3",
        coverClass: "gradient-1"
    },
    {
        title: "Naanga Naalu Peru",
        artist: "Unknown Artist",
        url: "https://res.cloudinary.com/dzom8nhux/video/upload/v1780320937/Naanga_Naalu_Peru_grvkz3.mp3",
        coverClass: "gradient-2"
    },
    {
        title: "Kanmoodi Thirakumbothu",
        artist: "Unknown Artist",
        url: "https://res.cloudinary.com/dzom8nhux/video/upload/v1780320978/Kanmoodi-Thirakumbothu_xxkyel.mp3",
        coverClass: "gradient-3"
    },
    {
        title: "Thangame",
        artist: "Unknown Artist",
        url: "https://res.cloudinary.com/dzom8nhux/video/upload/v1780321222/Thangame_bbsu2f.mp3",
        coverClass: "gradient-4"
    },
    {
        title: "Nira",
        artist: "Unknown Artist",
        url: "https://res.cloudinary.com/dzom8nhux/video/upload/v1780321349/Nira-MassTamilan.dev_sctgav.mp3",
        coverClass: "gradient-1"
    },
    {
        title: "Champagini",
        artist: "Unknown Artist",
        url: "https://res.cloudinary.com/dzom8nhux/video/upload/v1780321443/Champagini_rfbg3i.mp3",
        coverClass: "gradient-2"
    },
    {
        title: "Phone Na Hello",
        artist: "Unknown Artist",
        url: "https://res.cloudinary.com/dzom8nhux/video/upload/v1780321506/Phone_Na_Hello_bpentg.mp3",
        coverClass: "gradient-3"
    },
    {
        title: "Aathi",
        artist: "Unknown Artist",
        url: "https://res.cloudinary.com/dzom8nhux/video/upload/v1780321568/Aathi_rdxfo1.mp3",
        coverClass: "gradient-4"
    },
    {
        title: "Aathangara Orathil",
        artist: "Unknown Artist",
        url: "https://res.cloudinary.com/dzom8nhux/video/upload/v1780321673/Aathangara-Orathil_vvqcrf.mp3",
        coverClass: "gradient-1"
    },
    {
        title: "Vizhi Veekura",
        artist: "Unknown Artist",
        url: "https://res.cloudinary.com/dzom8nhux/video/upload/v1780321685/Vizhi_Veekura_ratxcy.mp3",
        coverClass: "gradient-2"
    }
];

// Audio setup
const audio = new Audio();
let currentIndex = 0;
let isPlaying = false;

// DOM Elements
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const currentTimeEl = document.getElementById('currentTime');
const durationTimeEl = document.getElementById('durationTime');
const progressBarContainer = document.getElementById('progressBarContainer');
const progressBarFill = document.getElementById('progressBarFill');
const progressBarThumb = document.getElementById('progressBarThumb');
const volumeBarContainer = document.getElementById('volumeBarContainer');
const volumeBarFill = document.getElementById('volumeBarFill');
const volumeBarThumb = document.getElementById('volumeBarThumb');
const volumeIcon = document.getElementById('volumeIcon');

const npTitle = document.getElementById('npTitle');
const npArtist = document.getElementById('npArtist');
const npImg = document.getElementById('npImg');

const quickPlayGrid = document.getElementById('quickPlayGrid');
const songsGrid = document.getElementById('songsGrid');
const contentScroll = document.getElementById('contentScroll');
const topBar = document.getElementById('topBar');
const greeting = document.getElementById('greeting');

// Set dynamic greeting
const hour = new Date().getHours();
if (hour < 12) greeting.textContent = "Good morning";
else if (hour < 18) greeting.textContent = "Good afternoon";
else greeting.textContent = "Good evening";

// Populate UI
function populateUI() {
    // Quick Play Grid (show 4 items)
    songs.forEach((song, index) => {
        const quickCard = document.createElement('div');
        quickCard.className = 'quick-play-card';
        quickCard.innerHTML = `
            <div class="quick-play-img ${song.coverClass}"></div>
            <div class="quick-play-title">${song.title}</div>
            <div class="play-button-overlay">
                <i class="ph-fill ph-play"></i>
            </div>
        `;
        quickCard.addEventListener('click', () => playTrack(index));
        quickPlayGrid.appendChild(quickCard);

        const songCard = document.createElement('div');
        songCard.className = 'song-card';
        songCard.innerHTML = `
            <div class="card-img-wrapper">
                <div class="card-img ${song.coverClass}"></div>
                <div class="play-button-overlay">
                    <i class="ph-fill ph-play"></i>
                </div>
            </div>
            <div class="card-info">
                <h3>${song.title}</h3>
                <p>${song.artist}</p>
            </div>
        `;
        songCard.addEventListener('click', () => playTrack(index));
        songsGrid.appendChild(songCard);
    });
}

// Load initial track without playing
function loadTrack(index) {
    currentIndex = index;
    const song = songs[index];
    audio.src = song.url;
    
    // Update bottom bar info
    npTitle.textContent = song.title;
    npArtist.textContent = song.artist;
    npImg.className = `np-img ${song.coverClass}`;
    
    // reset times
    currentTimeEl.textContent = "0:00";
    durationTimeEl.textContent = "0:00";
    progressBarFill.style.width = "0%";
    progressBarThumb.style.left = "0%";
}

// Play selected track
function playTrack(index) {
    if (currentIndex !== index) {
        loadTrack(index);
    }
    audio.play();
    isPlaying = true;
    updatePlayButton();
}

// Toggle Play/Pause
function togglePlay() {
    if (audio.src === "") {
        loadTrack(0);
    }
    
    if (isPlaying) {
        audio.pause();
    } else {
        audio.play();
    }
    isPlaying = !isPlaying;
    updatePlayButton();
}

// Update Play/Pause Icon
function updatePlayButton() {
    if (isPlaying) {
        playBtn.innerHTML = '<i class="ph-fill ph-pause"></i>';
    } else {
        playBtn.innerHTML = '<i class="ph-fill ph-play"></i>';
    }
}

// Previous Track
function prevTrack() {
    let newIndex = currentIndex - 1;
    if (newIndex < 0) {
        newIndex = songs.length - 1;
    }
    playTrack(newIndex);
}

// Next Track
function nextTrack() {
    let newIndex = currentIndex + 1;
    if (newIndex > songs.length - 1) {
        newIndex = 0;
    }
    playTrack(newIndex);
}

// Format Time
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Update Progress Bar
audio.addEventListener('timeupdate', () => {
    const currentTime = audio.currentTime;
    const duration = audio.duration;
    
    currentTimeEl.textContent = formatTime(currentTime);
    
    if (!isNaN(duration)) {
        durationTimeEl.textContent = formatTime(duration);
        const progressPercent = (currentTime / duration) * 100;
        progressBarFill.style.width = `${progressPercent}%`;
        progressBarThumb.style.left = `${progressPercent}%`;
    }
});

// Set Progress
progressBarContainer.addEventListener('click', (e) => {
    const width = progressBarContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    
    if (!isNaN(duration)) {
        audio.currentTime = (clickX / width) * duration;
    }
});

// Handle end of song
audio.addEventListener('ended', nextTrack);

// Volume Control
volumeBarContainer.addEventListener('click', (e) => {
    const width = volumeBarContainer.clientWidth;
    const clickX = e.offsetX;
    const volumePercent = (clickX / width);
    
    audio.volume = volumePercent;
    volumeBarFill.style.width = `${volumePercent * 100}%`;
    volumeBarThumb.style.left = `${volumePercent * 100}%`;
    
    // Update icon
    if (volumePercent === 0) {
        volumeIcon.className = "ph ph-speaker-none";
    } else if (volumePercent < 0.5) {
        volumeIcon.className = "ph ph-speaker-low";
    } else {
        volumeIcon.className = "ph ph-speaker-high";
    }
});

// Top bar scroll effect
contentScroll.addEventListener('scroll', () => {
    if (contentScroll.scrollTop > 50) {
        topBar.classList.add('scrolled');
    } else {
        topBar.classList.remove('scrolled');
    }
});

// Event Listeners
playBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', prevTrack);
nextBtn.addEventListener('click', nextTrack);

// Init
populateUI();
loadTrack(0);
