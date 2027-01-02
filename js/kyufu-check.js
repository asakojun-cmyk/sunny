/* 専門実践教育訓練給付金:対象になりそうかの目安チェック(最終判定はハローワーク) */
(function () {
  "use strict";
  var root = document.getElementById("kyufu-check");
  if (!root) return;
  var p = document.getElementById("kc-period"),
    s = document.getElementById("kc-status"),
    u = document.getElementById("kc-used"),
    go = document.getElementById("kc-go"),
    out = document.getElementById("kc-out");

  function show(kind, title, lines) {
    out.className = "kc-out kc-out--" + kind;
    out.innerHTML = "";
    var h = document.createElement("p");
    h.className = "kc-out__title";
    h.textContent = title;
    out.appendChild(h);
    lines.forEach(function (t) {
      var e = document.createElement("p");
      e.textContent = t;
      out.appendChild(e);
    });
    var last = document.createElement("p");
    last.className = "kc-out__note";
    last.textContent = "これは目安です。対象になるかどうかは、ハローワークで確認できます。";
    out.appendChild(last);
    if (kind === "yes") {
      /* 対象になりそうな人だけ、次の一歩（説明会）へ */
      var nx = document.createElement("p");
      nx.className = "kc-out__next";
      nx.innerHTML = '次は、<wbr>気になる<wbr>学校の<wbr>説明会を<wbr>のぞいてみよう。<br><small>給付金の<wbr>対象かどうかは、<wbr>コースごとに<wbr>ちがいます。</small><br><a class="button button--primary" data-ev="kyufu_check_setsumeikai" href="../../schools/compare/#apply-h">6校の<wbr>説明会を<wbr>見てみよう <span aria-hidden="true" class="arw">▶︎</span></a>';
      out.appendChild(nx);
    }
    out.hidden = false;
    if (typeof window.gtag === "function") window.gtag("event", "kyufu_check", { result: kind });
  }

  var SHOUKAI = "ハローワークに「教育訓練給付金支給要件照会票」を出すと調べてもらえます。窓口・郵送・電子申請・代理の人で出せます。電話では受け付けていません。";
  var TOKUTEN = root.getAttribute("data-tokuten") || "";

  go.addEventListener("click", function () {
    if (!p.value || !s.value || !u.value) {
      out.className = "kc-out kc-out--ask";
      out.textContent = "3つとも選んでから、もう一度押してください。";
      out.hidden = false;
      return;
    }
    /* 前に使った人は、前回の受講開始日より後の期間だけで3年以上(それより前は数えない) */
    var used = u.value !== "never";
    var need = used ? 3 : 2;
    var unknown = p.value === "unknown";
    var years = { none: 0, lt2: 1, y2: 2, y3: 3 }[p.value];
    var no = [];
    if (u.value === "in3") no.push("今回の受講開始日の前日から3年以内に教育訓練給付金を受けていると、支給されません。");
    if (!unknown && years < need) {
      no.push(
        used
          ? "前に使った人は、前回の受講開始日より後の期間だけで、3年以上必要です。"
          : years === 0
          ? "雇用保険に入っていた期間がないと、対象になりません。"
          : "雇用保険に入っていた期間が、" + need + "年以上必要です。"
      );
    }
    if (no.length) {
      if (TOKUTEN) no.push(TOKUTEN);
      show("no", "対象にならない可能性が高いです", no);
      return;
    }
    var kikan = [
      used
        ? "前に使った人は、前回の受講開始日より後の期間だけで、3年以上必要です。"
        : "はじめて使う人は、雇用保険に入っていた期間が2年以上必要です。",
      "自分の期間は、" + SHOUKAI
    ];
    if (s.value === "over1") {
      show("maybe", "そのままでは対象になりませんが、確認をおすすめします", [
        "仕事を辞めてから受講開始まで、1年以内であることが条件です。",
        "ただし、妊娠・出産・育児などで受講を始められなかった人は、ハローワークで手続きをしていれば、この期間を最長20年まで延ばせる制度があります。"
      ].concat(unknown ? kikan : used ? [kikan[0]] : []));
      return;
    }
    if (unknown) {
      show("maybe", "期間がわかると、対象になりそうかがわかります", kikan);
      return;
    }
    show("yes", "対象になる可能性があります", (
      used
        ? ["前回の受講開始日より後の期間だけで、3年以上あることが条件です。はっきりしないときは、" + SHOUKAI]
        : []
    ).concat(s.value === "in1" ? ["受講を始める日が、仕事を辞めてから1年以内であることが条件です。"] : []).concat([
      "ハローワークでの手続きが必要です。手続きの締め切りは、受講開始の2週間前までです。期限を過ぎると受け取れません。",
      "余裕をもって、1か月前にはハローワークに相談しておくと安心です。"
    ]));
  });
})();
