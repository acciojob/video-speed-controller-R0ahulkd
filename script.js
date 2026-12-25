const inputs = document.querySelectorAll('.controls input');

    function handleUpdate() {
      const suffix = this.dataset.sizing || '';
      document.documentElement.style.setProperty(`--${this.name}`, this.value + suffix);
    }

    inputs.forEach(input => input.addEventListener('change', handleUpdate));
    inputs.forEach(input => input.addEventListener('mousemove', handleUpdate));

const video = document.querySelector('video');
const toggle = document.querySelector('.player__button');
const progressBar = document.querySelector('.progress__filled');
const volume = document.querySelector('[name="volume"]');
const playbackSpeed = document.querySelector('[name="playbackSpeed"]');
const skipButtons = document.querySelectorAll('[data-skip]');

function togglePlay() {
  if (video.paused) {
    video.play();
    toggle.textContent = '❚ ❚';
  } else {
    video.pause();
    toggle.textContent = '►';
  }
}

toggle.addEventListener('click', togglePlay);
function updateProgress() {
  const percent = (video.currentTime / video.duration) * 100;
  progressBar.style.width = `${percent}%`;
}

video.addEventListener('timeupdate', updateProgress);

volume.addEventListener('input', function() {
  video.volume = this.value;
});

playbackSpeed.addEventListener('input', function() {
  video.playbackRate = this.value;
});

skipButtons.forEach(button => {
  button.addEventListener('click', function() {
    video.currentTime += parseFloat(this.dataset.skip);
  });
});