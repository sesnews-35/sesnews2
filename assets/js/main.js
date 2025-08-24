document.addEventListener('DOMContentLoaded', () => {
  fetch('news.json')
    .then(r => r.json())
    .then(data => {
      let c = document.getElementById('news-container');
      data.slice(0, 15).forEach(n => {
        let a = document.createElement('article');
        a.innerHTML = `
          ${n.img ? `<img src='${n.img}' alt='${n.title}'>` : ''}
          <h2>${n.title}</h2>
          <p><small>${n.date}</small></p>
          <p>${n.summary}</p>
          <a href='news.html?id=${n.id}'>বিস্তারিত</a>
        `;
        c.appendChild(a);
      });
    });
});