import { useAtomSet, useAtomValue } from "@effect/atom-react";
import { createHighlighter } from "@tanstack/highlight/core";
import { js } from "@tanstack/highlight/languages/js";
import { json } from "@tanstack/highlight/languages/json";
import { python } from "@tanstack/highlight/languages/python";
import { shell } from "@tanstack/highlight/languages/shell";
import { ts } from "@tanstack/highlight/languages/ts";
import type { JSONContent } from "@tiptap/core";
import {
  createElement,
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";

import { Button } from "@/core/components/ui/button";
import { useTranslation } from "@/features/i18n/use-translation";

import { quillAtoms } from "../quill.atoms";
import { elementAttributes, htmlElements, htmlVoids } from "../quill.html";
import { headingIds, isDocumentLink, isExternalLink } from "../quill.links";
import { figureKey } from "../quill.render";
import type { RenderedDocument } from "../quill.render";
import {
  QuillZoomContext,
  QuillZoomDialog,
  QuillZoomFigure,
} from "./quill-zoom";
import type { ZoomTarget } from "./quill-zoom";

const highlighter = createHighlighter({
  languages: [js, ts, json, python, shell],
});
const Code = ({
  source,
  language,
}: {
  readonly source: string;
  readonly language: string;
}) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  return (
    <div className="quill-code">
      <div className="border-rule flex items-center justify-between gap-2 border-b-2 p-2">
        <span className="font-mono text-xs">{language || "code"}</span>
        <Button
          size="xs"
          intent="outline"
          onPress={async () => {
            try {
              await navigator.clipboard.writeText(source);
              setCopied(true);
            } catch {
              setCopied(false);
            }
          }}
        >
          {t(copied ? "quillCopied" : "quillCopy")}
        </Button>
      </div>
      <pre>
        <code>
          {highlighter
            .tokenize(source, { lang: language })
            .tokens.map((token, index) => (
              <span
                className={
                  token.className ? `quill-token-${token.className}` : undefined
                }
                key={index}
              >
                {token.value}
              </span>
            ))}
        </code>
      </pre>
    </div>
  );
};

type Translate = (key: string) => string;

// oxlint-disable-next-line eslint/complexity -- This maps supported Markdown blocks to fixed React elements.
const renderContainer = (
  item: JSONContent,
  key: string,
  children: ReactNode,
  headingId: string | undefined
): ReactNode | null => {
  switch (item.type) {
    case "alignedBlock": {
      const align = item.attrs?.align;
      return (
        <div
          key={key}
          dir={item.attrs?.rtl ? "rtl" : undefined}
          style={{
            textAlign:
              align === "left" || align === "center" || align === "right"
                ? align
                : undefined,
          }}
        >
          {children}
        </div>
      );
    }
    case "paragraph": {
      return <p key={key}>{children}</p>;
    }
    case "heading": {
      const level = Number(item.attrs?.level ?? 1);
      return createElement(
        Number.isInteger(level) && level >= 1 && level <= 6
          ? `h${level}`
          : "h1",
        { key, id: headingId, tabIndex: -1, "data-quill-heading": true },
        children
      );
    }
    case "bulletList": {
      return <ul key={key}>{children}</ul>;
    }
    case "orderedList": {
      return (
        <ol start={Number(item.attrs?.start ?? 1)} key={key}>
          {children}
        </ol>
      );
    }
    case "taskList": {
      return (
        <ul className="quill-tasks" key={key}>
          {children}
        </ul>
      );
    }
    case "taskItem": {
      return (
        <li key={key}>
          <input
            type="checkbox"
            checked={!!item.attrs?.checked}
            readOnly
            aria-label={String(
              (item.content ?? [])
                .flatMap((child) =>
                  (child.content ?? []).map((part) => part.text ?? "")
                )
                .join("")
            )}
          />
          {children}
        </li>
      );
    }
    case "listItem": {
      return <li key={key}>{children}</li>;
    }
    case "blockquote": {
      return <blockquote key={key}>{children}</blockquote>;
    }
    default: {
      return null;
    }
  }
};

const renderStructure = (
  item: JSONContent,
  key: string,
  children: ReactNode,
  t: Translate,
  headingId: string | undefined
): ReactNode => {
  const container = renderContainer(item, key, children, headingId);
  if (container !== null) {
    return container;
  }
  switch (item.type) {
    case "hardBreak": {
      return <br key={key} />;
    }
    case "horizontalRule": {
      return <hr key={key} />;
    }
    case "codeBlock": {
      return (
        <Code
          key={key}
          language={String(item.attrs?.language ?? "")}
          source={(item.content ?? [])
            .map((child) => child.text ?? "")
            .join("")}
        />
      );
    }
    case "table": {
      return (
        <div className="overflow-x-auto" key={key}>
          <table>
            <tbody>{children}</tbody>
          </table>
        </div>
      );
    }
    case "tableRow": {
      return <tr key={key}>{children}</tr>;
    }
    case "tableHeader": {
      return <th key={key}>{children}</th>;
    }
    case "tableCell": {
      return <td key={key}>{children}</td>;
    }
    case "image": {
      return (
        <span
          className="border-rule inline-block border-2 border-dashed p-3"
          key={key}
        >
          {t("quillImageReference")}:{" "}
          <code>
            ![{String(item.attrs?.alt ?? "")}]({String(item.attrs?.src ?? "")})
          </code>
        </span>
      );
    }
    default: {
      return <Fragment key={key}>{children}</Fragment>;
    }
  }
};

