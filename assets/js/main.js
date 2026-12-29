/* =============================================================
   ORTOLIGÁVEL — Comportamento
   Sem dependências. Tudo progressivo: se o JS falhar,
   o conteúdo continua legível e os links continuam funcionando.
   ============================================================= */
(function () {
  "use strict";

  var C = window.ORTO || {};
  var faltando = function (v) { return !v || /^\[.*\]$/.test(String(v).trim()); };

  /* ---------- Preenche os dados de contato ---------- */
  function texto(valor) {
    if (faltando(valor)) {
      return '<span class="falta" title="Preencha em assets/js/config.js">' +
        String(valor || "a preencher").replace(/[\[\]]/g, "") + "</span>";
    }
    return valor;
  }

  function linkZap(uni) {
    // Link de rastreamento da clínica: contabiliza o clique e redireciona
    // para o WhatsApp. Tem precedência sobre o wa.me montado aqui, que
    // segue como reserva caso o encurtador saia do ar.
    if (!faltando(C.linkWhatsapp)) return C.linkWhatsapp;
    var num = uni && uni.whatsapp;
    var msg = encodeURIComponent(C.msgWhatsapp || "Olá! Gostaria de agendar uma avaliação.");
    if (faltando(num)) return "#unidades";
    return "https://wa.me/" + String(num).replace(/\D/g, "") + "?text=" + msg;
  }

  // Preenche qualquer elemento marcado com data-orto="chave"
  document.querySelectorAll("[data-orto]").forEach(function (el) {
    var chave = el.getAttribute("data-orto");
    var uniId = el.getAttribute("data-uni");
    var uni = uniId && (C.unidades || []).filter(function (u) { return u.id === uniId; })[0];

    if (chave === "zap-href") { el.setAttribute("href", linkZap(uni || (C.unidades || [])[0])); return; }
    if (chave === "maps-href") {
      var m = uni && uni.mapsUrl;
      if (faltando(m)) { el.setAttribute("href", "#unidades"); el.setAttribute("aria-disabled", "true"); }
      else { el.setAttribute("href", m); }
      return;
    }
    if (chave === "instagram-href") {
      var ig = (uni && uni.instagram) || C.instagram;
      if (faltando(ig)) { el.setAttribute("href", "#unidades"); el.setAttribute("aria-disabled", "true"); }
      else { el.setAttribute("href", ig); }
      return;
    }
    if (chave === "mapa-src") {
      var g = uni && uni.geo;
      if (!g || faltando(g.lat) || faltando(g.lng)) return; // sem coordenadas: iframe fica vazio
      var q = encodeURIComponent(g.lat + "," + g.lng);
      el.setAttribute("src", "https://www.google.com/maps?q=" + q + "&z=16&output=embed");
      return;
    }
    if (chave === "email-href") {
      if (faltando(C.email)) { el.setAttribute("href", "#"); el.setAttribute("aria-disabled", "true"); }
      else { el.setAttribute("href", "mailto:" + C.email); }
      return;
    }
    var valor = uni ? uni[chave] : C[chave];
    el.innerHTML = texto(valor);
  });

  /* ---------- Header: sombra ao rolar ---------- */
  var hdr = document.querySelector(".hdr");
  if (hdr) {
    var marcaScroll = function () { hdr.classList.toggle("is-stuck", window.scrollY > 8); };
    marcaScroll();
    window.addEventListener("scroll", marcaScroll, { passive: true });
  }

  /* ---------- Menu mobile ---------- */
  var menu = document.getElementById("menu");
  var abrir = document.querySelector(".burger");
  var fechar = document.querySelector(".menu__close");

  function alternaMenu(estado) {
    if (!menu) return;
    menu.classList.toggle("is-open", estado);
    document.body.style.overflow = estado ? "hidden" : "";
    if (abrir) abrir.setAttribute("aria-expanded", String(estado));
    if (estado) { var l = menu.querySelector("a"); if (l) l.focus(); }
    else if (abrir) { abrir.focus(); }
  }
  if (abrir) abrir.addEventListener("click", function () { alternaMenu(true); });
  if (fechar) fechar.addEventListener("click", function () { alternaMenu(false); });
  if (menu) {
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) alternaMenu(false);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu && menu.classList.contains("is-open")) alternaMenu(false);
  });

  /* ---------- Carrosséis por trilho ---------- */
  document.querySelectorAll("[data-trilho]").forEach(function (grupo) {
    var trilho = grupo.querySelector(".trilho");
    var ant = grupo.querySelector("[data-nav='ant']");
    var prox = grupo.querySelector("[data-nav='prox']");
    if (!trilho || !ant || !prox) return;

    function passo() {
      var item = trilho.querySelector(":scope > *");
      return item ? item.getBoundingClientRect().width + 19 : 320;
    }
    function atualiza() {
      // O trilho tem padding lateral, então o scroll em repouso não é zero.
      // A tolerância acompanha esse padding em vez de um valor fixo.
      var folga = parseFloat(getComputedStyle(trilho).paddingLeft) || 0;
      var max = trilho.scrollWidth - trilho.clientWidth - folga - 2;
      ant.disabled = trilho.scrollLeft <= folga + 2;
      prox.disabled = trilho.scrollLeft >= max;
    }
    ant.addEventListener("click", function () { trilho.scrollBy({ left: -passo(), behavior: "smooth" }); });
    prox.addEventListener("click", function () { trilho.scrollBy({ left: passo(), behavior: "smooth" }); });
    trilho.addEventListener("scroll", atualiza, { passive: true });
    window.addEventListener("resize", atualiza);
    // Reavalia após o layout e as imagens assentarem, senão as larguras
    // ainda são zero e os botões começam no estado errado.
    atualiza();
    window.addEventListener("load", atualiza);
    setTimeout(atualiza, 350);
  });

  /* ---------- Depoimentos: palco com destaque central ---------- */
  var palco = document.getElementById("depoPalco");
  if (palco) {
    var fichas = [].slice.call(palco.querySelectorAll(".depo__card"));
    var atual = 0;

    // Distância circular até o centro: -1 e 1 são os vizinhos visíveis,
    // o resto fica fora do palco.
    function posiciona() {
      var n = fichas.length;
      fichas.forEach(function (ficha, i) {
        var d = i - atual;
        if (d > n / 2) d -= n;
        if (d < -n / 2) d += n;
        ficha.setAttribute("data-pos", Math.abs(d) <= 1 ? String(d) : "fora");
        // Só o central entra na ordem de tabulação.
        var play = ficha.querySelector(".depo__play");
        if (play) play.tabIndex = d === 0 ? 0 : -1;
      });
    }
    function anda(passo) {
      atual = (atual + passo + fichas.length) % fichas.length;
      posiciona();
    }

    document.querySelectorAll("[data-depo-nav]").forEach(function (b) {
      b.addEventListener("click", function () {
        anda(b.getAttribute("data-depo-nav") === "prox" ? 1 : -1);
      });
    });
    // Clicar num vizinho traz ele para o centro em vez de abrir o vídeo.
    palco.addEventListener("click", function (e) {
      var ficha = e.target.closest(".depo__card");
      if (!ficha) return;
      var pos = ficha.getAttribute("data-pos");
      if (pos === "-1" || pos === "1") { e.stopPropagation(); anda(Number(pos)); }
    }, true);

    posiciona();
  }

  /* ---------- Lightbox de depoimentos em vídeo ---------- */
  var lightbox = document.getElementById("depoLightbox");
  var lightboxFrame = document.getElementById("depoLightboxFrame");
  var lightboxClose = document.getElementById("depoLightboxClose");

  function abreDepoimento(id) {
    if (!lightbox || !lightboxFrame || !id) return;
    lightboxFrame.innerHTML =
      '<iframe src="https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1" ' +
      'width="100%" height="100%" title="Depoimento em vídeo" ' +
      'allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }
  function fechaDepoimento() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
    lightboxFrame.innerHTML = "";
  }
  document.querySelectorAll("[data-depo]").forEach(function (btn) {
    btn.addEventListener("click", function () { abreDepoimento(btn.getAttribute("data-depo")); });
  });
  if (lightboxClose) lightboxClose.addEventListener("click", fechaDepoimento);
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) fechaDepoimento();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox && lightbox.classList.contains("is-open")) fechaDepoimento();
  });

  /* ---------- Revelação no scroll ---------- */
  var alvos = document.querySelectorAll(".rev");
  if (alvos.length && "IntersectionObserver" in window &&
      !window.matchMedia("(prefers-reduced-motion:reduce)").matches) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); obs.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    alvos.forEach(function (a) { obs.observe(a); });
  } else {
    alvos.forEach(function (a) { a.classList.add("is-in"); });
  }

  /* ---------- Ano no rodapé ---------- */
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();
