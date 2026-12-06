"use client";

import { useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import type { Language } from "@/lib/profile-data";

export function ContactChannels({ language, basePath }: { language: Language; basePath: string }) {
  const [status, setStatus] = useState("");
  const en = language === "en";
  const group = "1132238333";
  const copyGroup = async () => {
    try {
      await navigator.clipboard.writeText(group);
      setStatus(en ? "QQ group number copied" : "QQ 群号已复制");
    } catch {
      setStatus(en ? `Please copy: ${group}` : `请手动复制：${group}`);
    }
  };
  return (
    <div className="mt-3 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-4 border border-white/[0.35] bg-white/[0.05] px-5 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/[0.55]">{en ? "QQ GROUP" : "QQ 交流群"}</p>
          <p className="mt-2 break-all text-xl font-semibold tracking-wide">{group}</p>
        </div>
        <button type="button" onClick={copyGroup} className="inline-flex min-h-11 items-center gap-2 border border-white/[0.45] px-4 py-2 text-sm hover:bg-[#ff4f18] hover:text-black">
          {status && !status.includes(group) ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          {en ? "Copy number" : "复制群号"}
        </button>
      </div>
      <p role="status" aria-live="polite" className="text-sm text-white/80">{status}</p>
      <details className="border border-white/[0.35] bg-white/[0.05] px-5 py-4">
        <summary className="flex min-h-8 cursor-pointer items-center gap-3 text-sm font-semibold">
          <MessageCircle className="h-4 w-4 text-[#ff4f18]" aria-hidden="true" />
          {en ? "WeChat · Show QR code" : "微信 · 展开二维码"}
        </summary>
        <div className="mt-5 text-center">
          <div className="relative mx-auto h-56 w-56 max-w-full overflow-hidden bg-white">
            {/* The supplied QR is displayed unchanged, with a quiet zone around it. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${basePath}/wechat-contact.jpg`} alt={en ? "Eacon's WeChat contact QR code" : "Eacon 的微信好友二维码"} width="888" height="1128" className="absolute h-auto max-w-none" style={{ width: "138.75%", left: "-19.375%", top: "-45.625%" }} />
          </div>
          <p className="mt-4 text-sm text-white/75">{en ? "Scan with WeChat to add Eacon." : "用微信扫一扫，添加 Eacon 为好友。"}</p>
          <a href={`${basePath}/wechat-contact.jpg`} download className="mt-3 inline-block min-h-10 text-sm text-[#ff784e] underline underline-offset-4">{en ? "Save QR code" : "保存二维码"}</a>
        </div>
      </details>
    </div>
  );
}
