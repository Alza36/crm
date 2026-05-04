const pages = document.querySelectorAll('.page');

function nav(id) {
  pages.forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

/* MOCK DATA */
const state = {
  clientes: [
    { id:1, nome:'Ana Silva', telefone:'9999-1111' },
    { id:2, nome:'Bruno Costa', telefone:'9999-2222' },
    { id:3, nome:'Carlos Souza', telefone:'9999-3333' }
  ]
};

/* RENDER CLIENTES */
function renderClientes() {
  const el = document.getElementById('clientes-lista');

  el.innerHTML = state.clientes.map(c => `
    <div class="cli-card">
      <strong>${c.nome}</strong><br>
      ${c.telefone}
    </div>
  `).join('');
}

/* ALFABETO */
function initAlfabeto() {
  const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const el = document.getElementById('alfabeto');

  el.innerHTML = letras.map(l =>
    `<div class="alfa-btn">${l}</div>`
  ).join('');
}

/* INIT */
renderClientes();
initAlfabeto();