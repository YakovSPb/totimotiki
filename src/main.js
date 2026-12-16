import './styles.css';

document.querySelector('#app').innerHTML = `
  <header class="site-header">
    <div class="site-header__inner">
      <a class="logo" href="/">Тоть Моть</a>
      <a class="header-link" href="mailto:hello@totimotiki.ru">Написать</a>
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
