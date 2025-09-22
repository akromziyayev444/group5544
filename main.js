
let h1 = document.querySelector("h1");
setInterval(() => {
  h1.innerHTML = `${moment().format('LTS')}`;
}, 1000);
