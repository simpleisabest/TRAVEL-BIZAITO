"use client";

import Link from "next/link";
import { useState } from "react";
import type { Dictionary } from "@/i18n";

/**
 * 로그인/회원가입 UI — 구글·애플·이메일 세 가지로만 구성한다.
 * 지금은 계정 서버를 연결하기 전이라 어떤 정보도 전송하지 않고, 그 사실을 화면에 그대로 적는다.
 */
export function LoginCard({ dict, locale }: { dict: Dictionary; locale: "ko" | "en" }) {
  const t = dict.login;
  const [notice, setNotice] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1fr] md:gap-14">
      <div>
        <button type="button" onClick={() => setNotice(true)} className="btn btn-ink w-full gap-2.5">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            <path d="M21.8 12.2c0-.7-.1-1.3-.2-1.9H12v3.7h5.5a4.8 4.8 0 0 1-2.1 3.1v2.6h3.4c2-1.8 3-4.5 3-7.5Z" />
            <path d="M12 22c2.7 0 4.9-.9 6.5-2.4l-3.4-2.6c-.9.6-2.1 1-3.1 1-2.6 0-4.8-1.7-5.6-4.1H2.9v2.7A10 10 0 0 0 12 22Z" opacity=".75" />
            <path d="M6.4 13.9a6 6 0 0 1 0-3.8V7.4H2.9a10 10 0 0 0 0 9.2l3.5-2.7Z" opacity=".55" />
            <path d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 2.9 7.4l3.5 2.7C7.2 7.6 9.4 5.9 12 5.9Z" opacity=".9" />
          </svg>
          {t.google}
        </button>
        <button type="button" onClick={() => setNotice(true)} className="btn btn-ink mt-2 w-full gap-2.5">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            <path d="M16.1 12.6c0-2 1.6-3 1.7-3.1-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7-1.3 0-2.6.8-3.3 2-1.4 2.5-.4 6.1 1 8.1.7 1 1.4 2 2.4 2 1 0 1.4-.6 2.6-.6 1.2 0 1.5.6 2.6.6 1 0 1.7-.9 2.4-1.9.8-1.1 1.1-2.2 1.1-2.3 0 0-2-.8-2-3.2Z" />
            <path d="M14.2 6.5c.5-.6.9-1.5.8-2.4-.8.1-1.8.6-2.4 1.2-.5.5-.9 1.4-.8 2.3.9.1 1.8-.5 2.4-1.1Z" />
          </svg>
          {t.apple}
        </button>

        <div className="my-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
          <span className="h-px flex-1 bg-line" />
          {t.or}
          <span className="h-px flex-1 bg-line" />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setNotice(true);
          }}
        >
          <label className="block">
            <span className="label">{t.emailLabel}</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field"
              placeholder="name@example.com"
              autoComplete="email"
            />
          </label>
          <label className="mt-3 block">
            <span className="label">{t.passwordLabel}</span>
            <input type="password" required className="field" placeholder="••••••••" autoComplete="current-password" />
          </label>
          <button type="submit" className="btn btn-gold mt-4 w-full">
            {t.email}
          </button>
        </form>
      </div>

      <div>
        <div className="panel p-4">
          <p className="text-[12.5px] leading-relaxed text-muted">{t.notice}</p>
        </div>
        {notice && (
          <p className="mt-3 border-l-2 border-gold pl-3 text-[12.5px] leading-relaxed text-ink" role="status">
            {locale === "ko"
              ? "계정 서버가 아직 연결되지 않아 로그인은 진행되지 않았습니다. 입력한 내용은 전송·저장되지 않습니다."
              : "The account server is not connected, so sign-in did not proceed. Nothing you typed was sent or stored."}
          </p>
        )}
        <ul className="mt-5 space-y-2 text-[12.5px] leading-relaxed text-muted">
          <li>· {locale === "ko" ? "로그인 없이 모든 기능을 쓸 수 있습니다." : "Every feature works without an account."}</li>
          <li>· {t.socialOnly}</li>
          <li>
            ·{" "}
            <Link href="/privacy/" className="font-bold text-sea hover:underline">
              {t.privacy}
            </Link>{" "}
            /{" "}
            <Link href="/terms/" className="font-bold text-sea hover:underline">
              {t.terms}
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