const renderFigureNode = (
  item: JSONContent,
  key: string,
  figures: RenderedDocument["figures"] | null,
  t: Translate
): ReactNode | null => {
  const kind =
    item.type === "inlineMath" || item.type === "blockMath"
      ? "math"
      : item.type === "codeBlock" && item.attrs?.language === "mermaid"
        ? "mermaid"
        : null;
  if (kind) {
    const text =
      kind === "math"
        ? String(item.attrs?.latex ?? "")
        : (item.content ?? []).map((child) => child.text ?? "").join("");
    const figure = figures?.get(figureKey(kind, text));
    const alt = `${kind}: ${text}`;
    const image =
      figure?.url && !figure.error ? (
        item.type === "inlineMath" ? (
          <img
            alt={alt}
            className="max-h-[36rem] max-w-full object-contain"
            src={figure.url}
          />
        ) : (
          <QuillZoomFigure alt={alt} src={figure.url} vector={figure.vector} />
        )
      ) : (
        <span className="flex flex-col gap-2">
          <output>{t("quillRenderFailed")}</output>
          <code>{text}</code>
        </span>
      );
    return item.type === "inlineMath" ? (
      <span className="inline-block align-middle" key={key}>
        {image}
      </span>
    ) : (
      <figure key={key}>
        {image}
        {kind === "math" && (
          <figcaption>
            <code>{text}</code>
          </figcaption>
        )}
      </figure>
    );
  }
  return null;
};

const renderTextNode = (
  item: JSONContent,
  key: string,
  t: Translate,
  onFollow: (href: string) => void
): ReactNode | null => {
  if (item.type === "text") {
    let text: ReactNode = item.text ?? "";
    for (const mark of item.marks ?? []) {
      if (mark.type === "bold") {
        text = <strong>{text}</strong>;
      }
      if (mark.type === "italic") {
        text = <em>{text}</em>;
      }
      if (mark.type === "strike") {
        text = <s>{text}</s>;
      }
      if (mark.type === "code") {
        text = <code>{text}</code>;
      }
      if (mark.type === "link") {
        const href = String(mark.attrs?.href ?? "");
        if (isExternalLink(href)) {
          text = (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              title={t("quillExternalLink")}
            >
              {text}
            </a>
          );
        } else if (isDocumentLink(href)) {
          text = (
            <button
              className="text-primary-ink cursor-pointer underline underline-offset-4"
              onClick={() => onFollow(href)}
              type="button"
            >
              {text}
            </button>
          );
        }
      }
    }
    return <Fragment key={key}>{text}</Fragment>;
  }
  return null;
};

const htmlProps = (item: JSONContent) => {
  const attributes = elementAttributes(item);
  const number = (name: string) =>
    attributes[name] === undefined ? undefined : Number(attributes[name]);
  return {
    dir: attributes.dir,
    lang: attributes.lang,
    title: attributes.title,
    dateTime: attributes.datetime,
    open: attributes.open === undefined ? undefined : true,
    reversed: attributes.reversed === undefined ? undefined : true,
    start: number("start"),
    colSpan: number("colspan"),
    rowSpan: number("rowspan"),
    style: attributes.align
      ? ({ textAlign: attributes.align } as const)
      : undefined,
  };
};

const renderHtmlLink = (
  href: string,
  key: string,
  children: ReactNode,
  t: Translate,
  onFollow: (href: string) => void
) => {
  if (isExternalLink(href)) {
    return (
      <a
        href={href}
        key={key}
        rel="noopener noreferrer"
        target="_blank"
        title={t("quillExternalLink")}
      >
        {children}
      </a>
    );
  }
  if (href && isDocumentLink(href)) {
    return (
      <button
        className="text-primary-ink cursor-pointer underline underline-offset-4"
        key={key}
        onClick={() => onFollow(href)}
        type="button"
      >
        {children}
      </button>
    );
  }
  return <span key={key}>{children}</span>;
};

