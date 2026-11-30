import type { JSONContent } from "@tiptap/core";
import { describe, expect, it } from "vitest";

import {
  decodeEntities,
  elementAttributes,
  lexHtml,
  sanitizeAttributes,
} from "./quill.html";
import { preview } from "./quill.markdown";

const elements = (node: JSONContent, tag: string): JSONContent[] => [
  ...(node.type === "htmlElement" && node.attrs?.tag === tag ? [node] : []),
  ...(node.content ?? []).flatMap((child) => elements(child, tag)),
];
const text = (node: JSONContent): string =>
  node.text ?? (node.content ?? []).map(text).join("");

describe("allowed HTML in the preview", () => {
  it("renders details and summary with their Markdown content", () => {
    const model = preview(
      "<details>\n<summary>11 &mdash; BuildCommonLibrary</summary>\n\n```yaml\nversion: 0.2\n```\n\n- **one**\n\n</details>\n\nAfter"
    );
    const [details] = elements(model, "details");
    expect(details?.attrs?.attributes).toEqual({});
    expect(details?.content?.map((child) => child.type)).toEqual([
      "htmlElement",
      "codeBlock",
      "bulletList",
    ]);
    expect(text(elements(model, "summary")[0] ?? {})).toBe(
      "11 \u2014 BuildCommonLibrary"
    );
    expect(details?.content?.[1]).toMatchObject({
      attrs: { language: "yaml" },
      content: [{ text: "version: 0.2" }],
    });
    expect(model.content?.at(-1)?.type).toBe("paragraph");
  });

  it("keeps the open attribute and nested details", () => {
    const model = preview(
      "<details open>\n<summary>Outer</summary>\n\n<details>\n<summary>Inner</summary>\n\nDeep **text**\n\n</details>\n\n</details>"
    );
    const [outer, inner] = elements(model, "details");
    expect(outer?.attrs?.attributes).toEqual({ open: "" });
    expect(inner?.attrs?.attributes).toEqual({});
    expect(elements(outer ?? {}, "details")).toContain(inner);
    expect(JSON.stringify(inner)).toContain('"type":"bold"');
  });

  it("renders inline elements inside Markdown paragraphs and tables", () => {
    const model = preview(
      'Press <kbd>Ctrl</kbd> + <kbd>C</kbd>, H<sub>2</sub>O, x<sup>2</sup>, <mark>hot</mark>, <ins>new</ins> <del>old</del> <abbr title="HyperText">HTML</abbr><br>end\n\n| a | b |\n| - | - |\n| <u>one</u> | <small>two</small> |'
    );
    for (const tag of [
      "kbd",
      "sub",
      "sup",
      "mark",
      "ins",
      "del",
      "abbr",
      "br",
      "u",
      "small",
    ]) {
      expect(elements(model, tag).length, tag).toBeGreaterThan(0);
    }
    expect(text(elements(model, "kbd")[1] ?? {})).toBe("C");
    expect(elements(model, "abbr")[0]?.attrs?.attributes).toEqual({
      title: "HyperText",
    });
  });

  it("renders block layout, lists, ruby, and figures", () => {
    const model = preview(
      '<p align="center">Centered <b>bold</b></p>\n\n<div align="right" class="x" style="color:red">Right</div>\n\n<dl><dt>Term</dt><dd>Definition</dd></dl>\n\n<ruby>漢<rp>(</rp><rt>kan</rt><rp>)</rp></ruby>\n\n<figure><figcaption>Caption</figcaption></figure>\n\n<table><tr><td colspan="2" onclick="x()">Cell</td></tr></table>'
    );
    expect(elements(model, "p")[0]?.attrs?.attributes).toEqual({
      align: "center",
    });
    expect(elements(model, "div")[0]?.attrs?.attributes).toEqual({
      align: "right",
    });
    for (const tag of [
      "dl",
      "dt",
      "dd",
      "ruby",
      "rt",
      "rp",
      "figure",
      "figcaption",
      "b",
    ]) {
      expect(elements(model, tag).length, tag).toBeGreaterThan(0);
    }
    const [table] = elements(model, "table");
    expect(table?.content?.[0]?.attrs?.tag).toBe("tbody");
    expect(elements(model, "td")[0]?.attrs?.attributes).toEqual({
      colspan: "2",
    });
  });

  it("keeps unsafe HTML literal and never creates fetching elements", () => {
    const model = preview(
      '<details>\n<summary>Open</summary>\n<script>alert(1)</script><iframe src="https://example.org"></iframe>\n</details>\n\n<script>alert("run")</script>\n\nA <img src="https://example.org/private.png"> and <video src="https://example.org/a.mp4"></video> and <a href="javascript:alert(1)">bad</a> <a href="https://example.org">good</a>'
    );
    const serialized = JSON.stringify(model);
    expect(elements(model, "script")).toEqual([]);
    expect(elements(model, "iframe")).toEqual([]);
    expect(serialized).toContain('"text":"<script>","marks":[{"type":"code"}]');
    expect(model.content?.[1]).toMatchObject({
      type: "codeBlock",
      content: [{ text: '<script>alert("run")</script>' }],
    });
    expect(serialized).toContain('"type":"htmlMedia","attrs":{"tag":"img"');
    expect(serialized).toContain('"type":"htmlMedia","attrs":{"tag":"video"');
    const links = elements(model, "a");
    expect(links.map((link) => link.attrs?.attributes)).toEqual([
      {},
      { href: "https://example.org" },
    ]);
  });

  it("closes unclosed elements and keeps stray closing tags literal", () => {
    const model = preview(
      "<details>\n<summary>Open</summary>\n\nBody\n\n</span>"
    );
    const [details] = elements(model, "details");
    expect(text(details ?? {})).toContain("Body");
    expect(JSON.stringify(model)).toContain('"text":"</span>"');
  });

  it("keeps HTML in code literal and leaves plain Markdown unchanged", () => {
    const model = preview(
      "```html\n<details><summary>x</summary></details>\n```\n\n`<kbd>`"
    );
    expect(elements(model, "details")).toEqual([]);
    expect(elements(model, "kbd")).toEqual([]);
  });
});

