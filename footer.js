const siteFooter = document.getElementById("site-footer");
const currentYear = new Date().getFullYear();

siteFooter.innerHTML = `
  <p>© ${currentYear} Good News. All rights reserved.</p>
  <p>Website by <a href="https://aldanastudio.github.io/aldanastudio/" target="_blank" rel="noopener noreferrer">ALDANASTUDIO</a></p>
`;
