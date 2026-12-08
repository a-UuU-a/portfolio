"use client";

import { useEffect } from "react";

const sizeMessage = "portfolio-p5-size";
const scriptString = (text: string) => JSON.stringify(text).replaceAll("<", "\\u003c");
let runtime: Promise<string> | undefined;

function loadRuntime() {
  return runtime ??= fetch((process.env.NEXT_PUBLIC_BASE_PATH || "") + "/blog/p5-runtime.js").then(response => {
    if (!response.ok) throw new Error("p5.jsを読み込めませんでした。");
    return response.text();
  }).catch(error => { runtime = undefined; throw error; });
}

function frameDocument(library: string, source: string) {
  return `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data: blob:; form-action 'none'; base-uri 'none'">
  <style>body{margin:0;font:14px system-ui}canvas{display:block;max-width:100%;height:auto!important;margin-inline:auto}#error{padding:8px;color:#9c322f;white-space:pre-wrap;overflow-wrap:anywhere}</style>
  </head><body><p id="error" role="alert" hidden></p><script>
  (() => {
    const error = document.getElementById('error');
    const showError = message => { error.textContent = message; error.hidden = false; };
    addEventListener('error', event => showError(event.message || 'スケッチを実行できませんでした。'));
    addEventListener('unhandledrejection', event => showError(String(event.reason)));
    new ResizeObserver(entries => {
      const height = Math.ceil(entries[0].contentRect.height);
      if (height > 0) parent.postMessage({ type: ${scriptString(sizeMessage)}, height }, '*');
    }).observe(document.body);
    function load(code) {
      const script = document.createElement('script');
      script.textContent = code;
      document.head.append(script);
    }
    load(${scriptString(library)});
    load(${scriptString(source)});
  })();
  </script></body></html>`;
}

export default function BlogSketches({ articleId }: { articleId: string }) {
  useEffect(() => {
    let active = true;
    const frames = new Set<HTMLIFrameElement>();
    function resize(event: MessageEvent) {
      if (event.origin !== "null" || event.data?.type !== sizeMessage || !Number.isFinite(event.data.height)) return;
      const frame = Array.from(frames).find(item => item.contentWindow === event.source);
      if (frame) frame.style.height = `${Math.min(560, Math.max(72, event.data.height))}px`;
    }
    window.addEventListener("message", resize);
    const controls = Array.from(document.getElementById(articleId)?.querySelectorAll("figure[data-p5-sketch]") ?? []).flatMap(figure => {
      const source = figure.querySelector("pre code")?.textContent;
      if (!source) return [];
      const panel = document.createElement("div");
      panel.className = "blog-sketch";
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "p5.jsを実行";
      const error = document.createElement("p");
      error.setAttribute("role", "alert");
      error.hidden = true;
      panel.append(button, error);
      figure.append(panel);
      let frame: HTMLIFrameElement | undefined;
      button.onclick = async () => {
        if (frame) {
          frames.delete(frame);
          frame.remove();
          frame = undefined;
          button.textContent = "p5.jsを実行";
          return;
        }
        button.disabled = true;
        error.hidden = true;
        try {
          const library = await loadRuntime();
          if (!active) return;
          frame = document.createElement("iframe");
          frame.title = "p5.js プレビュー";
          frame.setAttribute("sandbox", "allow-scripts");
          frame.referrerPolicy = "no-referrer";
          frame.srcdoc = frameDocument(library, source);
          frames.add(frame);
          panel.append(frame);
          button.textContent = "p5.jsを停止";
        } catch {
          error.textContent = "p5.jsを読み込めませんでした。";
          error.hidden = false;
        } finally { button.disabled = false; }
      };
      return [panel];
    });
    return () => { active = false; window.removeEventListener("message", resize); controls.forEach(panel => panel.remove()); };
  }, [articleId]);
  return null;
}
