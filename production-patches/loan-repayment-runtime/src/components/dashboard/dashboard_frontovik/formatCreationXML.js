export function formatCreationXML(value) {
  const raw = String(value ?? "");
  if (!raw.trim().startsWith("<")) return raw;
  const tokens = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<\?[\s\S]*?\?>|<\/?[A-Za-z_][\w.:-]*(?:[^<>"']|"[^"]*"|'[^']*')*>|[^<]+/g;
  const root = { children: [] }, stack = [root];
  let offset = 0;
  for (const match of raw.matchAll(tokens)) {
    if (match.index !== offset) return raw;
    const token = match[0], start = offset;
    offset += token.length;
    const parent = stack[stack.length - 1];
    if (token.startsWith("</")) {
      if (stack.length === 1 || token.slice(2, -1).trim() !== parent.name) return raw;
      parent.close = token;
      parent.end = offset;
      stack.pop();
    } else if (/^<[A-Za-z_]/.test(token)) {
      const node = { name: token.match(/^<([^\s/>]+)/)[1], open: token, start, end: offset, children: [], preserve: /\bxml:space\s*=\s*(['"])preserve\1/.test(token) };
      parent.children.push(node);
      if (!token.endsWith("/>")) stack.push(node);
    } else {
      parent.children.push({ text: token });
    }
  }
  if (offset !== raw.length || stack.length !== 1) return raw;
  const render = (node, depth) => {
    const indent = "  ".repeat(depth);
    if ("text" in node) return indent + node.text;
    const significantText = node.children.some((child) => "text" in child && child.text.trim() && !child.text.startsWith("<!--"));
    const children = node.children.filter((child) => !("text" in child) || child.text.trim());
    if (node.preserve || significantText || !children.length) return indent + raw.slice(node.start, node.end);
    return [indent + node.open, ...children.map((child) => render(child, depth + 1)), indent + node.close].join("\n");
  };
  return root.children.filter((node) => !("text" in node) || node.text.trim()).map((node) => render(node, 0)).join("\n");
}
