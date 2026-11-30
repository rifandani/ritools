import type { JSONContent } from "@tiptap/core";

import { isDocumentLink, isExternalLink } from "./quill.links";

/**
 * GitHub-like HTML that the reader shows as elements. No element here can run
 * code, submit data, or fetch a resource. All other tags stay literal code.
 */
export const htmlElements: ReadonlySet<string> = new Set([
  "a",
  "abbr",
  "b",
  "bdi",
  "bdo",
  "blockquote",
  "br",
  "caption",
  "cite",
  "code",
  "dd",
  "del",
  "details",
  "dfn",
  "div",
  "dl",
  "dt",
  "em",
  "figcaption",
  "figure",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "hr",
  "i",
  "ins",
  "kbd",
  "li",
  "mark",
  "ol",
  "p",
  "pre",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "small",
  "span",
  "strike",
  "strong",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "tt",
  "u",
  "ul",
  "var",
  "wbr",
]);
/** Media tags become inert references. They never create a request. */
const htmlMedia: ReadonlySet<string> = new Set([
  "audio",
  "img",
  "picture",
  "source",
  "track",
  "video",
]);
export const htmlVoids: ReadonlySet<string> = new Set([
  "br",
  "hr",
  "img",
  "source",
  "track",
  "wbr",
]);
const tableParts = new Set(["table", "thead", "tbody", "tfoot", "tr"]);

type Rule = (value: string, tag: string) => string | null;
const pick =
  (pattern: RegExp, tags?: ReadonlySet<string>): Rule =>
  (value, tag) =>
    (!tags || tags.has(tag)) && pattern.test(value)
      ? value.toLowerCase()
      : null;
const flag =
  (tags: ReadonlySet<string>): Rule =>
  (_value, tag) =>
    tags.has(tag) ? "" : null;
const cells = new Set(["td", "th"]);
const href: Rule = (value, tag) =>
  tag === "a" &&
  !/[\p{Cc}\s]/u.test(value) &&
  (isExternalLink(value) || isDocumentLink(value))
    ? value
    : null;
/** Only these attributes survive. Event handlers, style, class, id, and src never do. */
const attributeRules: ReadonlyMap<string, Rule> = new Map<string, Rule>([
  ["align", pick(/^(?:left|center|right|justify)$/iu)],
  ["dir", pick(/^(?:ltr|rtl|auto)$/iu)],
  ["lang", pick(/^[a-z]{1,8}(?:-[a-z\d]{1,8})*$/iu)],
  ["title", (value) => value.slice(0, 500)],
  ["open", flag(new Set(["details"]))],
  ["colspan", pick(/^[1-9]\d{0,2}$/u, cells)],
  ["rowspan", pick(/^[1-9]\d{0,2}$/u, cells)],
  ["start", pick(/^-?\d{1,9}$/u, new Set(["ol"]))],
  ["reversed", flag(new Set(["ol"]))],
  ["datetime", (value, tag) => (tag === "time" ? value.slice(0, 100) : null)],
  ["href", href],
]);

