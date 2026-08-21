"use client";

import React, { memo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export const ConvertMarkdownToText = memo(function MarkdownBubble({
  text,
}: {
  text: string;
}) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: ({ node, ...props }) => (
          <a
            {...props}
            className="underline underline-offset-2 mr-1"
            target="_blank"
            rel="noreferrer"
          />
        ),
        ul: ({ node, ...props }) => (
          <ul
            className="list-disc list-inside space-y-2 mb-5"
            {...props}
          />
        ),
        ol: ({ node, ...props }) => (
          <ol
            className="list-decimal list-inside space-y-2 mb-5"
            {...props}
          />
        ),
        li: ({ node, ...props }) => (
          <li className="leading-7" {...props} />
        ),
        p: ({ node, ...props }) => (
          <p className="mb-4 leading-7" {...props} />
        ),
        h1: ({ node, ...props }) => (
          <h1
            className="text-2xl font-bold mt-6 mb-4"
            {...props}
          />
        ),
        h2: ({ node, ...props }) => (
          <h2
            className="text-xl font-bold mt-5 mb-3"
            {...props}
          />
        ),
        h3: ({ node, ...props }) => (
          <h3
            className="text-lg font-semibold mt-4 mb-2"
            {...props}
          />
        ),
        blockquote: ({ node, ...props }) => (
          <blockquote
            className="border-l-4 border-slate-300 pl-4 italic my-4"
            {...props}
          />
        ),
        code: ({ node, className, children, ...props }) => {
          const isInline = !className?.includes("language-");

          if (isInline) {
            return (
              <code
                className="rounded bg-slate-200 px-1.5 py-0.5 text-sm"
                {...props}
              >
                {children}
              </code>
            );
          }

          return (
            <code
              className="block overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100"
              {...props}
            >
              {children}
            </code>
          );
        },
        pre: ({ node, ...props }) => (
          <pre
            className="mb-5 overflow-x-auto rounded-lg"
            {...props}
          />
        ),
        table: ({ node, ...props }) => (
          <div className="mb-5 overflow-x-auto">
            <table
              className="w-full border-collapse border border-slate-300"
              {...props}
            />
          </div>
        ),
        th: ({ node, ...props }) => (
          <th
            className="border border-slate-300 bg-slate-100 px-3 py-2 text-left font-semibold"
            {...props}
          />
        ),
        td: ({ node, ...props }) => (
          <td
            className="border border-slate-300 px-3 py-2"
            {...props}
          />
        ),
        hr: ({ node, ...props }) => (
          <hr className="my-6 border-slate-300" {...props} />
        ),
      }}
    >
      {text}
    </ReactMarkdown>
  );
});

ConvertMarkdownToText.displayName = "ConvertMarkdownToText";