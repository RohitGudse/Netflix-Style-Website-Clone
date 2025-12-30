// Video Player JavaScript

let video;
let isPlaying = false;

document.addEventListener('DOMContentLoaded', () => {
    video = document.getElementById('mainVideo');
    
    if (video) {
        // Initialize video
        video.volume = 1;
        
        // Update progress bar
        video.addEventListener('timeupdate', updateProgress);
        
        // Update time display
        video.addEventListener('loadedmetadata', () => {
            updateTimeDisplay();
        });
        
        // Progress bar click
        const progressContainer = document.getElementById('progressContainer');
        if (progressContainer) {
            progressContainer.addEventListener('click', seekVideo);
        }
        
        // Keyboard shortcuts
        document.addEventListener('keydown', handleKeyboard);
        
        // Hide controls on mouse leave
        const container = document.querySelector('.video-player-container');
        let hideControlsTimer;
        
        container.addEventListener('mousemove', () => {
            const controls = document.getElementById('videoControls');
            controls.style.opacity = '1';
            clearTimeout(hideControlsTimer);
            hideControlsTimer = setTimeout(() => {
                if (isPlaying) {
                    controls.style.opacity = '0';
                }
            }, 3000);
        });
    }
});

// Toggle play/pause
function togglePlay() {
    if (video.paused) {
        video.play();
        isPlaying = true;
        document.querySelector('#playPauseBtn i').className = 'fas fa-pause';
    } else {
        video.pause();
        isPlaying = false;
        document.querySelector('#playPauseBtn i').className = 'fas fa-play';
    }
}

// Skip time
function skipTime(seconds) {
    video.currentTime += seconds;
}

// Update progress bar
function updateProgress() {
    const progressBar = document.getElementById('progressBar');
    const percent = (video.currentTime / video.duration) * 100;
    progressBar.style.width = percent + '%';
    updateTimeDisplay();
}

// Seek video
function seekVideo(e) {
    const progressContainer = document.getElementById('progressContainer');
    const clickX = e.offsetX;
    const width = progressContainer.offsetWidth;
    const percent = clickX / width;
    video.currentTime = percent * video.duration;
}

// Update time display
function updateTimeDisplay() {
    const current = formatTime(video.currentTime);
    const duration = formatTime(video.duration);
    document.getElementById('timeDisplay').textContent = `${current} / ${duration}`;
}

// Format time
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Toggle mute
function toggleMute() {
    const volumeBtn = document.querySelector('#volumeBtn i');
    const volumeSlider = document.getElementById('volumeSlider');
    
    if (video.muted) {
        video.muted = false;
        volumeBtn.className = 'fas fa-volume-up';
        volumeSlider.value = video.volume * 100;
    } else {
        video.muted = true;
        volumeBtn.className = 'fas fa-volume-mute';
    }
}

// Change volume
function changeVolume(value) {
    video.volume = value / 100;
    video.muted = false;
    
    const volumeBtn = document.querySelector('#volumeBtn i');
    if (value == 0) {
        volumeBtn.className = 'fas fa-volume-mute';
    } else if (value < 50) {
        volumeBtn.className = 'fas fa-volume-down';
    } else {
        volumeBtn.className = 'fas fa-volume-up';
    }
}

// Toggle fullscreen
function toggleFullscreen() {
    const container = document.querySelector('.video-player-container');
    const fullscreenBtn = document.querySelector('#fullscreenBtn i');
    
    if (!document.fullscreenElement) {
        container.requestFullscreen();
        fullscreenBtn.className = 'fas fa-compress';
    } else {
        document.exitFullscreen();
        fullscreenBtn.className = 'fas fa-expand';
    }
}

// Toggle subtitles
function toggleSubtitles() {
    showToast('Subtitles toggled', 'info');
}

// Change quality
function changeQuality() {
    showToast('Quality: 4K Ultra HD', 'info');
}

// Change episode
function changeEpisode(episodeNum) {
    showToast(`Loading Episode ${episodeNum}...`, 'info');
    video.currentTime = 0;
    video.play();
}

// Keyboard shortcuts
function handleKeyboard(e) {
    if (!video) return;
    
    switch(e.key) {
        case ' ':
        case 'k':
            e.preventDefault();
            togglePlay();
            break;
        case 'ArrowLeft':
            skipTime(-10);
            break;
        case 'ArrowRight':
            skipTime(10);
            break;
        case 'ArrowUp':
            e.preventDefault();
            video.volume = Math.min(1, video.volume + 0.1);
            document.getElementById('volumeSlider').value = video.volume * 100;
            break;
        case 'ArrowDown':
            e.preventDefault();
            video.volume = Math.max(0, video.volume - 0.1);
            document.getElementById('volumeSlider').value = video.volume * 100;
            break;
        case 'm':
            toggleMute();
            break;
        case 'f':
            toggleFullscreen();
            break;
    }
}
