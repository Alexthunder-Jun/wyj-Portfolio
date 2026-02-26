"use client";

import { MessageSquare } from "lucide-react";
import { useEffect, useRef } from "react";

export default function GuestbookPage() {
  const giscusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!giscusRef.current || giscusRef.current.hasChildNodes()) return;

    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.setAttribute("data-repo", "YOUR_GITHUB_USERNAME/YOUR_REPO_NAME");
    script.setAttribute("data-repo-id", "YOUR_REPO_ID");
    script.setAttribute("data-category", "General");
    script.setAttribute("data-category-id", "YOUR_CATEGORY_ID");
    script.setAttribute("data-mapping", "pathname");
    script.setAttribute("data-strict", "0");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", "top");
    script.setAttribute("data-theme", "light");
    script.setAttribute("data-lang", "zh-CN");
    script.crossOrigin = "anonymous";
    script.async = true;

    giscusRef.current.appendChild(script);
  }, []);

  return (
    <>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">欢迎留言</h1>
      <p className="text-gray-500 mb-8">欢迎在下方留言交流</p>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div ref={giscusRef} />

        {/* Placeholder shown before Giscus loads or if not configured */}
        <noscript>
          <div className="text-center py-12 text-gray-400">
            <MessageSquare size={48} className="mx-auto mb-4 opacity-50" />
            <p>请启用 JavaScript 以查看评论</p>
          </div>
        </noscript>

        <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
          <p className="font-medium mb-1">配置提示</p>
          <p>
            留言功能使用{" "}
            <a
              href="https://giscus.app/zh-CN"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Giscus
            </a>{" "}
            (基于 GitHub Discussions)。请前往{" "}
            <code className="px-1.5 py-0.5 bg-amber-100 rounded text-xs">
              src/app/guestbook/page.tsx
            </code>{" "}
            填写你的 GitHub 仓库信息以启用评论功能。
          </p>
        </div>
      </div>
    </>
  );
}
