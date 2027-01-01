import './style.css'

const nasUrl = import.meta.env.VITE_DSM_URL || `https://${window.location.hostname}:5001`

const icon = (name) => {
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
    cloud: '<path d="M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9Z"/>',
    photo: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/>',
    play: '<path d="m9 6 10 6-10 6z"/>',
    archive: '<path d="M4 5h16v4H4zM6 9v10h12V9m-8 4h4"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
  }

  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`
}

document.querySelector('#app').innerHTML = `
  <header class="site-header">
    <a class="brand" href="#top" aria-label="Homebase home">
      <span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>
      <span>homebase<span class="brand-period">.</span></span>
    </a>
    <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false">
      ${icon('menu')}
    </button>
    <nav class="main-nav" aria-label="Main navigation">
      <a href="#services">What lives here</a>
      <a href="#about">The idea</a>
      <a class="nav-cta" href="${nasUrl}" target="_blank" rel="noreferrer">
        Open DiskStation ${icon('arrow')}
      </a>
    </nav>
  </header>

  <main>
    <section class="hero page-wrap" id="top">
      <div class="hero-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> A LITTLE SPACE THAT'S ALL YOURS</p>
        <h1>Your own little<br />corner of the <span>cloud.</span></h1>
        <p class="hero-description">
          The files, photos, and familiar things you want close by.
          Kept at home, tucked away on a Synology DS216+II.
        </p>
        <div class="hero-actions">
          <a class="button button-dark" href="${nasUrl}" target="_blank" rel="noreferrer">
            Open DiskStation ${icon('arrow')}
          </a>
          <a class="text-link" href="#services">Take a look around <span aria-hidden="true">↓</span></a>
        </div>
        <div class="private-note">${icon('lock')} <span>Just you, your people, and your own private cloud.</span></div>
      </div>

      <div class="hero-art" aria-label="Illustration of a home cloud stored on a network drive">
        <div class="orbit orbit-one"></div>
        <div class="orbit orbit-two"></div>
        <div class="cloud-shape"><span></span><span></span><span></span></div>
        <div class="spark spark-one">✳</div>
        <div class="spark spark-two">✳</div>
        <div class="drive">
          <div class="drive-top"><span class="drive-label">DS216+II</span><span class="drive-status"><i></i> HOME</span></div>
          <div class="drive-slots"><div><i></i><span></span></div><div><i></i><span></span></div></div>
          <div class="drive-foot"><span>YOUR OWN LITTLE CLOUD</span><span>EST. AT HOME</span></div>
        </div>
        <div class="floating-note note-left"><span class="note-icon">${icon('photo')}</span><span><b>Moments</b><small>kept close</small></span></div>
        <div class="floating-note note-right"><span class="note-icon">${icon('lock')}</span><span><b>Private</b><small>by design</small></span></div>
        <div class="art-caption"><span class="caption-line"></span> YOUR HOME. YOUR CLOUD.</div>
      </div>
    </section>

    <section class="ticker" aria-label="NAS highlights">
      <div class="ticker-inner">
        <span>ROOM FOR WHAT MATTERS</span><b>✳</b><span>YOURS TO KEEP</span><b>✳</b>
        <span>RIGHT WHERE YOU NEED IT</span><b>✳</b><span>ROOM FOR WHAT MATTERS</span><b>✳</b>
      </div>
    </section>

    <section class="services section-wrap" id="services">
      <div class="section-heading">
        <div>
          <p class="eyebrow">A GOOD PLACE FOR YOUR THINGS</p>
          <h2>Everything in its<br class="mobile-break" /> own little place.</h2>
        </div>
        <p class="section-intro">One small box at home, making space for the things you use every day—and the things you never want to lose.</p>
      </div>
      <div class="service-grid">
        <article class="service-card card-files">
          <div class="card-top"><span class="service-icon">${icon('cloud')}</span><span class="card-number">01 / SPACE</span></div>
          <h3>Files, wherever</h3>
          <p>Your everyday files, on hand when you need them and right where they belong.</p>
          <span class="card-decoration files-decoration"><i></i><i></i><i></i><i></i><i></i><i></i></span>
        </article>
        <article class="service-card card-photos">
          <div class="card-top"><span class="service-icon">${icon('photo')}</span><span class="card-number">02 / MEMORIES</span></div>
          <h3>Photos that stay yours</h3>
          <p>A familiar place for the little moments, big days, and all the in-between.</p>
          <span class="photo-decoration"><i></i><i></i><i></i><i></i></span>
        </article>
        <article class="service-card card-media">
          <div class="card-top"><span class="service-icon">${icon('play')}</span><span class="card-number">03 / SLOW DOWN</span></div>
          <h3>Your own watchlist</h3>
          <p>Make movie night feel like movie night, with your collection close at hand.</p>
          <span class="media-decoration"><i>${icon('play')}</i><b>PLAY SOMETHING GOOD</b></span>
        </article>
        <article class="service-card card-backups">
          <div class="card-top"><span class="service-icon">${icon('archive')}</span><span class="card-number">04 / PEACE OF MIND</span></div>
          <h3>A second copy, just in case</h3>
          <p>Backups keep the important stuff safe, even when life gets a little messy.</p>
          <span class="backup-decoration"><i>${icon('shield')}</i><b>SAFELY TUCKED AWAY</b></span>
        </article>
      </div>
    </section>

    <section class="about" id="about">
      <div class="about-inner section-wrap">
        <div class="about-stamp"><span>SMALL<br />BOX.<br /><b>BIG<br />HEART.</b></span><span class="stamp-ring"></span></div>
        <div class="about-copy">
          <p class="eyebrow">THE IDEA IS SIMPLE</p>
          <h2>Not another cloud.<br /><span>Your cloud.</span></h2>
          <p>There’s something nice about knowing where your stuff lives. This little home server keeps it simple: a quiet corner for your files, your memories, and the things that make your digital life feel like yours.</p>
          <a class="text-link" href="${nasUrl}" target="_blank" rel="noreferrer">Visit your DiskStation ${icon('arrow')}</a>
        </div>
        <div class="about-aside"><div class="aside-mark">“</div><p>Home is where your stuff is.</p><span>— THE HOMEBASE WAY</span></div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <a class="brand footer-brand" href="#top" aria-label="Homebase home">
      <span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>
      <span>homebase<span class="brand-period">.</span></span>
    </a>
    <span class="footer-note">A little home for a lot of things.</span>
    <a class="footer-up" href="#top">BACK TO TOP ↑</a>
  </footer>
`

const menuToggle = document.querySelector('.menu-toggle')
const navigation = document.querySelector('.main-nav')

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true'
  menuToggle.setAttribute('aria-expanded', String(!isExpanded))
  menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation' : 'Close navigation')
  menuToggle.innerHTML = icon(isExpanded ? 'menu' : 'close')
  navigation.classList.toggle('is-open', !isExpanded)
})

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    navigation.classList.remove('is-open')
    menuToggle.setAttribute('aria-expanded', 'false')
    menuToggle.setAttribute('aria-label', 'Open navigation')
    menuToggle.innerHTML = icon('menu')
  }
})
