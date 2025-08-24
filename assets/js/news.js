document.addEventListener('DOMContentLoaded', () => {
  let p = new URLSearchParams(window.location.search);
  let id = p.get('id');
  fetch('news.json')
    .then(r => r.json())
    .then(data => {
      let n = data.find(x => x.id == id);
      if (n) {
        document.getElementById('single-news').innerHTML = `
          <h1>${n.title}</h1>
          <p><small>${n.date}</small></p>
          ${n.img ? `<img src='${n.img}' style='max-width:100%;'>` : ''}
          <p>${n.body}</p>
        `;
      }
    });
});