describe("HTML edge cases", () => {
  it("groups table rows into bodies and keeps other table parts", () => {
    const model = preview(
      "<table>\n<caption>Cap</caption>\n<tr><th rowspan='2'>A</th></tr>\n<tr><td>B</td></tr>\n<thead><tr><th>H</th></tr></thead>\n<tr><td>C</td></tr>\n</table>"
    );
    const [table] = elements(model, "table");
    expect(table?.content?.map((child) => child.attrs?.tag)).toEqual([
      "caption",
      "tbody",
      "thead",
      "tbody",
    ]);
    expect(table?.content?.[1]?.content).toHaveLength(2);
    expect(elements(model, "th")[0]?.attrs?.attributes).toEqual({
      rowspan: "2",
    });
  });

  it("reads tag and attribute forms the HTML parser accepts", () => {
    const model = preview(
      "<DETAILS OPEN><SUMMARY>Up</SUMMARY></DETAILS>\n\n<p>A<div/>B <time datetime=2026-11-30 lang=EN-us>today</time> <span datetime='x' dir=\"RTL\">s</span><!-- open"
    );
    expect(elements(model, "details")[0]?.attrs?.attributes).toEqual({
      open: "",
    });
    expect(elements(model, "div")[0]?.content).toEqual([]);
    expect(elements(model, "time")[0]?.attrs?.attributes).toEqual({
      datetime: "2026-11-30",
      lang: "en-us",
    });
    expect(elements(model, "span")[0]?.attrs?.attributes).toEqual({
      dir: "rtl",
    });
    expect(JSON.stringify(model)).not.toContain("<!--");
  });

  it("reads checked attributes back from a model node", () => {
    expect(
      elementAttributes({
        type: "htmlElement",
        attrs: {
          tag: "a",
          attributes: { href: "https://example.org", style: "x" },
        },
      })
    ).toEqual({ href: "https://example.org" });
    expect(elementAttributes({ type: "htmlElement" })).toEqual({});
  });
});

describe("HTML sanitizing", () => {
  it("keeps only allowed attributes for each tag", () => {
    expect(
      sanitizeAttributes(
        "details",
        Object.entries({
          open: "",
          onToggle: "x()",
          style: "color:red",
          id: "a",
          class: "b",
        })
      )
    ).toEqual({ open: "" });
    expect(
      sanitizeAttributes(
        "div",
        Object.entries({ open: "", align: "CENTER", dir: "rtl" })
      )
    ).toEqual({
      align: "center",
      dir: "rtl",
    });
    expect(
      sanitizeAttributes("td", Object.entries({ colspan: "0", rowspan: "3" }))
    ).toEqual({
      rowspan: "3",
    });
    expect(
      sanitizeAttributes("a", Object.entries({ href: "java\nscript:alert(1)" }))
    ).toEqual({});
    expect(
      sanitizeAttributes("a", Object.entries({ href: "data:text/html,x" }))
    ).toEqual({});
    expect(
      sanitizeAttributes("a", Object.entries({ href: "guide.md#intro" }))
    ).toEqual({
      href: "guide.md#intro",
    });
    expect(
      sanitizeAttributes("ol", Object.entries({ start: "3", reversed: "" }))
    ).toEqual({
      start: "3",
      reversed: "",
    });
  });

  it("decodes entities before it checks a URL", () => {
    expect(decodeEntities("&#106;&#x61;&lt;&unknown;&#0;")).toBe(
      "ja<&unknown;\uFFFD"
    );
    expect(
      lexHtml('<a href="&#106;avascript:alert(1)">x</a>')[0]
    ).toMatchObject({
      kind: "open",
      attributes: {},
    });
  });

  it("skips comments and void closing tags", () => {
    expect(lexHtml("<!-- note --></br>text")).toEqual([
      { kind: "node", node: { type: "text", text: "text" }, html: false },
    ]);
  });
});
