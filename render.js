function createCategoryLinks(article) {
  return article.categories.map(function (category) {
    return `<a href="explore.html?category=${category}">${category}</a>`;
  }).join(" · ");
}

function createImage(article, className, lazy = true) {
  if (!article.image) return "";

  return `<img
    class="${className}"
    src="${article.image}"
    alt="${article.imageAlt || ""}"
    width="1600"
    height="900"
    ${lazy ? 'loading="lazy"' : ""}
  >`;
}

function createCard(article) {
  const image = createImage(article, "card-image");
  const imageLink = image
    ? `<a class="image-link" href="article.html?slug=${article.slug}">${image}</a>`
    : "";

  return `
    <article class="card">
      <p class="card-category">${createCategoryLinks(article)}</p>
      <h2 class="card-title">
        <a href="article.html?slug=${article.slug}">${article.title}</a>
      </h2>
      ${imageLink}
      <p class="card-excerpt">${article.excerpt}</p>
      <p class="card-date">${article.date}</p>
    </article>
  `;
}