
(() => {
  const API = 'https://images-api.nasa.gov/search';

  const fallbackAstronaut =
    'assets/images/astronaut-realistic.png';

  async function searchNASA(query, limit = 1) {
    const url =
      `${API}?q=${encodeURIComponent(query)}` +
      `&media_type=image&page_size=${limit}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('NASA image search failed');
    }

    const data = await response.json();

    return (data.collection?.items || [])
      .map(item => {
        const image = item.links?.find(
          link => link.rel === 'preview' &&
                  link.render !== 'video'
        )?.href;

        const meta = item.data?.[0] || {};

        return image ? {
          image,
          title: meta.title || 'NASA space photograph',
          description: meta.description || '',
          nasaId: meta.nasa_id || ''
        } : null;
      })
      .filter(Boolean);
  }

  async function loadHero() {
    const img = document.querySelector('#hero-astronaut');

    if (!img) return;

    img.src = fallbackAstronaut;

    try {
      const results = await searchNASA(
        'NASA astronaut spacewalk',
        8
      );

      const pick = results.find(item =>
        /spacewalk|extravehicular|eva|astronaut/i.test(
          item.title + ' ' + item.description
        )
      ) || results[0];

      if (pick) {
        img.src = pick.image;
      }

    } catch (error) {
      console.info('Using local astronaut image:', error);
    }

    img.onerror = () => {
      img.onerror = null;
      img.src = fallbackAstronaut;
    };
  }

  async function loadGallery() {
    const gallery = document.querySelector('#nasa-gallery');

    if (!gallery) return;

    const searches = [
      'NASA Mars rover Opportunity',
      'Apollo lunar module Moon NASA',
      'Voyager spacecraft NASA'
    ];

    try {
      const results = await Promise.all(
        searches.map(query => searchNASA(query, 5))
      );

      const picks = results
        .map(group => group[0])
        .filter(Boolean);

      if (!picks.length) {
        throw new Error('No NASA images returned');
      }

      gallery.innerHTML = picks.map(item => `
        <article class="gallery-card">
          <img
            src="${item.image}"
            alt="${escapeHTML(item.title)}"
            loading="lazy"
          >

          <div class="nasa-card-info">
            <h3>${escapeHTML(item.title)}</h3>
            <p>
              ${escapeHTML(item.description.slice(0, 145))}
              ${item.description.length > 145 ? '…' : ''}
            </p>
          </div>
        </article>
      `).join('');

      gallery.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', () => {
          img.closest('.gallery-card')?.remove();
        }, { once: true });
      });

    } catch (error) {
      gallery.innerHTML = `
        <div class="gallery-loading">
          <div class="loading-orbit">🌌</div>
          <p>
            NASA images could not load right now.
            Please check your internet connection.
          </p>
        </div>
      `;

      console.info('NASA gallery unavailable:', error);
    }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));
  }

  loadHero();
  loadGallery();
})();
