import Link from "next/link";
import OgThumb from "./OgThumb";
import { thumb } from "@/lib/og";
import {
  HALL_UPDATED,
  UNVERIFIED_NOTE,
  allHallsLink,
  factCaption,
  hallPath,
  phoneDigits,
  relLabel,
  unverifiedNote,
} from "@/lib/hall";
import type { HallVenue } from "@/lib/hall";
import { HALL_VENUES, HALL_BY_SLUG } from "@/lib/hall-data";
import { SITE } from "@/lib/site";
import { ADS } from "@/lib/venues";
import GuideExtra from '@/components/GuideExtra';
import { ledgerOf, pageAdvOf } from "@/lib/ledger";
import { Salted } from "@/lib/salt";
import { 대표로가는쪽찾기 } from "@/lib/search-exclude";

/* ★ 2026-08-31 — 연령·관계 고지가 없어 신고에 취약했다(설계도 4장 · 점검표 #121·#122).
   광고(담당자 전화)를 싣는 쪽과 아닌 쪽의 문구가 달라야 한다.
   광고를 실어 놓고 "제휴가 없다" 고 적으면 사실과 다른 고지가 된다. */
const 광고고지 = [
  "이 페이지에는 해당 업소 담당자의 광고가 실려 있습니다. 만 19세 이상 성인 대상입니다.",
  "아래 담당자 연락처는 광고로 실린 것입니다. 만 19세 이상만 이용할 수 있습니다.",
  "이 글에는 업소 담당자가 의뢰한 광고가 포함되어 있습니다. 만 19세 이상 대상이며 청소년 출입·고용은 금지입니다.",
  "담당자 연락처 안내는 광고입니다. 만 19세 이상 성인 업소를 다룹니다.",
  "이 쪽의 연락처는 광고로 게재된 것입니다. 만 19세 이상만 출입할 수 있습니다.",
  "업소 담당자의 요청으로 광고를 싣고 있습니다. 성인(만 19세 이상) 대상입니다.",
];
const 비광고고지 = [
  "만 19세 이상 이용 가능한 성인 업소 안내입니다. 업소와 제휴 관계가 없는 정보 페이지입니다.",
  "성인(만 19세 이상)만 이용할 수 있는 곳을 다룹니다. 업소와 광고·제휴 관계가 없습니다.",
  "이 글은 만 19세 이상 성인 대상 업소 안내이며, 업소와 아무런 관계가 없습니다.",
  "만 19세 미만은 출입할 수 없습니다. 업소와 제휴 관계가 없는, 공개 자료만 정리한 안내 페이지입니다.",
  "만 19세 이상 성인 전용 업소를 다루는 안내입니다. 업소로부터 대가를 받지 않았습니다.",
  "만 19세 이상만 들어갈 수 있는 곳입니다. 업소와 제휴하지 않은 정보 페이지입니다.",
  "성인 대상 업소 안내이며 청소년 출입·고용은 금지입니다. 업소와 제휴 관계가 없고 공개 자료 기준입니다.",
  "만 19세 이상 성인만 이용하는 업소를 안내합니다. 업소가 운영하는 채널이 아닙니다.",
];
function 고지고르기(씨: unknown, 광고쪽: boolean) {
  const 곳간 = 광고쪽 ? 광고고지 : 비광고고지;
  const s = String(씨 ?? "");
  let n = 0;
  for (let k = 0; k < s.length; k++) n = (n * 131 + s.charCodeAt(k)) % 1000003;
  return 곳간[n % 곳간.length];
}


/**
 * 홀 도감 전용 스킨 — 버건디 + 골드, 세리프 헤딩, 도면 라인 박스.
 *
 * [고정바] position:fixed 는 조상에 transform/filter 가 걸리면 기준이 바뀐다.
 * 그래서 .hallbar 는 <body> 직계 자식이어야 하고, 이 컴포넌트가 프래그먼트를
 * 반환하기 때문에 레이아웃의 {children} 자리에서 body 직계가 된다.
 */
