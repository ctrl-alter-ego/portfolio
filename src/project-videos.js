const play = (video) => {
  // play() rejects if it is interrupted by pause(), which is expected here
  video.play().catch(() => {});
};

const stop = (video) => {
  video.pause();
  video.currentTime = 0;
};

const openFullscreen = (video) => {
  if (video.requestFullscreen) {
    video.requestFullscreen().catch(() => {});
  } else {
    // iPhone Safari only supports full screen through this method
    video.webkitEnterFullscreen?.();
  }
};

/** Preview project videos on hover, and open them full screen on click. */
export function initProjectVideos() {
  for (const container of document.querySelectorAll('.video-container')) {
    const video = container.querySelector('video');

    container.addEventListener('mouseenter', () => play(video));
    container.addEventListener('mouseleave', () => {
      if (document.fullscreenElement !== video) stop(video);
    });

    container.querySelector('button').addEventListener('click', () => {
      play(video);
      openFullscreen(video);
    });

    video.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && !container.matches(':hover')) stop(video);
    });
  }
}
