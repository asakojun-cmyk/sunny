/* 理論家一覧：検索窓の下の系統名を押すと、その系統の人だけを残す。もう一度押すか「すべて表示」で戻る */
(function () {
  var legend = document.querySelector(".x-find .x-kei");
  var cards = Array.prototype.slice.call(document.querySelectorAll(".x-ichiran .tgrid > li[data-kei]"));
  if (!legend || !cards.length) return;

  var buttons = Array.prototype.map.call(legend.querySelectorAll("li"), function (li) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = li.textContent;
    b.setAttribute("aria-pressed", "false");
    b.setAttribute("data-kei", li.className);
    li.textContent = "";
    li.appendChild(b);
    return b;
  });
  legend.setAttribute("aria-label", "理論の系統でしぼりこむ");

  var state = document.createElement("p");
  state.className = "x-kei-state";
  var text = document.createElement("span");
  text.setAttribute("role", "status");
  var all = document.createElement("button");
  all.type = "button";
  all.textContent = "すべて表示";
  all.hidden = true;
  state.appendChild(text);
  state.appendChild(all);
  legend.parentNode.insertBefore(state, legend.nextSibling);

  var now = "";
  function show(kei) {
    now = kei;
    var n = 0, name = "";
    cards.forEach(function (c) {
      var on = !kei || c.getAttribute("data-kei") === kei;
      c.hidden = !on;
      if (on) n++;
    });
    buttons.forEach(function (b) {
      var on = b.getAttribute("data-kei") === kei;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      if (on) name = b.textContent;
    });
    text.textContent = kei ? name + "の" + n + "人を表示中" : "系統の名前を押すと、しぼりこめます";
    all.hidden = !kei;
  }
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var kei = b.getAttribute("data-kei");
      show(now === kei ? "" : kei);
    });
  });
  all.addEventListener("click", function () { show(""); buttons[0].focus({ preventScroll: true }); });
  show("");
})();
