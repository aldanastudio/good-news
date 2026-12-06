const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");

const article = articles.find(function (item) {
  return item.slug === slug;
});

const container = document.getElementById("article");
const relatedContainer = document.getElementById("related");

if (article) {
  document.title = article.title + " — Good News";
    document.getElementById("meta-description").setAttribute("content", article.excerpt);

    container.innerHTML = `
    <p class="card-category">${createCategoryLinks(article)}</p>
    <h1 class="article-title">${article.title}</h1>
    <p class="article-excerpt">${article.excerpt}</p>
    <p class="article-meta">By ${article.author} · ${article.date}</p>
    ${createImage(article, "article-image", false)}
    ${article.imageCredit ? `<p class="image-credit">${article.imageCredit}</p>` : ""}
    <div class="article-content">${article.content}</div>
    <p class="article-source">
      Source: <a href="${article.sourceUrl}" target="_blank" rel="noopener">${article.sourceName}</a>
    </p>
  `;

  const others = articles
    .filter(function (item) {
      return item.slug !== article.slug;
    })
    .sort(function (a, b) {
      return new Date(b.date) - new Date(a.date);
    });

  function sharesCategory(item) {
    return item.categories.some(function (category) {
      return article.categories.includes(category);
    });
  }

  const sameCategory = others.filter(sharesCategory);

  const otherCategories = others.filter(function (item) {
    return !sharesCategory(item);
  });

  const related = [...sameCategory, ...otherCategories].slice(0, 3);

  if (related.length > 0) {
    relatedContainer.innerHTML = `
      <h2 class="section-title">Keep reading</h2>
      <div class="stories-grid">${related.map(createCard).join("")}</div>
    `;
  }
} else {
  container.innerHTML = `
    <h1 class="article-title">Story not found</h1>
    <p><a href="index.html">Back to Good News</a></p>
  `;
}