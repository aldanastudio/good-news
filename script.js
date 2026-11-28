const sortedArticles = [...articles].sort(function (a, b) {
  return new Date(b.date) - new Date(a.date);
});

const featured = sortedArticles[0];
const secondary = sortedArticles.slice(1, 4);
const more = sortedArticles.slice(4);

function createFeatured(article) {
  const image = createImage(article, "featured-image", false);
  const imageLink = image
    ? `<a class="image-link" href="article.html?slug=${article.slug}">${image}</a>`
    : "";

  return `
    <article class="featured">
      <p class="card-category">${createCategoryLinks(article)}</p>
      <h2 class="featured-title">
        <a href="article.html?slug=${article.slug}">${article.title}</a>
      </h2>
      ${imageLink}
      <p class="featured-excerpt">${article.excerpt}</p>
      <p class="card-date">${article.date}</p>
    </article>
  `;
}

document.getElementById("featured").innerHTML = createFeatured(featured);
document.getElementById("secondary").innerHTML = secondary.map(createCard).join("");
document.getElementById("more").innerHTML = more.map(createCard).join("");