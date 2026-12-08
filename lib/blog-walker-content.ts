import type { ContentRegion, WalkBounds } from "./blog-walker";

function documentBounds(rect: DOMRect, padding = 0): WalkBounds {
  return {
    left: rect.left + window.scrollX - padding, right: rect.right + window.scrollX + padding,
    top: rect.top + window.scrollY - padding, bottom: rect.bottom + window.scrollY + padding,
  };
}

export function readCardObstacles(section: Element | null | undefined): WalkBounds[] {
  return Array.from(section?.querySelectorAll("a[href]") ?? []).flatMap(card => {
    const rect = card.getBoundingClientRect();
    return rect.width && rect.height ? [documentBounds(rect, 3)] : [];
  });
}

// Store document coordinates so scrolling does not require measuring the DOM again.
export function readContentRegions(roots: Element[]): ContentRegion[] {
  const regions: ContentRegion[] = [];
  const add = (rect: DOMRect, strength: number) => {
    if (rect.width < 1 || rect.height < 1) return;
    regions.push({ ...documentBounds(rect), strength });
  };
  for (const root of roots) {
    const texts = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: node => node.textContent?.trim()
        && !node.parentElement?.closest("script, style, svg, [aria-hidden='true']")
        ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
    });
    const range = document.createRange();
    let node: Node | null;
    while ((node = texts.nextNode())) {
      range.selectNodeContents(node);
      for (const rect of Array.from(range.getClientRects())) add(rect, 2.6);
    }
    for (const element of Array.from(root.querySelectorAll("img, video, iframe, canvas, svg, pre, table"))) {
      add(element.getBoundingClientRect(), 4);
    }
  }
  return regions;
}
