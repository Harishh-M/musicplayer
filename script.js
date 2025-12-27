// Get the audio element and control buttons
const audio = document.getElementById('audio');
const playButton = document.getElementById('play-btn');
const prevButton = document.getElementById('prev-btn');
const nextButton = document.getElementById('next-btn');

// Song playlist
const playlist = [
  {
    title: "arabic kuthu",
    artist: "Anirudh Ravichander and Jonita Gandhi",
    file: "audio_file_1.mp3", // Replace with actual file path
    albumCover: "album2.jpg"
  },
  {
    title: "saami saami song",
    artist: "Ananya Bhat",
    file: "audio_file_2.mp3", // Replace with actual file path
    albumCover: "album1.jpg"
  },
  {
    title: "Thani Oruvan",
    artist: "hip hop tamizha",
    file: "audio_file_3.mp3", // Replace with actual file path
    albumCover: "album3.jpg"
  }
];

let currentSongIndex = 1; // Start with the second song in the playlist (index 1)

// Function to update the player with the current song
function updatePlayer() {
  const song = playlist[currentSongIndex];
  audio.src = song.file;
  document.querySelector('.active-album').classList.remove('active-album');
  document.querySelectorAll('.album')[currentSongIndex].classList.add('active-album');
  document.querySelector('h3').textContent = song.title;
  document.querySelector('p').textContent = song.artist;
  audio.play(); // Automatically play the song when it's updated
}

// Play/Pause functionality
playButton.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    playButton.classList.remove('fa-play');
    playButton.classList.add('fa-pause');
  } else {
    audio.pause();
    playButton.classList.remove('fa-pause');
    playButton.classList.add('fa-play');
  }
});

// Previous button
prevButton.addEventListener('click', () => {
  if (currentSongIndex === 0) {
    currentSongIndex = playlist.length - 1; // Loop back to the last song
  } else {
    currentSongIndex--;
  }
  updatePlayer(); // Automatically starts playing the new song
});

// Next button
nextButton.addEventListener('click', () => {
  if (currentSongIndex === playlist.length - 1) {
    currentSongIndex = 0; // Loop back to the first song
  } else {
    currentSongIndex++;
  }
  updatePlayer(); // Automatically starts playing the new song
});

// Update progress bar
audio.addEventListener('timeupdate', () => {
  const progress = document.querySelector('.fill');
  const currentTime = document.getElementById('current-time');
  const duration = document.getElementById('duration');

  const progressPercentage = (audio.currentTime / audio.duration) * 100;
  progress.style.width = `${progressPercentage}%`;

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  currentTime.textContent = formatTime(audio.currentTime);
  duration.textContent = formatTime(audio.duration);
});

// Initial song setup
updatePlayer();
