// Tiny DOM helpers. Text always goes in through textContent, never HTML.

const SVG_NS = 'http://www.w3.org/2000/svg';

export function h(doc, tag, props, ...children) {
  const element = doc.createElement(tag);
  applyProps(element, props);
  append(element, children);
  return element;
}

function applyProps(element, props) {
  if (!props) return;
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === 'class') element.className = value;
    else if (key === 'text') element.textContent = String(value);
    else if (key === 'on') for (const [type, handler] of Object.entries(value)) element.addEventListener(type, handler);
    else if (key === 'dataset') Object.assign(element.dataset, value);
    else if (key === 'style') {
      for (const [name, entry] of Object.entries(value)) {
        if (name.startsWith('--')) element.style.setProperty(name, entry);
        else element.style[name] = entry;
      }
    }
    else if (key in element && typeof value !== 'string') element[key] = value;
    else element.setAttribute(key, value === true ? '' : String(value));
  }
}

export function append(element, children) {
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false) continue;
    element.append(typeof child === 'string' || typeof child === 'number' ? String(child) : child);
  }
  return element;
}

export function replace(element, ...children) {
  element.replaceChildren();
  return append(element, children);
}

export function setText(element, value) {
  const text = String(value ?? '');
  if (element && element.textContent !== text) element.textContent = text;
}

export function svg(doc, attributes, ...children) {
  const element = doc.createElementNS(SVG_NS, 'svg');
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value));
  for (const child of children) element.append(child);
  return element;
}

export function svgNode(doc, tag, attributes) {
  const element = doc.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value));
  return element;
}

let uid = 0;
export function nextId(prefix = 'dt') {
  uid += 1;
  return `${prefix}-${uid}`;
}