export const HALL_CSS = `
.hall{
  --burgundy:#2A0A12;
  --burgundy-2:#3B0F1D;
  --burgundy-3:#4E1526;
  --gold:#C9A227;
  --gold-2:#E8C766;
  --ink:#F4EAE6;
  --ink-mute:#C9AFA8;
  --rule:#7A3247;
  background:var(--burgundy);
  color:var(--ink);
  margin:0 calc(50% - 50vw);
  padding:0 calc(50vw - 50%);
}
.hall h1,.hall h2,.hall h3,.hall .serif{
  font-family:"Nanum Myeongjo","Noto Serif KR","Apple SD Gothic Neo",
    "Times New Roman",Batang,serif;
  letter-spacing:-0.01em;
}
.hall h1{font-size:2rem;line-height:1.28;color:var(--gold-2);font-weight:800;}
@media(min-width:640px){ .hall h1{font-size:2.6rem;} }
.hall h2{
  font-size:1.35rem;line-height:1.4;color:var(--gold-2);font-weight:700;
  margin-top:2.4rem;
}
.hall p{color:var(--ink);line-height:1.85;}
.hall a{color:var(--gold-2);}

/* 도면 라인 박스 — 이중 괘선 + 모서리 표식 */
.plan{
  position:relative;
  border:1px solid var(--rule);
  background:
    linear-gradient(0deg, rgba(201,162,39,.05), rgba(201,162,39,.05)),
    var(--burgundy-2);
  padding:20px;
}
.plan::before{
  content:"";position:absolute;inset:5px;
  border:1px dashed rgba(201,162,39,.35);
  pointer-events:none;
}
.plan::after{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:
    linear-gradient(var(--gold) 0 0) 0 0/14px 1px no-repeat,
    linear-gradient(var(--gold) 0 0) 0 0/1px 14px no-repeat,
    linear-gradient(var(--gold) 0 0) 100% 0/14px 1px no-repeat,
    linear-gradient(var(--gold) 0 0) 100% 0/1px 14px no-repeat,
    linear-gradient(var(--gold) 0 0) 0 100%/14px 1px no-repeat,
    linear-gradient(var(--gold) 0 0) 0 100%/1px 14px no-repeat,
    linear-gradient(var(--gold) 0 0) 100% 100%/14px 1px no-repeat,
    linear-gradient(var(--gold) 0 0) 100% 100%/1px 14px no-repeat;
}
.plan-label{
  font-size:11px;letter-spacing:.28em;text-transform:uppercase;
  color:var(--gold);font-weight:800;
}
.zone-tag{
  display:inline-block;font-size:11px;letter-spacing:.22em;
  color:var(--burgundy);background:var(--gold);
  padding:2px 9px;font-weight:800;
}
.note-line{
  border-top:1px dashed rgba(201,162,39,.45);
  margin-top:14px;padding-top:10px;
  font-size:13px;color:var(--ink-mute);
}
.fact-table{width:100%;border-collapse:collapse;font-size:15px;}
.fact-table th,.fact-table td{
  border:1px solid var(--rule);padding:11px 14px;text-align:left;vertical-align:top;
}
.fact-table th{
  width:34%;color:var(--gold);font-weight:700;background:rgba(201,162,39,.06);
  font-size:14px;
}

.hallbar{
  position:fixed; left:0; right:0; bottom:0; z-index:99999;
  display:flex; align-items:center; justify-content:center; gap:10px;
  height:64px; box-sizing:content-box;
  padding-bottom:env(safe-area-inset-bottom,0px);
  background:#2A0A12; color:#F4EAE6; font-weight:800; font-size:18px;
  border-top:1px solid #C9A227;
  box-shadow:0 -2px 14px rgba(0,0,0,.45);
  transform:translateZ(0); backface-visibility:hidden;
}
.hallbar a{color:#2A0A12;background:#C9A227;text-decoration:none;
  display:flex;align-items:center;gap:8px;padding:10px 18px;}
.hallbar b{color:#E8C766;}
body{ padding-bottom:calc(84px + env(safe-area-inset-bottom,0px)); }
@media(max-width:480px){
  .hallbar{height:60px; font-size:16px;}
  body{ padding-bottom:calc(80px + env(safe-area-inset-bottom,0px)); }
}
`;

