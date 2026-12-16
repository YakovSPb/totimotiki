import './styles.css';

document.querySelector('#app').innerHTML = `
  <header class="site-header">
    <div class="site-header__inner">
      <a class="logo" href="/">Тоть Моть</a>
      <nav class="socials" aria-label="Соцсети">
        <a
          class="social"
          href="https://max.ru/u/f9LHodD0cOIFf8UB_myR8bahHdY_FnYTXAwvnEnZsGCGxoBbSoclvnn_I_Q"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Max"
          title="Max"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 2.2c-5.4 0-9.8 3.9-9.8 8.7 0 2.9 1.6 5.5 4.1 7.1v3.5l3.7-2c.6.1 1.3.2 2 .2 5.4 0 9.8-3.9 9.8-8.7S17.4 2.2 12 2.2zm1.1 11.7h-4.4v-1.5h1.5V9.6H8.7V8.1h3c.8 0 1.4.6 1.4 1.4v2.9h1v1.5zm3.6 0h-1.6l-1.9-5.8h1.7l1 3.5 1-3.5h1.7l-1.9 5.8z"
            />
          </svg>
        </a>
        <a
          class="social"
          href="https://wa.me/79112464691"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          title="WhatsApp"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M17.5 14.4c-.3-.1-1.6-.8-1.8-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.5-1-1.1-1.4-1.9-1.5-2.2-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 1.7.7 2.1.7 2.8.6.5-.1 1.6-.6 1.8-1.3.2-.6.2-1.2.2-1.3 0-.1-.2-.2-.5-.3zM12.1 21.2h-.1c-1.7 0-3.4-.5-4.8-1.3L4 21l1.1-3.1c-1-1.5-1.5-3.2-1.5-5 0-5.1 4.2-9.2 9.3-9.2 2.5 0 4.8 1 6.6 2.7 1.7 1.8 2.7 4.1 2.7 6.5-.1 5.1-4.2 9.3-9.1 9.3zm0-18.7C6.7 2.5 2.4 6.8 2.4 12.1c0 1.8.5 3.5 1.4 5L2 22l5-1.3c1.4.8 3 1.2 4.6 1.2h0c5.3 0 9.7-4.3 9.7-9.6 0-2.6-1-5-2.8-6.8-1.9-1.8-4.3-2.8-6.9-2.8z"
            />
          </svg>
        </a>
        <a
          class="social"
          href="https://www.instagram.com/r.e.g.i.n.u.s.h.k.a"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          title="Instagram"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"
            />
          </svg>
        </a>
      </nav>
    </div>
  </header>

  <main class="page">
    <img
      class="cover"
      src="/totitki.jpg"
      alt="Тоть Моть — 60 игровых карточек"
      width="1254"
      height="1254"
      decoding="async"
      fetchpriority="high"
    />
    <p class="lead">
      60 игровых карточек для тёплых минут вместе.<br />
      Маленькая коробочка большого счастья.
    </p>
  </main>

  <footer class="site-footer">
    <div class="site-footer__inner">
      <p class="logo logo--footer">Тоть Моть</p>
      <p class="site-footer__note">© ${new Date().getFullYear()} totimotiki.ru</p>
    </div>
  </footer>
`;
