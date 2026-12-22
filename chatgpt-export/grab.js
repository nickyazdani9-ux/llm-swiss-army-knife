// chatgpt-export: save one ChatGPT conversation as text.
//
// ChatGPT only keeps the messages near the screen in the page, so this scrolls
// the whole conversation top to bottom and collects each message as it appears.
// Maths is turned back into its LaTeX source. Nothing leaves the browser.
//
// This file is the readable source. Run ../build.sh to produce bookmarklet.txt.
(async () => {
  try {
    const S = "[data-message-author-role]",
      z = (m) => new Promise((r) => setTimeout(r, m));
    const f = document.querySelector(S);
    if (!f) {
      alert("No messages found on this page");
      return;
    }
    let sc = f.parentElement;
    while (sc && sc !== document.body) {
      const o = getComputedStyle(sc).overflowY;
      if (
        (o === "auto" || o === "scroll") &&
        sc.scrollHeight > sc.clientHeight + 50
      )
        break;
      sc = sc.parentElement;
    }
    if (!sc || sc === document.body) sc = document.scrollingElement;
    const box = document.createElement("div");
    box.style.cssText = "position:fixed;left:-99999px;top:0;width:600px";
    document.body.appendChild(box);
    const tip = document.createElement("div");
    tip.style.cssText =
      "position:fixed;z-index:999999;top:8px;left:8px;background:black;color:white;padding:6px 10px;font:14px sans-serif;border-radius:6px";
    document.body.appendChild(tip);
    const got = new Map();
    const grab = () => {
      document.querySelectorAll(S).forEach((e) => {
        const c = e.cloneNode(true);
        c.querySelectorAll(".katex").forEach((k) => {
          const x = k.querySelector("annotation");
          if (x) k.replaceWith("$" + x.textContent + "$");
        });
        box.appendChild(c);
        const t = c.innerText.trim();
        c.remove();
        const id = e.dataset.messageId || t.slice(0, 80);
        const p = got.get(id);
        if (!p || t.length > p.t.length)
          got.set(id, { r: e.dataset.messageAuthorRole, t });
      });
      tip.textContent = "Grabbing... " + got.size + " messages. Hands off.";
    };
    tip.textContent = "Going to the top...";
    let h = -1,
      same = 0;
    for (let i = 0; i < 60 && same < 3; i++) {
      sc.scrollTop = 0;
      await z(700);
      if (sc.scrollHeight === h && sc.scrollTop < 2) same++;
      else same = 0;
      h = sc.scrollHeight;
    }
    let still = 0;
    for (let i = 0; i < 4000 && still < 4; i++) {
      grab();
      const b = sc.scrollTop;
      sc.scrollTop = b + sc.clientHeight * 0.6;
      await z(450);
      if (sc.scrollTop <= b + 1) still++;
      else still = 0;
    }
    grab();
    box.remove();
    tip.remove();
    const t = [...got.values()]
      .map((m) => (m.r === "user" ? "USER" : "GPT") + ":\n" + m.t)
      .join("\n\n-----\n\n");
    const save = () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([t], { type: "text/plain" }));
      a.download = "gpt-chat.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
    };
    const ov = document.createElement("div");
    ov.style.cssText =
      "position:fixed;z-index:999999;inset:0;background:white;color:black;padding:12px;display:flex;flex-direction:column;gap:8px;font:16px sans-serif";
    const hd = document.createElement("div");
    hd.textContent = got.size + " messages, " + t.length + " characters";
    const ta = document.createElement("textarea");
    ta.value = t;
    ta.style.cssText =
      "flex:1;font:12px monospace;color:black;background:white";
    const mk = (l, fn) => {
      const b = document.createElement("button");
      b.textContent = l;
      b.style.cssText =
        "padding:14px;font:16px sans-serif;background:black;color:white;border-radius:8px";
      b.onclick = fn;
      return b;
    };
    ov.append(
      hd,
      mk("Download gpt-chat.txt", save),
      mk("Copy all", () => {
        ta.select();
        navigator.clipboard.writeText(t).then(
          () => (hd.textContent = "Copied " + t.length + " characters"),
          () => {
            document.execCommand("copy");
            hd.textContent = "Copied (fallback)";
          },
        );
      }),
      ta,
      mk("Close", () => ov.remove()),
    );
    document.body.appendChild(ov);
  } catch (e) {
    alert("Grab failed: " + e);
  }
})();
