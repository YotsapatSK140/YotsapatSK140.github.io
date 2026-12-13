/*
  The parts shared by every page: the tabs at the top and the "Contact me" band.
  Edit them here and all pages change.
*/
(function () {
  // Tabs, from left to right. To add a page, add one line here.
  var PAGES = [
    { file: 'index.html', label: 'Home' },
    { file: 'research.html', label: 'Research' },
    { file: 'interest.html', label: 'Interest' },
    { file: 'profile.html', label: 'Profile' }
  ];

  var CONTACT = `
    <h2><span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg></span>Contact me</h2>
    <p>
      Email: <a href="mailto:yotsapatsk140@gmail.com">yotsapatsk140@gmail.com</a><br>
      LinkedIn: <a href="https://www.linkedin.com/in/yotsapatsk140">linkedin.com/in/yotsapatsk140</a>
    </p>
    <p class="footnote">Built with help from Claude.</p>
  `;

  // Makes "profile.html" and "profile" match, and treats "/" as the home page.
  function pageName(path) {
    return path.split('/').pop().replace(/\.html$/, '') || 'index';
  }

  var current = pageName(location.pathname);

  var nav = document.getElementById('site-nav');
  if (nav) {
    nav.innerHTML = PAGES.map(function (page) {
      var active = pageName(page.file) === current ? ' aria-current="page"' : '';
      return '<a href="' + page.file + '"' + active + '>' + page.label + '</a>';
    }).join('');
  }

  var footer = document.getElementById('contact');
  if (footer) {
    footer.innerHTML = CONTACT;
  }
})();
