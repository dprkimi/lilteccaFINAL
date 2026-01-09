const audio = document.getElementById('header-audio');
const icon = document.querySelector('.header-audio-player .audio-icon');

window.addEventListener('load', () => {
    const savedTime = localStorage.getItem('audioTime');
    const isPlaying = localStorage.getItem('audioPlaying') === 'true';

    if (savedTime) audio.currentTime = savedTime;
    if (isPlaying) {
        audio.play().catch(() => console.log("User needs to click to start audio."));
        icon.classList.remove('fa-music');
        icon.classList.add('fa-circle-pause', 'playing');
    }
});

window.addEventListener('beforeunload', () => {
    localStorage.setItem('audioTime', audio.currentTime);
    localStorage.setItem('audioPlaying', !audio.paused);
});

icon.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        icon.classList.remove('fa-music');
        icon.classList.add('fa-circle-pause', 'playing');
    } else {
        audio.pause();
        icon.classList.remove('fa-circle-pause', 'playing');
        icon.classList.add('fa-music');
    }
});