/** Renders only allowed tags and attributes from the preview model. */
const renderHtmlNode = (
  item: JSONContent,
  key: string,
  children: ReactNode,
  t: Translate,
  onFollow: (href: string) => void
): ReactNode | null => {
  const tag = String(item.attrs?.tag ?? "");
  if (item.type === "htmlMedia") {
    return (
      <span
        className="border-rule inline-block border-2 border-dashed p-3"
        key={key}
      >
        {t(tag === "img" ? "quillImageReference" : "quillMediaReference")}:{" "}
        <code>{String(item.attrs?.raw ?? "")}</code>
      </span>
    );
  }
  if (item.type !== "htmlElement" || !htmlElements.has(tag)) {
    return null;
  }
  if (tag === "a") {
    const { href = "" } = elementAttributes(item);
    return renderHtmlLink(href, key, children, t, onFollow);
  }
  const element = createElement(
    tag,
    { key, ...htmlProps(item) },
    htmlVoids.has(tag) ? undefined : children
  );
  return tag === "table" ? (
    <div className="overflow-x-auto" key={key}>
      {element}
    </div>
  ) : (
    element
  );
};

// oxlint-disable-next-line eslint/complexity -- This dispatches each supported Markdown node to its renderer.
export const renderQuillNode = (
  item: JSONContent,
  key: string,
  figures: RenderedDocument["figures"] | null,
  t: Translate,
  onFollow: (href: string) => void,
  headings: ReadonlyMap<JSONContent, string> = headingIds(item)
): ReactNode => {
  const children = (item.content ?? []).map((child, index) =>
    renderQuillNode(child, `${key}-${index}`, figures, t, onFollow, headings)
  );
  const figure = renderFigureNode(item, key, figures, t);
  if (figure !== null) {
    return figure;
  }
  const text = renderTextNode(item, key, t, onFollow);
  if (text !== null) {
    return text;
  }
  const html = renderHtmlNode(item, key, children, t, onFollow);
  if (html !== null) {
    return html;
  }
  return renderStructure(item, key, children, t, headings.get(item));
};

const QuillReader = ({
  documentId,
  source,
  onFollow,
}: {
  readonly documentId: string;
  readonly source: string;
  readonly onFollow: (href: string) => void;
}) => {
  const { t } = useTranslation();
  const render = useAtomSet(quillAtoms.rendered, { mode: "promise" });
  const navigation = useAtomValue(quillAtoms.navigation);
  const article = useRef<HTMLElement>(null);
  const followed = useRef<number | null>(null);
  const [zoom, setZoom] = useState<{
    readonly target: ZoomTarget | null;
    readonly open: boolean;
  }>({ target: null, open: false });
  const [loaded, setLoaded] = useState<{
    readonly id: string;
    readonly source: string;
    readonly document: RenderedDocument | null;
  } | null>(null);
  const currentRender =
    loaded?.id === documentId && loaded.source === source ? loaded : null;
  const document = currentRender?.document ?? null;
  const headings = useMemo(
    () =>
      document ? headingIds(document.model) : new Map<JSONContent, string>(),
    [document]
  );
  const target = navigation?.id === documentId ? navigation : null;
  const missingHeading =
    document &&
    target?.fragment &&
    ![...headings.values()].includes(target.fragment)
      ? target.fragment
      : null;
  useEffect(() => {
    let current = true;
    const load = async () => {
      try {
        const next = await render(source);
        if (current) {
          setLoaded({ id: documentId, source, document: next });
        }
      } catch {
        if (current) {
          setLoaded({ id: documentId, source, document: null });
        }
      }
    };
    void load();
    return () => {
      current = false;
    };
  }, [documentId, source, render]);
  useEffect(() => {
    const root = article.current;
    if (!document || !target || !root || followed.current === target.sequence) {
      return;
    }
    followed.current = target.sequence;
    const heading = target.fragment
      ? [...root.querySelectorAll<HTMLElement>("[data-quill-heading]")].find(
          (node) => node.id === target.fragment
        )
      : undefined;
    // A heading in a closed dropdown opens the dropdown first.
    for (
      let details = heading?.closest("details");
      details;
      details = details.parentElement?.closest("details")
    ) {
      details.open = true;
    }
    const destination = heading ?? root;
    destination.focus({ preventScroll: true });
    // Keep the page in place; only the reader owns Document Link scrolling.
    root.scrollTop = heading
      ? root.scrollTop +
        heading.getBoundingClientRect().top -
        root.getBoundingClientRect().top -
        root.clientTop
      : 0;
  }, [document, target]);

  return (
    <QuillZoomContext value={(next) => setZoom({ target: next, open: true })}>
      <article
        ref={article}
        tabIndex={-1}
        aria-label={t("quillRead")}
        className="quill-prose p-4 sm:p-8"
        aria-busy={!currentRender}
      >
        {missingHeading ? (
          <output className="block">
            {t("quillMissingHeading")}: <code>{missingHeading}</code>
          </output>
        ) : null}
        {document ? (
          renderQuillNode(
            document.model,
            "root",
            document.figures,
            t,
            onFollow,
            headings
          )
        ) : currentRender ? (
          <output>{t("quillLoadFailed")}</output>
        ) : null}
      </article>
      <QuillZoomDialog
        isOpen={zoom.open}
        onClose={() => setZoom((current) => ({ ...current, open: false }))}
        target={zoom.target}
      />
    </QuillZoomContext>
  );
};

export default QuillReader;