function jsonLd(v: HallVenue) {
  /* 2026-09-25 전부10 — 주소는 끝 슬래시(canonical 과 같게) · 사실은 장부(lib/ledger.ts) verified 값만 · @graph 대신 최상위 배열(각각 @context) */
  const url = `${SITE.url}${hallPath(v.slug)}/`;
  const 장 = ledgerOf(v.keyword);

  const place: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "NightClub",
    "@id": `${url}#hall`,
    name: v.keyword,
    alternateName: v.spaced,
    url,
    description: v.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: v.locality,
      addressRegion: v.region,
      addressCountry: "KR",
      ...(장?.address ? { streetAddress: 장.address } : {}),
    },
  };
  const 쪽광 = pageAdvOf(hallPath(v.slug));
  if (쪽광) place.telephone = 쪽광.telephone;
  else if (장?.adv && 장.telephone) place.telephone = 장.telephone;
  if (장?.openingHours) place.openingHours = 장.openingHours;
  /* 2026-09-24 — JSON-LD image = og·본문 첫 그림(같은 파일) */
  place.image = thumb({ pathname: hallPath(v.slug), alt: v.ogAlt, v: (v as { ogV?: string }).ogV }).url;
  if (장?.ageLimit) place.typicalAgeRange = 장.ageLimit;

  return [
      place,
      {
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": `${url}#article`,
        headline: v.title,
        description: v.description,
        inLanguage: "ko-KR",
        datePublished: HALL_UPDATED,
        dateModified: HALL_UPDATED,
        about: { "@id": `${url}#hall` },
        isPartOf: { "@id": `${SITE.url}/hall-guide-9/#collection` },
        author: { "@type": "Organization", name: SITE.name },
        publisher: { "@type": "Organization", name: SITE.name },
        mainEntityOfPage: url,
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: "ko-KR",
        mainEntity: v.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "창원에서 성공하는 방법", item: SITE.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "전국 나이트 홀 도감 40",
            item: `${SITE.url}/hall-guide-9/`,
          },
          { "@type": "ListItem", position: 3, name: v.keyword, item: url },
        ],
      },
  ];
}

