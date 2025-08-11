
//login
function verificarLogin() {
  const user = localStorage.getItem("usuarioLogado");
  if (!user) {
    window.location.href = "/login/login.html";
  }
}

//cadastro
function cadastro() {
  const email = document.getElementById("cadastroEmail").value.trim();
  const senha = document.getElementById("cadastroSenha").value.trim();

  if (!email || !senha) {
    alert("Preencha todos os campos!");
    return;
  }
  o
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  if (usuarios.some(user => user.email === email)) {
    alert("Este e-mail já está cadastrado!");
    return;
  }

  usuarios.push({ email, senha });
  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  alert("Cadastro realizado com sucesso!");
  window.location.href = "/login/login.html";
}

//login
function login() {
  const email = document.getElementById("loginEmail").value.trim();
  const senha = document.getElementById("loginSenha").value.trim();

  if (!email || !senha) {
    alert("Preencha todos os campos!");
    return;
  }

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  const usuarioEncontrado = usuarios.find(
    user => user.email === email && user.senha === senha
  );

  if (usuarioEncontrado) {
    localStorage.setItem("usuarioLogado", email);
    alert("Login realizado com sucesso!");
    window.location.href = "/index.html";
  } else {
    alert("E-mail ou senha incorretos!");
  }
}

//logout
function logout() {
  localStorage.removeItem("usuarioLogado");
  window.location.href = "/login/login.html";
}


//carrinho
function adicionarAoCarrinho(nome, preco, imagem, quantidade = 1) {
  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  const idx = carrinho.findIndex(item => item.nome === nome);
  if (idx > -1) {
    carrinho[idx].quantidade += quantidade;
  } else {
    carrinho.push({ nome, preco, imagem, quantidade });
  }
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  alert(`"${nome}" adicionado ao carrinho. Quantidade atual: ${carrinho[idx > -1 ? idx : carrinho.length - 1].quantidade}`);
}

function mostrarCarrinho() {
  const list = document.getElementById("listaCarrinho");
  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  list.innerHTML = "";
  carrinho.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${item.imagem}" alt="${item.nome}" width="50">
      <strong>${item.nome}</strong>
      <span>${item.preco}</span>
      <span>Qtd: ${item.quantidade}</span>
      <button onclick="removerItemCarrinho('${item.nome}')">Remover</button>
    `;
    list.appendChild(li);
  });
}

function removerItemCarrinho(nome) {
  let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
  carrinho = carrinho.filter(item => item.nome !== nome);
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  mostrarCarrinho();
}

function finalizarCompra() {
  if (confirm("Deseja confirmar o pagamento?")) {
    localStorage.removeItem("carrinho");
    window.location.href = "/pagamento/pagamento.html";
  }
}

//favoritos
function toggleFavorito(nome, preco, imagem, btn) {
  const favs = JSON.parse(localStorage.getItem("favoritos")) || [];
  const idx = favs.findIndex(item => item.nome === nome);
  if (idx > -1) favs.splice(idx, 1);
  else favs.push({ nome, preco, imagem });
  localStorage.setItem("favoritos", JSON.stringify(favs));
  carregarEstadoFavorito();
}

function carregarEstadoFavorito() {
  const favs = JSON.parse(localStorage.getItem("favoritos")) || [];
  document.querySelectorAll(".btn-fav").forEach(btn => {
    const nome = btn.dataset.nome;
    const heart = btn.querySelector(".heart");
    if (favs.some(i => i.nome === nome)) {
      heart.textContent = "❤️";
      btn.classList.add("favorito");
    } else {
      heart.textContent = "♡";
      btn.classList.remove("favorito");
    }
  });
}

function mostrarFavoritos() {
  const list = document.getElementById("listaFavoritos");
  const favs = JSON.parse(localStorage.getItem("favoritos")) || [];
  list.innerHTML = "";
  favs.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${item.imagem}" alt="${item.nome}" width="50">
      <strong>${item.nome}</strong>
      <span>${item.preco}</span>
      <button onclick="removerFavorito('${item.nome}')">Remover</button>
    `;
    list.appendChild(li);
  });
}

function removerFavorito(nome) {
  let favs = JSON.parse(localStorage.getItem("favoritos")) || [];
  favs = favs.filter(item => item.nome !== nome);
  localStorage.setItem("favoritos", JSON.stringify(favs));
  mostrarFavoritos();
  carregarEstadoFavorito();
}

function removerTodosFavoritos() {
  if (confirm("Remover todos os favoritos?")) {
    localStorage.removeItem("favoritos");
    mostrarFavoritos();
    carregarEstadoFavorito();
  }
}

//iniciar
document.addEventListener("DOMContentLoaded", () => {
  verificarLogin();
  if (document.querySelector(".product-info h1") && localStorage.getItem("produtoAtual")) {
    carregarProduto();
  }
  if (document.querySelectorAll(".btn-fav").length) carregarEstadoFavorito();
  if (document.getElementById("listaCarrinho")) mostrarCarrinho();
  if (document.getElementById("listaFavoritos")) mostrarFavoritos();
});

