// ヒーロー内ナビが画面外に出たら追従バーを表示し、現在のセクションを強調します。
(() => {
  const heroNav = document.querySelector(".nav");
  const bar = document.querySelector(".sticky-nav");
  if (!heroNav || !bar) return;

  // ページ内リンクだけを現在地の判定対象にします。
  const targets = [...bar.querySelectorAll('a[href^="#"]')]
    .map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter((target) => target.section);

  let scheduled = false;

  const update = () => {
    scheduled = false;
    bar.hidden = heroNav.getBoundingClientRect().bottom > 0;
    if (!targets.length) return;

    // アンカー移動直後の見出し位置より少し下を判定ラインにします。
    const line = Math.max(160, window.innerHeight * 0.3);
    let current = null;
    for (const target of targets) {
      if (target.section.getBoundingClientRect().top <= line) current = target;
    }

    // 末尾のセクションは判定ラインまで届かないことがあるため、最下部で選びます。
    const atBottom =
      window.scrollY > 0 &&
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom) current = targets[targets.length - 1];

    for (const target of targets) {
      if (target === current) target.link.setAttribute("aria-current", "location");
      else target.link.removeAttribute("aria-current");
    }
  };

  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(update);
  };

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("pageshow", schedule);
  update();
})();