const namedEntities: ReadonlyMap<string, string> = new Map([
  ["amp", "&"],
  ["apos", "'"],
  ["bull", "\u2022"],
  ["copy", "\u00A9"],
  ["darr", "\u2193"],
  ["gt", ">"],
  ["hellip", "\u2026"],
  ["laquo", "\u00AB"],
  ["larr", "\u2190"],
  ["lt", "<"],
  ["mdash", "\u2014"],
  ["middot", "\u00B7"],
  ["nbsp", "\u00A0"],
  ["ndash", "\u2013"],
  ["quot", '"'],
  ["raquo", "\u00BB"],
  ["rarr", "\u2192"],
  ["reg", "\u00AE"],
  ["times", "\u00D7"],
  ["trade", "\u2122"],
  ["uarr", "\u2191"],
]);
const entityPattern =
  /&(?:#(?<decimal>\d{1,7})|#[xX](?<hex>[\da-fA-F]{1,6})|(?<name>[A-Za-z][A-Za-z\d]{1,31}));/gu;
const entity = (match: RegExpExecArray) => {
  const { decimal, hex, name } = match.groups ?? {};
  const code = decimal
    ? Number(decimal)
    : hex
      ? Number.parseInt(hex, 16)
      : null;
  if (code === null) {
    return namedEntities.get(name ?? "") ?? match[0];
  }
  return code > 0 && code <= 0x10_ff_ff && (code < 0xd8_00 || code > 0xdf_ff)
    ? String.fromCodePoint(code)
    : "\uFFFD";
};
export const decodeEntities = (text: string) => {
  let result = "";
  let offset = 0;
  for (const match of text.matchAll(entityPattern)) {
    result += text.slice(offset, match.index) + entity(match);
    offset = match.index + match[0].length;
  }
  return result + text.slice(offset);
};

export const sanitizeAttributes = (
  tag: string,
  attributes: Iterable<readonly [string, string]>
): Readonly<Record<string, string>> =>
  Object.fromEntries(
    [...attributes].flatMap(([name, value]) => {
      const rule = attributeRules.get(name.toLowerCase());
      const kept = rule ? rule(value, tag) : null;
      return kept === null ? [] : [[name.toLowerCase(), kept]];
    })
  );

/** Reads the attributes of an `htmlElement` node and checks them again. */
export const elementAttributes = (node: JSONContent) =>
  sanitizeAttributes(
    String(node.attrs?.tag ?? ""),
    Object.entries(node.attrs?.attributes ?? {}).map(
      ([name, value]): [string, string] => [name, String(value)]
    )
  );

const parseAttributes = (source: string) =>
  [
    ...source.matchAll(
      /(?<name>[^\s"'>/=]+)(?:\s*=\s*(?:"(?<double>[^"]*)"|'(?<single>[^']*)'|(?<bare>[^\s"'=<>`]+)))?/gu
    ),
  ].map((match): [string, string] => [
    match.groups?.name ?? "",
    decodeEntities(
      match.groups?.double ?? match.groups?.single ?? match.groups?.bare ?? ""
    ),
  ]);

type HtmlEvent =
  | {
      readonly kind: "open";
      readonly tag: string;
      readonly attributes: Readonly<Record<string, string>>;
      readonly closed: boolean;
    }
  | { readonly kind: "close"; readonly tag: string; readonly raw: string }
  | {
      readonly kind: "node";
      readonly node: JSONContent;
      readonly html: boolean;
    };

const literal = (raw: string): JSONContent => ({
  type: "text",
  text: raw,
  marks: [{ type: "code" }],
});
const textEvent = (text: string): HtmlEvent[] =>
  text ? [{ kind: "node", node: { type: "text", text }, html: false }] : [];

const tagEvent = (
  raw: string,
  closing: boolean,
  name: string,
  attributes: string,
  selfClosing: boolean
): HtmlEvent[] => {
  const tag = name.toLowerCase();
  if (htmlMedia.has(tag)) {
    return closing
      ? []
      : [
          {
            kind: "node",
            node: { type: "htmlMedia", attrs: { tag, raw } },
            html: true,
          },
        ];
  }
  if (!htmlElements.has(tag)) {
    return [{ kind: "node", node: literal(raw), html: false }];
  }
  if (closing) {
    return htmlVoids.has(tag) ? [] : [{ kind: "close", tag, raw }];
  }
  return [
    {
      kind: "open",
      tag,
      attributes: sanitizeAttributes(tag, parseAttributes(attributes)),
      closed: selfClosing || htmlVoids.has(tag),
    },
  ];
};

/** Splits raw HTML into tags and decoded text. Comments are not shown. */
export const lexHtml = (raw: string): HtmlEvent[] => {
  const events: HtmlEvent[] = [];
  let offset = 0;
  for (const match of raw.matchAll(
    /<!--[\s\S]*?(?:-->|$)|<(?<closing>\/?)(?<name>[A-Za-z][A-Za-z\d-]*)(?<attributes>(?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(?<self>\/?)>/gu
  )) {
    events.push(...textEvent(decodeEntities(raw.slice(offset, match.index))));
    offset = match.index + match[0].length;
    const name = match.groups?.name;
    if (name) {
      events.push(
        ...tagEvent(
          match[0],
          !!match.groups?.closing,
          name,
          match.groups?.attributes ?? "",
          !!match.groups?.self
        )
      );
    }
  }
  events.push(...textEvent(decodeEntities(raw.slice(offset))));
  return events;
};

const htmlSource = (node: JSONContent) => {
  if (node.type === "codeBlock" && node.attrs?.html === true) {
    return (node.content ?? []).map((child) => child.text ?? "").join("");
  }
  if (
    node.type === "text" &&
    node.marks?.some(
      (mark) => mark.type === "code" && mark.attrs?.html === true
    )
  ) {
    return node.text ?? "";
  }
  return null;
};
const shown = (events: readonly HtmlEvent[]) =>
  events.some((event) => event.kind !== "node" || event.html);

interface OpenElement {
  readonly tag: string;
  readonly content: JSONContent[];
}
const keepText = (node: JSONContent, parent = "") => {
  const text = node.type === "text" ? String(node.text) : "x";
  return /\S/u.test(text) || (!text.includes("\n") && !tableParts.has(parent));
};

/** Wraps rows that sit directly in a table in a tbody, as the HTML parser does. */
const tableBody = (content: readonly JSONContent[]): JSONContent[] => {
  const result: JSONContent[] = [];
  let body: JSONContent[] | null = null;
  for (const child of content) {
    if (child.attrs?.tag !== "tr") {
      body = null;
      result.push(child);
    } else if (body) {
      body.push(child);
    } else {
      body = [child];
      result.push({
        type: "htmlElement",
        attrs: { tag: "tbody", attributes: {} },
        content: body,
      });
    }
  }
  return result;
};

interface Tree {
  readonly root: JSONContent[];
  readonly stack: OpenElement[];
  readonly tables: { content: JSONContent[] }[];
}
const openElement = (
  tree: Tree,
  target: JSONContent[],
  event: Extract<HtmlEvent, { kind: "open" }>
) => {
  const content: JSONContent[] = [];
  const element = {
    type: "htmlElement",
    attrs: { tag: event.tag, attributes: event.attributes },
    content,
  };
  target.push(element);
  if (event.tag === "table") {
    tree.tables.push(element);
  }
  if (!event.closed) {
    tree.stack.push({ tag: event.tag, content });
  }
};
const closeElement = (
  tree: Tree,
  target: JSONContent[],
  event: Extract<HtmlEvent, { kind: "close" }>
) => {
  const index = tree.stack.findLastIndex((item) => item.tag === event.tag);
  if (index === -1) {
    target.push(literal(event.raw));
  } else {
    tree.stack.length = index;
  }
};

const build = (events: readonly HtmlEvent[]) => {
  const tree: Tree = { root: [], stack: [], tables: [] };
  for (const event of events) {
    const parent = tree.stack.at(-1);
    const target = parent?.content ?? tree.root;
    if (event.kind === "open") {
      openElement(tree, target, event);
    } else if (event.kind === "close") {
      closeElement(tree, target, event);
    } else if (keepText(event.node, parent?.tag)) {
      target.push(event.node);
    }
  }
  for (const table of tree.tables) {
    table.content = tableBody(table.content);
  }
  return tree.root;
};

/**
 * Turns allowed raw HTML in a preview model into `htmlElement` nodes. Markdown
 * between an opening and a closing tag becomes the element's content. Unclosed
 * elements close at the end of their container. Never save this model.
 */
export const structureHtml = (node: JSONContent): JSONContent => {
  if (!node.content) {
    return node;
  }
  const content = node.content.map(structureHtml);
  const parts = content.map((child) => {
    const raw = htmlSource(child);
    const events = raw === null ? null : lexHtml(raw);
    return events && shown(events)
      ? events
      : [{ kind: "node", node: child, html: false } as const];
  });
  if (!parts.some(shown)) {
    return { ...node, content };
  }
  return { ...node, content: build(parts.flat()) };
};
