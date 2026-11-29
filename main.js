// Latest videos: list YouTube video IDs in /videos.json, newest first.
// Example: { "videos": [ { "id": "dQw4w9WgXcQ", "title": "Top 10 movie plot twists", "format": "Countdown" } ] }
// While the list is empty, the "coming soon" cards in index.html stay on the page.
(async function () {
  document.getElementById('year').textContent = new Date().getFullYear();
  try {
    const res = await fetch('/videos.json', { cache: 'no-cache' });
    if (!res.ok) return;
    const data = await res.json();
    const videos = (data.videos || []).slice(0, 3);
    if (!videos.length) return;
    const grid = document.getElementById('video-grid');
    grid.innerHTML = '';
    for (const v of videos) {
      const card = document.createElement('article');
      card.className = 'video-card';
      const frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id);
      frame.title = v.title || 'Canon Blast video';
      frame.loading = 'lazy';
      frame.allow = 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen = true;
      const meta = document.createElement('div');
      meta.className = 'video-meta';
      const kicker = document.createElement('p');
      kicker.className = 'kicker';
      kicker.textContent = v.format || 'Video';
      const h3 = document.createElement('h3');
      h3.textContent = v.title || '';
      meta.append(kicker, h3);
      card.append(frame, meta);
      grid.append(card);
    }
  } catch (e) {
    // Keep the placeholder cards if videos.json is missing or invalid.
  }
})();
