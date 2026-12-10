(function () {
  // Data de hoje (dd/mm/aaaa)
  var d = new Date();
  var hoje = ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" + d.getFullYear();
  document.querySelectorAll(".js-hoje").forEach(function (el) { el.textContent = hoje; });

  // LINKS DE CHECKOUT: cole aqui o link completo de cada kit (ex.: "https://pagamentosprotegidos.com/checkout/123456:1").
  // Enquanto estiver vazio, o botão só leva para a seção de ofertas. As UTMs da página são repassadas ao checkout.
  var CHECKOUT = {
    "1": "https://armax.mycartpanda.com/checkout/215193761:1",
    "2": "https://armax.mycartpanda.com/checkout/215193762:1",
    "3": "https://armax.mycartpanda.com/checkout/215193763:1"
  };
  var btn = document.getElementById("btn-comprar");
  function kitAtual() {
    var r = document.querySelector('input[name="kit"]:checked');
    return r ? r.value : "2";
  }
  function urlCheckout(kit) {
    var link = CHECKOUT[kit];
    if (!link) return "#oferta";
    var u = new URL(link);
    var q = new URLSearchParams(window.location.search);
    q.forEach(function (v, k) { if (!u.searchParams.has(k)) u.searchParams.append(k, v); });
    return u.toString();
  }
  var kitImg = document.getElementById("kit-img");
  var kitAlt = { "1": "1 ArPlus 3 em 1", "2": "Kit com 2 ArPlus 3 em 1", "3": "Kit com 3 ArPlus 3 em 1" };
  ["1", "2", "3"].forEach(function (n) { var im = new Image(); im.src = "media/kit" + n + ".jpg"; });
  function atualiza() {
    var kit = kitAtual();
    if (btn) btn.href = urlCheckout(kit);
    if (kitImg && kitAlt[kit]) { kitImg.src = "media/kit" + kit + ".jpg"; kitImg.alt = kitAlt[kit]; }
    document.querySelectorAll(".kit").forEach(function (k) {
      var i = k.querySelector("input");
      k.classList.toggle("is-on", !!(i && i.checked));
    });
  }
  document.querySelectorAll('input[name="kit"]').forEach(function (r) { r.addEventListener("change", atualiza); });
  if (btn) btn.addEventListener("click", function () { btn.href = urlCheckout(kitAtual()); });
  atualiza();

  // Vídeos em loop: só tocam quando estão na tela (economiza dados no celular)
  var vids = document.querySelectorAll("video.loop");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else { v.pause(); }
      });
    }, { rootMargin: "200px 0px" });
    vids.forEach(function (v) { io.observe(v); });
  }
})();