export default function HallPage({ venue: v }: { venue: HallVenue }) {
  /* ★ 2026-08-26 — 관련 링크가 적으면 색인이 안 된다. 모자라면 6개까지 채운다. */
  const related = (() => {
    const out = v.related.map((s) => HALL_BY_SLUG[s]).filter(Boolean);
    if (out.length < 6) {
      /* ★ 자기 위치 다음부터 순환해 채운다 — 앞에서부터 채우면 뒤쪽 가게가 고립된다 */
      const have = new Set(out.map((x) => x.slug));
      const base = Math.max(0, HALL_VENUES.findIndex((x) => x.slug === v.slug));
      for (let i = 1; out.length < 6 && i <= HALL_VENUES.length; i++) {
        const o = HALL_VENUES[(base + i) % HALL_VENUES.length];
        if (!o || o.slug === v.slug || have.has(o.slug)) continue;
        out.push(o); have.add(o.slug);
      }
    }
    return out.slice(0, 6);
  })();

  /* 2026-09-25 전부10 — 사실 표·전화·광고 라벨은 장부(lib/ledger.ts) verified 값만 */
  const 장 = ledgerOf(v.keyword);
  const 쪽광 = pageAdvOf(hallPath(v.slug));
  const 광고 = !!쪽광 || !!(장?.adv && 장.telephone);
  const 번호 = 쪽광 ? 쪽광.telephone : 광고 ? (장!.telephone as string) : "";
  const 담당 = 쪽광 ? 쪽광.nickname : 광고 ? (장!.nickname ?? "") : "";
  const 사실줄: [string, string][] = [["업소명", v.spaced]];
  if (장?.address) 사실줄.push(["주소", 장.address]);
  if (장?.openingHours) 사실줄.push(["영업시간", 장.openingHours]);
  if (장?.parking) 사실줄.push(["주차", 장.parking]);
  if (장?.ageLimit) 사실줄.push(["출입 연령", 장.ageLimit]);
  if (광고) { 사실줄.push(["전화", 번호]); if (담당) 사실줄.push(["담당", 담당]); }
  /* [네이버70-1나 · 2026-11-08] 대표 쪽이 따로 있는 가게면 맨 위에 그쪽으로 가는 한 줄 · lib/search-exclude.ts */
  const 대표줄 = 대표로가는쪽찾기(hallPath(v.slug));

  return (
    <Salted seed={hallPath(v.slug) + "/"}>
      <style dangerouslySetInnerHTML={{ __html: HALL_CSS }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(v)) }}
      />

      <div className="hall">
        <main className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
          <nav aria-label="현재 위치" className="mb-5 text-xs text-[#C9AFA8]">
            <Link href="/">홈</Link>
            <span className="px-1.5">›</span>
            <Link href="/hall-guide-9">전국 나이트 홀 도감 40</Link>
            <span className="px-1.5">›</span>
            <span>{v.keyword}</span>
          </nav>

          <article>
            {/* ① 도입 — 답은 끝에 둔다 */}
            <header className="mb-7">
              {/* ★ 설계도 4장 — 광고주 쪽에는 상단에 「광고」 라벨을 단다(장부의 광고주만). */}
              {광고 && !쪽광 ? (
                <p
                  className="ad-label"
                  style={{
                    display: "inline-block", margin: "0 0 10px", padding: "3px 10px",
                    border: "1px solid #c9a227", borderRadius: 4,
                    fontSize: 12, color: "#c9a227", letterSpacing: ".04em",
                  }}
                >
                  광고
                </p>
              ) : null}
              <p className="plan-label">
                {v.areaLabel} · {v.hallType}
              </p>
              <h1 className="mt-2">{v.title}</h1>
              <p className="mt-3 text-sm text-[#C9AFA8]">
                홀 도감 · 마지막 정리{" "}
                <time dateTime={HALL_UPDATED}>2026년 8월 17일</time>
              </p>
            </header>
            {대표줄 ? (
              <p className="mb-7 text-[15px] text-[#C9AFA8]">
                {대표줄.앞}
                <a className="text-gold underline" href={대표줄.대표}>{대표줄.링크}</a>
                {대표줄.뒤}
              </p>
            ) : null}

            <div className="space-y-4 text-[15px] sm:text-base">
              {v.lead.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* ② 핵심 3줄 직답 박스 — AI 답변엔진이 그대로 인용할 수 있는 블록 */}
            <aside data-r="lead" className="plan mt-8" aria-label="핵심 3줄">
              <p className="plan-label">핵심 3줄</p>
              <ol className="mt-3 space-y-2 text-[15px]">
                {v.answer3.map((a, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="serif shrink-0 text-[#C9A227]">
                      {i + 1}.
                    </span>
                    <span>{a}</span>
                  </li>
                ))}
              </ol>
            </aside>

            {/* 썸네일 — og:image 와 같은 파일을 본문에도 실제로 렌더한다 */}
            <figure className="mt-8">
              <OgThumb pathname={hallPath(v.slug)} alt={v.ogAlt} v={(v as { ogV?: string }).ogV} />
            </figure>

            {/* ③ 사실 표 — 장부로 확인된 항목만 */}
            <section className="mt-10">
              <h2>확인된 사실만 모은 표</h2>
              <table data-r="facts" className="fact-table mt-4">
                <caption className="sr-only">
                  {factCaption(v.slug)}
                </caption>
                <tbody>
                  {사실줄.map(([k, val]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{쪽광 && k === "전화" ? <a href={`tel:${phoneDigits(번호)}`}>{val}</a> : val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-xs text-[#C9AFA8]">{unverifiedNote(v.slug)}</p>
            </section>

            {/* ④ 공간 소제목 — 입구 → 플로어 → 테이블 → 부스 */}
            {v.sections.map((s) => (
              <section key={s.h2}>
                <h2>{s.h2}</h2>
                <p className="mt-2">
                  <span className="zone-tag">{s.zone}</span>
                </p>
                <div className="mt-3 space-y-4 text-[15px] sm:text-base">
                  {s.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {s.note ? (
                  <div className="plan mt-5">
                    <p className="plan-label">좌석 메모</p>
                    <p className="mt-2 text-[15px]">{s.note}</p>
                  </div>
                ) : null}
              </section>
            ))}

            {/* ⑤ 맨 끝 — 제목이 던진 질문의 답 */}
            <section className="mt-12">
              <h2>{v.title.split(",")[1]?.trim() ?? "정리"}, 그래서 답은</h2>
              <div className="mt-3 space-y-4 text-[15px] sm:text-base">
                {v.finalAnswer.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>

            {/* ⑥ FAQ 3 */}
            <section className="mt-12">
              <h2>자주 묻는 질문</h2>
              <div className="mt-4 space-y-3">
                {v.faq.map((f) => (
                  <details key={f.q} data-r="qa" className="plan">
                    <summary data-r="q" className="serif cursor-pointer pr-6 font-bold text-[#E8C766]">
                      {f.q}
                    </summary>
                    <p data-r="a" className="mt-3 text-[15px]">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <GuideExtra pathname={hallPath(v.slug)} />

            {/* ⑦ 한 줄 정리 */}
            <section data-r="closewrap" className="mt-12">
              <div className="plan">
                <p className="plan-label">한 줄 정리</p>
                <p data-r="close" className="serif mt-3 text-lg leading-8 text-[#E8C766]">
                  {v.oneline}
                </p>
                {/* 2026-09-25 — 여기 있던 전화 단추는 뺐다: 같은 번호가 본문에 4~5번 나와 신고 검사(C2-15 번호 반복 3회 이하)에 걸렸다. 번호는 사실 표와 아래 고정 전화바에 있다 */}
              </div>
            </section>

            <section className="mt-10 border border-[#7A3247] p-5 text-sm text-[#C9AFA8]">
              <h2 className="!mt-0 !text-sm !text-[#C9AFA8]">이용 안내</h2>
              <ul className="mt-2 space-y-1.5">
                {v.notice.map((n) => (
                  <li key={n}>· {n}</li>
                ))}
              </ul>
            </section>
          </article>

          {/* ★ 다른 쪽으로 보내는 링크 묶음이라 nav 가 맞는 태그다 (2026-08-30) */}
          <nav
            aria-label="다른 홀 도감"
            className="mt-12 border-t border-[#7A3247] pt-8"
          >
            <p className="plan-label">{relLabel(v.slug)}</p>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {related.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={hallPath(o.slug)}
                    className="block border border-[#7A3247] bg-[#3B0F1D] p-4 transition hover:border-[#C9A227]"
                  >
                    <p className="serif text-sm font-bold text-[#E8C766]">
                      {o.keyword}
                    </p>
                    <p className="mt-1 text-xs text-[#C9AFA8]">{o.areaLabel}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-center text-sm">
              <Link href="/hall-guide-9" className="underline">
                {allHallsLink(v.slug)}
              </Link>
            </p>
          </nav>
              <p className="mt-3 text-[13px] leading-7 text-gray-400">{쪽광 ? 쪽광.rel + " 만 19세 이상만 출입할 수 있습니다." : `${고지고르기(v.slug, 광고)} 운영 사정에 따라 내용은 바뀔 수 있습니다.`}</p>
</main>
      </div>

      {광고 ? (
        <div className="hallbar" role="complementary" aria-label="전화 연결">
          {쪽광 ? (
            <a href={`tel:${phoneDigits(번호)}`} aria-label={`전화 걸기 ${번호}`}>{번호}</a>
          ) : (
          <a href={`tel:${phoneDigits(번호)}`}>
            📞 {v.keyword} {담당} {번호}
          </a>
          )}
        </div>
      ) : (
        <div className="hallbar" role="complementary" aria-label="광고 문의">
          <span>
            광고문의 카톡 <b>{ADS.kakao}</b>
          </span>
        </div>
      )}
    </Salted>
  );
}