function toggleMenu() {
  const menu = document.getElementById("dropdownMenu");
  const btn = document.getElementById("menuBtn");

  if (!menu || !btn) return;

  const isOpen = menu.style.display === "block";
  menu.style.display = isOpen ? "none" : "block";
  menu.setAttribute("aria-hidden", isOpen);
  btn.setAttribute("aria-expanded", !isOpen);
}

//menu
document.addEventListener("click", function (e) {
  const menu = document.getElementById("dropdownMenu");
  const btn = document.getElementById("menuBtn");

  if (!menu || !btn) return;

  if (!menu.contains(e.target) && !btn.contains(e.target)) {
    menu.style.display = "none";
    menu.setAttribute("aria-hidden", true);
    btn.setAttribute("aria-expanded", false);
  }
});
//carrousel
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");
  let currentIndex = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
  }

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  });
});

//saibamais
function abrirSaibaMais(nome, preco, imagem, descricao, oldpreco = '', desconto = '', rating = '', reviews = '', seller = '', frete = '') {
  const prod = {
    nome: nome || '',
    preco: preco || '',
    imagem: imagem || '',
    descricao: descricao || '',
    oldpreco: oldpreco || '',
    desconto: desconto || '',
    rating: rating || '',
    reviews: reviews || '',
    seller: seller || '',
    frete: frete || '',
    thumbs: [imagem]
  };
  localStorage.setItem("produtoAtual", JSON.stringify(prod));
  window.location.href = "/saibamais/saibamais.html";
}
function carregarProduto() {
  const data = JSON.parse(localStorage.getItem("produtoAtual"));
  if (!data) return;


  const productNameEl = document.getElementById("productName");
  const oldTitleEl = document.querySelector(".product-info h1");
  if (productNameEl) productNameEl.textContent = data.nome || 'Produto';
  else if (oldTitleEl) oldTitleEl.innerHTML = `<span class="label-official">Oficial</span> ${data.nome}`;


  const currentPriceEl = document.getElementById("currentPrice") || document.querySelector(".current-price");
  if (currentPriceEl) currentPriceEl.textContent = data.preco || 'R$0,00';


  const oldPriceEl = document.getElementById("oldPrice");
  const discountEl = document.getElementById("discount");
  if (oldPriceEl) {
    if (data.oldpreco) { oldPriceEl.style.display = 'inline-block'; oldPriceEl.textContent = data.oldpreco; }
    else oldPriceEl.style.display = 'none';
  }
  if (discountEl) {
    if (data.desconto) { discountEl.style.display = 'inline-block'; discountEl.textContent = data.desconto; }
    else discountEl.style.display = 'none';
  }


  const mainImg = document.querySelector(".main-image");
  if (mainImg) mainImg.src = data.imagem || '/img/placeholder-400.png';

  const thumbsWrap = document.getElementById("thumbs") || document.querySelector(".thumbs");
  if (thumbsWrap) {
    thumbsWrap.innerHTML = '';
    const thumbs = data.thumbs && data.thumbs.length ? data.thumbs : [data.imagem];
    thumbs.forEach((t, i) => {
      const img = document.createElement('img');
      img.src = t || data.imagem;
      img.alt = `${data.nome} ${i + 1}`;
      if (i === 0) img.classList.add('active');
      img.addEventListener('click', () => {
        if (document.querySelectorAll('#thumbs img').length) document.querySelectorAll('#thumbs img').forEach(x => x.classList.remove('active'));
        img.classList.add('active');
        if (mainImg) mainImg.src = img.src;
      });
      thumbsWrap.appendChild(img);
    });
  }

  const shortDescEl = document.getElementById("shortDesc");
  const longDescEl = document.getElementById("longDescription");
  const oldDescEl = document.querySelector(".product-description p");
  if (shortDescEl) shortDescEl.textContent = data.descricao || '—';
  if (longDescEl) longDescEl.textContent = data.descricao || 'Descrição não disponível.';
  else if (oldDescEl) oldDescEl.textContent = data.descricao || 'Descrição não disponível.';

  const freteEl = document.getElementById("freteInfo");
  if (freteEl) freteEl.textContent = data.frete || 'Consulte o frete';
  const sellerName = document.getElementById("sellerName");
  if (sellerName) sellerName.textContent = data.seller || 'EcoBloom';

  const starsEl = document.getElementById('stars');
  const reviewsEl = document.getElementById('reviews');
  if (starsEl) {
    if (data.rating) {
      const ratingNum = Math.min(5, Math.max(0, parseFloat(data.rating) || 0));
      const full = Math.round(ratingNum);
      starsEl.textContent = '★'.repeat(full) + '☆'.repeat(5 - full);
    } else starsEl.textContent = '★★★★★';
  }
  if (reviewsEl) reviewsEl.textContent = data.reviews ? `${data.reviews} Avaliações` : '0 avaliações';

  const freeBadge = document.getElementById('freeShippingBadge');
  if (freeBadge) {
    if ((data.frete || '').toLowerCase().includes('grátis') || (data.frete || '').toLowerCase().includes('gratis')) freeBadge.style.display = 'block';
    else freeBadge.style.display = 'none';
  }

  document.querySelectorAll('.qty-btn').forEach(btn => {

    btn.replaceWith(btn.cloneNode(true));
  });
  document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const op = btn.dataset.op;
      const input = document.getElementById('quantity') || document.querySelector('input[type="number"][id="quantity"]') || document.querySelector('input[type="number"]');
      if (!input) return;
      let v = parseInt(input.value) || 1;
      if (op === 'minus') v = Math.max(1, v - 1);
      else v = v + 1;
      input.value = v;
    });
  });


  if (btnBuy) {
    btnBuy.addEventListener('click', () => {
      window.location.href = '/pagamento/pagamento.html';
    });
  }

  if (btnFav) {
    btnFav.addEventListener('click', () => {
      if (typeof toggleFavorito === 'function') {
        toggleFavorito(data.nome, data.preco, data.imagem, null);
        alert('Atualizado nos favoritos.');
      } else {
        console.warn('Função toggleFavorito não encontrada.');
      }
    });
  }

  const shareBtns = document.querySelectorAll('#btnShare, #sharePage, #btnSharePage');
  shareBtns.forEach(b => b.addEventListener('click', () => compartilharProduto(data)));

}
//home
(function () {
  'use strict';

  const hero = document.getElementById('hero');
  const heroBg = document.querySelector('.hero__bg');
  const btn = document.getElementById('btnComecar');
  const confettiRoot = document.getElementById('confetti-root');

  (function probeBg() {
    try {
      const imgUrl = getComputedStyle(heroBg).backgroundImage.replace(/^url\(["']?/, '').replace(/["']?\)$/, '');
      if (!imgUrl || imgUrl === 'none') { hero.classList.add('no-bg'); return; }
      const img = new Image();
      img.onload = function () { };
      img.onerror = function () { hero.classList.add('no-bg'); };

      img.src = imgUrl;
    } catch (e) { hero.classList.add('no-bg'); }
  })();

  function supportsReducedMotion() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }

  function spawnConfetti(count = 22) {
    if (supportsReducedMotion()) return;
    const pieces = [];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'confetti-piece';
      el.style.left = (10 + Math.random() * 80) + '%';
      el.style.top = (-10 + Math.random() * 10) + '%';
      el.style.width = (6 + Math.random() * 10) + 'px';
      el.style.height = (8 + Math.random() * 14) + 'px';
      el.style.background = ['#66c56b', '#0b5938', '#9fe6b8', '#f7dede'][Math.floor(Math.random() * 4)];
      el.style.opacity = '0.98';
      el.style.transform = 'translateY(0) rotate(0deg)';
      confettiRoot.appendChild(el);
      pieces.push(el);

      requestAnimationFrame(() => {
        const duration = 900 + Math.random() * 700;
        el.style.transition = `transform ${duration}ms cubic-bezier(.2,.85,.25,1), opacity ${duration}ms linear`;
        el.style.transform = `translateY(${60 + Math.random() * 60}vh) rotate(${Math.random() * 720}deg)`;
        el.style.opacity = '0';
      });
    }
    setTimeout(() => pieces.forEach(p => p.remove()), 1500);
  }

  btn.addEventListener('click', function (e) {
    const href = btn.getAttribute('href');
    if (href) e.preventDefault();

    btn.setAttribute('aria-disabled', 'true');
    const prevText = btn.textContent;
    btn.textContent = 'Carregando...';

    spawnConfetti(28);

    setTimeout(() => {
      if (href) window.location.href = href;
      else {
        btn.textContent = prevText;
        btn.removeAttribute('aria-disabled');
      }
    }, 700);
  });

  btn.addEventListener('keydown', function (e) {
    if (e.key === ' ' || e.key === 'Spacebar' || e.key === 'Enter') {
      e.preventDefault(); btn.click();
    }
  });

  if (!supportsReducedMotion()) {
    try {
      btn.animate([
        { transform: 'translateY(8px)', opacity: 0 },
        { transform: 'translateY(0)', opacity: 1 }
      ], { duration: 700, easing: 'cubic-bezier(.2,.8,.25,1)' });
    } catch (e) { }
  }

  window.ECOBLOOM_HOME = window.ECOBLOOM_HOME || {};
  window.ECOBLOOM_HOME.spawnConfetti = spawnConfetti;

})();
//pagamento
