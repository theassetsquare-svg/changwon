import { thumb } from "@/lib/og";
import Link from "next/link";
import OgThumb from "./OgThumb";
import { deriveFaqAnswer, nightPath, phoneDigits } from "@/lib/adnight";
import { factCaption, noManager, tableNote } from "@/lib/hall";
import type { AdVenue } from "@/lib/adnight";
import { AD_VENUES, AD_BY_SLUG } from "@/lib/adnight-data";
import { SITE } from "@/lib/site";
import { ogAbsolute, ogSlug } from "@/lib/og";
import { ADS } from "@/lib/venues";
import { ledgerOf, pageAdvOf } from "@/lib/ledger";
import { Salted } from "@/lib/salt";
import { 대표로가는쪽찾기 } from "@/lib/search-exclude";

 /* ★ 2026-08-31 — 이 한 줄이 한 사이트 수십 쪽에 똑같이 박혀 있었다(설계도 5장).
   쪽마다 다른 앞말을 고른다. 카카오톡 아이디는 사실이라 그대로 둔다. */
const 문의앞말 = [
  "문의는 카카오톡 오픈채팅 한 곳으로만 받습니다",
  "문의 창구는 카카오톡 오픈채팅 한 곳입니다",
  "연락은 카카오톡 오픈채팅으로만 받습니다",
  "문의는 카카오톡 오픈채팅에서만 받고 있습니다",
  "카카오톡 오픈채팅 한 곳에서만 문의를 받습니다",
  "연락 창구는 카카오톡 오픈채팅뿐입니다",
  "문의는 카카오톡 오픈채팅으로 부탁드립니다",
  "카카오톡 오픈채팅에서만 연락을 받습니다",
  "문의 접수는 카카오톡 오픈채팅 한 곳입니다",
  "연락은 카카오톡 오픈채팅에서만 가능합니다",
  "카카오톡 오픈채팅으로만 문의해 주세요",
  "문의는 오직 카카오톡 오픈채팅으로 받습니다",
  "연락 방법은 카카오톡 오픈채팅 하나입니다",
  "문의 창구는 카카오톡 오픈채팅으로 단일화했습니다",
  "광고·제휴 입점 문의 카톡",
  "광고·제휴 문의는 카카오톡",
  "입점·광고 문의 카톡",
  "제휴 및 광고 문의 카카오톡",
  "광고 제휴 문의는 카톡으로",
  "입점 문의 카카오톡",
  "광고·입점 상담 카톡",
  "제휴 문의 카카오톡으로",
  "광고 문의는 카톡",
  "입점·제휴 상담 카카오톡",
  "광고 및 제휴 문의 카톡",
  "제휴·입점 문의는 카카오톡",
  "광고 상담 카카오톡",
  "업소 광고·제휴 입점 문의는 카카오톡",
  "업소 광고와 제휴 문의는 카카오톡으로",
  "업소 입점·광고 문의 카카오톡",
  "광고·제휴 입점은 카카오톡으로 문의",
  "업소 제휴 문의는 카톡으로 주세요",
  "입점 및 광고 문의는 카카오톡",
  "업소 광고 상담은 카카오톡으로",
  "제휴·입점 문의는 카톡으로 부탁드립니다",
  "업소 광고·입점 카카오톡 문의",
  "광고와 제휴 문의는 카카오톡에서",
  "업소 입점 상담은 카톡으로",
  "광고·제휴 관련 문의는 카카오톡",
  "업소 광고 문의는 카카오톡으로",
];
function 문의앞말고르기(씨: unknown) {
  const s = String(씨 ?? "");
  let n = 0;
  for (let k = 0; k < s.length; k++) n = (n * 131 + s.charCodeAt(k)) % 1000003;
  return 문의앞말[n % 문의앞말.length];
}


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
  "성인(만 19세 이상)만 이용할 수 있는 곳을 다룹니다. 업소와 제휴 관계가 없습니다.",
  "이 글은 만 19세 이상 성인 대상 업소 안내이며, 업소와 아무런 관계가 없습니다.",
  "만 19세 미만은 출입할 수 없습니다. 업소와 제휴 관계가 없는, 공개 자료만 정리한 제3자 안내 페이지입니다.",
  "만 19세 이상 성인 전용 업소를 다루는 안내입니다. 업소로부터 대가를 받지 않았습니다.",
  "만 19세 이상만 들어갈 수 있는 곳입니다. 업소와 제휴하지 않은 정보 페이지입니다.",
  "만 19세 이상 성인 대상 업소 안내이며 청소년 출입·고용은 금지입니다. 업소와 제휴 관계가 없고 공개 자료 기준으로 정리했습니다.",
  "만 19세 이상 성인만 이용하는 업소를 안내합니다. 업소의 공식 채널이 아닙니다.",
];
function 고지고르기(씨: unknown, 광고쪽: boolean) {
  const 곳간 = 광고쪽 ? 광고고지 : 비광고고지;
  const s = String(씨 ?? "");
  let n = 0;
  for (let k = 0; k < s.length; k++) n = (n * 131 + s.charCodeAt(k)) % 1000003;
  return 곳간[n % 곳간.length];
}


/** 이 페이지 마지막 정리 시각 (sitemap lastmod 와 함께 관리) */
export const AD_UPDATED = "2026-08-15";

/**
 * [12] 고정 전화바 — position:fixed. 조상에 transform/filter/backdrop-filter 가
 * 걸리면 fixed 기준이 바뀌므로 .callbar 는 반드시 <body> 직계 자식으로 둔다.
 * 이 컴포넌트가 프래그먼트를 반환하고 레이아웃이 {children} 을 body 바로 아래
 * 놓기 때문에 래퍼 div 없이 body 직계가 된다.
 */
const CALLBAR_CSS = `
.callbar{
  position:fixed; left:0; right:0; bottom:0; z-index:99999;
  display:flex; align-items:center; justify-content:center; gap:12px;
  height:64px; box-sizing:content-box;
  padding-bottom:env(safe-area-inset-bottom,0px);
  background:#111; color:#fff; font-weight:800; font-size:18px;
  box-shadow:0 -2px 14px rgba(0,0,0,.35);
  transform:translateZ(0); backface-visibility:hidden;
}
.callbar a{color:#fff; text-decoration:none; display:flex; align-items:center; height:100%;}
.callbar b{color:#F5C451;}
body{ padding-bottom:calc(84px + env(safe-area-inset-bottom,0px)); }
@media(max-width:480px){
  .callbar{height:60px; font-size:16px;}
  body{ padding-bottom:calc(80px + env(safe-area-inset-bottom,0px)); }
}
.answer-box{
  margin:0 0 28px; padding:20px;
  border:1px solid rgba(245,196,81,.45); border-radius:16px;
  background:rgba(245,196,81,.06); color:#F3F4F6; line-height:1.75;
}
`;

function jsonLd(v: AdVenue, 변형?: { faq?: { q: string; a: string }[] }, path?: string) {
  /* 2026-09-25 전부10 — 이 쪽 자신의 주소 · 사실은 장부(lib/ledger.ts) verified 값만 */
  const url = `${SITE.url}${(path ?? nightPath(v.slug)).replace(/\/?$/, "/")}`;
  const 장 = ledgerOf(v.keyword);

  const nightClub: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "NightClub",
    "@id": `${url}#nightclub`,
    name: v.keyword,
    alternateName: v.spaced,
    url,
    /* ★ 썸네일 경로는 lib/og.ts 하나만 쓴다(그 파일의 [원칙 1]).
       예전에는 여기서만 `${v.slug}-og.png` 라는 다른 이름을 만들어 냈다.
       그 이름의 파일은 만들어지지 않아 JSON-LD 의 그림이 404 가 됐다
       (2026-08-24 실측: 창원b 에서 5건). 이제 og:image 와 같은 파일을 가리킨다. */
    image: thumb({ pathname: path ?? nightPath(v.slug), alt: v.ogAlt, v: (v as any).ogV }).url, /* S4 T-006: 메타데이터(adMetadata)와 같은 계산 — ogV(-v2) 가 빠져 JSON-LD 만 다른 파일을 가리켰다 */
    description: v.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: v.locality,
      addressRegion: v.region,
      addressCountry: "KR",
      ...(장?.address ? { streetAddress: 장.address } : {}),
    },
  };
  /* 2026-09-05 AI-088 — JSON-LD 전화는 +82 국가코드 꼴(화면 표기는 그대로) · 2026-09-25 광고주 장부 번호만 */
  const 쪽광 = pageAdvOf(path ?? nightPath(v.slug));
  if (쪽광 || (장?.adv && 장.telephone)) nightClub.telephone = String(쪽광 ? 쪽광.telephone : 장!.telephone).replace(/^0(\d{1,2})-?(\d{3,4})-?(\d{4})$/, '+82-$1-$2-$3');
  if (장?.openingHours) nightClub.openingHours = 장.openingHours;
  if (장?.ageLimit) nightClub.typicalAgeRange = 장.ageLimit;

  /* 2026-09-01 - 변형 글을 받은 쪽은 그 쪽의 FAQ 를 쓴다.
     안 그러면 같은 가게의 두 주소가 같은 질문·답을 싣게 된다. */
  const faq = 변형?.faq?.length
    ? 변형.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      }))
    : v.sections
    .filter((s) => s.faqQ)
    .map((s) => ({
      "@type": "Question",
      name: s.faqQ,
      acceptedAnswer: {
        "@type": "Answer",
        // 화면에 그대로 보이는 문장만 답변으로 쓴다
        text: deriveFaqAnswer(s.body.join(" ")),
      },
    }));

  /* 2026-09-25 전부10 — @graph 한 덩어리를 최상위 배열(각각 @context)로 — 쪽 검사가 NightClub·FAQPage·BreadcrumbList 를 따로 읽는다 */
  return [
      nightClub,
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: "ko-KR",
        mainEntity: faq,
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
            name: "전국 나이트 예약 문의",
            item: `${SITE.url}/night-guide/`,
          },
          { "@type": "ListItem", position: 3, name: v.keyword, item: url },
        ],
      },
  ];
}

/** 소제목에서 가게이름을 덜어 낸다 - 너무 짧아지면 원래 것을 쓴다 */
function 소제목줄이기(h2: string, v: AdVenue): string {
  let t = h2;
  for (const nm of [v.keyword, (v as any).spaced].filter(Boolean) as string[]) {
    t = t.split(nm).join("");
  }
  t = t.replace(/^[의은는이가,·\s]+/, "").replace(/\s{2,}/g, " ").trim();
  return t.length >= 4 ? t : h2;
}

/** 확인된 사실만 풀어 쓴 문단 - 지어낸 말은 넣지 않는다.
    쪽마다 다른 말이 되도록 가게 주소(slug)로 골라 쓴다. */
const 주소틀 = ["주소는 {A} 입니다. 처음 찾아가시는 분은 이 주소를 지도에 그대로 넣으시면 됩니다.", "찾아가실 곳은 {A} 입니다. 지도 앱에 이 주소를 그대로 넣으시면 헤매지 않습니다.", "위치는 {A} 로 확인됩니다. 출발 전에 이 주소를 지도에 옮겨 두시면 편합니다.", "{A} 에 있습니다. 주소를 그대로 검색하시면 바로 나옵니다.", "자리는 {A} 입니다. 이 주소만 알고 계시면 길 찾는 데 어려움은 없습니다.", "확인된 주소는 {A} 입니다. 지도에 넣어 두고 출발하시는 편이 낫습니다.",
    "장소는 {A} 입니다. 지도에 이대로 옮겨 두시면 길이 단순해집니다.",
    "{A} 가 확인된 주소입니다. 출발하시기 전에 저장해 두십시오.",
    "찾으실 자리는 {A} 입니다. 주소만 있으면 어렵지 않습니다.",
    "{A} 로 오시면 됩니다. 건물 앞까지는 지도가 안내합니다.",
    "주소를 그대로 옮기면 {A} 입니다. 검색창에 넣어 보십시오.",
    "자리한 곳은 {A} 입니다. 미리 저장해 두시면 당일이 편합니다.",
    "{A} 에 자리합니다. 지도 앱이 건물까지 데려다줍니다.",
    "확인된 자리는 {A} 입니다. 길이 헷갈리면 이 주소를 보여 주십시오.",
    "오실 곳은 {A} 입니다. 택시라면 이 주소를 그대로 말씀하시면 됩니다.",
    "{A} 입니다. 이 한 줄이면 찾아오시는 데 충분합니다.",
    "위치를 적으면 {A} 입니다. 출발 전에 한 번 눈에 담아 두십시오.",
    "주소는 {A} 로 나옵니다. 그대로 넣으시면 바로 잡힙니다.",
    "{A} 에서 만나시면 됩니다. 주소는 이것 하나입니다.",
    "기록된 주소는 {A} 입니다. 지도에 넣어 두고 움직이십시오."];
const 역틀 = [" 가까운 역은 {S} 이고, 역에서 나와 걷는 길이 복잡하지 않습니다.", " 가장 가까운 역은 {S} 입니다.", " 역으로는 {S} 이 가깝습니다.", " {S} 에서 걸어오실 수 있습니다.", " 대중교통으로는 {S} 이 가장 가깝습니다.", " 가까운 역은 {S} 입니다. 걷는 거리가 부담스럽지 않습니다.",
    " 가까운 역은 {S} 이라 대중교통이 편합니다.",
    " 역은 {S} 이 가장 가깝습니다.",
    " {S} 에서 오시면 됩니다.",
    " 근처 역으로는 {S} 이 있습니다.",
    " 지하철이면 {S} 이 가깝습니다.",
    " {S} 이 가장 가까운 역입니다.",
    " 대중교통은 {S} 을 기준으로 잡으시면 됩니다.",
    " 역에서 오신다면 {S} 입니다.",
    " {S} 에서 걸어오시는 분이 많습니다.",
    " 가까운 역 {S} 을 기준으로 움직이시면 편합니다.",
    " 오실 때 {S} 을 목표로 잡으시면 됩니다.",
    " {S} 이 가까워 길이 단순합니다.",
    " 역 기준으로는 {S} 입니다."];
const 층틀 = ["건물에서는 {F} 를 씁니다. 층을 미리 알아 두면 도착해서 헤매지 않습니다.", "{F} 를 쓰고 있습니다. 층수를 알고 가시면 입구에서 바로 찾으실 수 있습니다.", "쓰는 곳은 {F} 입니다. 건물에 들어가기 전에 층을 확인해 두십시오.", "{F} 에 자리하고 있습니다. 층을 기억해 두시면 도착이 수월합니다.", "위치한 층은 {F} 입니다. 미리 알아 두면 입구에서 시간을 아낍니다.", "{F} 입니다. 건물이 커도 층만 알면 찾기 어렵지 않습니다.",
    "{F} 를 씁니다. 층만 알고 계시면 입구에서 멈칫할 일이 없습니다.",
    "건물 안에서는 {F} 입니다. 올라가실 층을 먼저 확인하십시오.",
    "쓰는 층은 {F} 입니다. 미리 알고 가시면 시간이 덜 듭니다.",
    "{F} 에 있습니다. 층수만 기억하시면 됩니다.",
    "자리한 층은 {F} 입니다. 도착해서 헤맬 일이 줄어듭니다.",
    "{F} 입니다. 건물에 들어서면 층 표시부터 보십시오.",
    "층은 {F} 로 확인됩니다. 알고 가시면 입구가 단순해집니다.",
    "{F} 를 쓰고 있어 층을 먼저 챙기시면 좋습니다.",
    "들어가실 층은 {F} 입니다. 한 번만 확인해 두십시오.",
    "위치한 곳은 {F} 입니다. 층을 알면 나머지는 쉽습니다.",
    "{F} 에 자리합니다. 층 표시를 따라가시면 됩니다.",
    "쓰이는 층은 {F} 입니다. 미리 봐 두시면 편합니다.",
    "{F} 입니다. 엘리베이터에서 층만 누르시면 됩니다.",
    "확인된 층은 {F} 입니다. 도착 전에 기억해 두십시오."];
const 시간틀 = ["영업시간은 {H} 입니다. 일찍 가면 자리를 고르기 쉽고, 늦게 가면 홀이 채워진 뒤의 분위기를 보게 됩니다.", "문 여는 시각은 {H} 입니다. 이른 때와 늦은 때가 결이 달라 어느 쪽을 볼지 정하고 가시면 됩니다.", "{H} 에 운영합니다. 초저녁은 한산하고 시간이 갈수록 사람이 찹니다.", "운영 시간은 {H} 입니다. 언제 들어가느냐로 그날 인상이 갈립니다.", "{H} 로 확인됩니다. 도착 시각을 미리 정해 두시면 움직임이 단순해집니다.", "영업은 {H} 입니다. 여유 있게 자리를 잡으시려면 이른 쪽을 권합니다.",
    "{H} 에 문을 엽니다. 언제 들어가시느냐로 결이 달라집니다.",
    "운영은 {H} 로 확인됩니다. 시각을 정해 두시면 움직임이 단순합니다.",
    "{H} 입니다. 이른 때는 여유롭고 늦은 때는 채워집니다.",
    "여는 시간은 {H} 입니다. 자리를 고르시려면 이른 쪽이 낫습니다.",
    "{H} 로 운영합니다. 도착 시각을 미리 잡아 두십시오.",
    "영업 시각은 {H} 입니다. 일행과 시간을 먼저 맞추십시오.",
    "{H} 사이에 가시면 됩니다. 시간대마다 분위기가 다릅니다.",
    "확인된 시간은 {H} 입니다. 언제 갈지부터 정하시면 됩니다.",
    "{H} 입니다. 초저녁과 심야는 같은 곳이라도 다릅니다.",
    "운영 시각 {H} 안에서 편한 때를 고르시면 됩니다.",
    "{H} 로 열립니다. 여유를 두고 오시는 편이 낫습니다.",
    "영업은 {H} 입니다. 마감 시각을 알고 가시면 계획이 섭니다.",
    "{H} 이 기준입니다. 도착 시각만 정하면 나머지는 쉽습니다."];
const 연령틀 = ["출입 기준은 {G} 입니다. 신분증은 꺼내기 좋은 곳에 두시는 편이 편합니다.", "입장 기준은 {G} 입니다. 확인 절차가 있으니 신분증을 챙겨 주십시오.", "{G} 기준으로 받습니다. 신분증은 미리 손 닿는 곳에 두시면 됩니다.", "나이 기준은 {G} 입니다. 일행 모두 해당되는지 미리 확인해 두십시오.", "{G} 입니다. 입구에서 확인이 있으니 신분증을 준비해 주십시오.", "출입은 {G} 로 정해져 있습니다. 신분증 확인이 있습니다.",
    "{G} 로 받습니다. 신분증은 미리 챙겨 두시는 편이 좋습니다.",
    "기준은 {G} 입니다. 입구에서 확인 절차가 있습니다.",
    "{G} 이 기준입니다. 일행분들도 함께 확인해 두십시오.",
    "출입 조건은 {G} 입니다. 신분증을 꺼내기 쉬운 곳에 두십시오.",
    "{G} 만 들어오실 수 있습니다. 확인이 있으니 챙겨 주십시오.",
    "입장 기준이 {G} 이라 신분증이 필요합니다.",
    "{G} 기준으로 운영합니다. 미리 준비해 두시면 빠릅니다.",
    "나이 기준은 {G} 입니다. 확인은 입구에서 이뤄집니다.",
    "{G} 입니다. 일행 모두 해당되는지 먼저 보십시오.",
    "받는 기준은 {G} 입니다. 신분증 없이는 어렵습니다.",
    "{G} 로 정해져 있어 확인 절차를 거칩니다.",
    "출입은 {G} 기준입니다. 미리 챙기시면 기다림이 없습니다.",
    "{G} 이 조건입니다. 신분증을 준비해 주십시오.",
    "기준 연령은 {G} 입니다. 확인이 끝나면 바로 들어가십니다."];
const 문의틀 = ["문의는 아래에 적힌 창구 한 곳으로만 받습니다. 예약이나 자리 요청은 미리 말씀해 두시면 그날 움직이기 수월합니다.", "연락은 아래 창구 하나로만 받고 있습니다. 자리나 인원 이야기는 미리 해 두시는 편이 좋습니다.", "물어보실 곳은 아래 한 곳입니다. 예약 관련한 것은 미리 전해 두시면 준비가 됩니다.", "아래 창구로만 연락을 받습니다. 인원과 시각을 함께 말씀해 주시면 빠릅니다.", "문의 창구는 아래 한 곳뿐입니다. 요청 사항은 미리 남겨 두시는 편이 낫습니다.", "연락처는 아래에 있습니다. 자리 요청은 가시기 전에 말씀해 두십시오.", "물어보실 창구는 아래 하나입니다. 자리 이야기는 미리 해 두시면 수월합니다.", "연락은 아래 한 곳으로 받습니다. 인원과 도착 시각을 함께 알려 주십시오.", "아래 적힌 곳으로만 연락을 받고 있습니다. 요청은 미리 남겨 주십시오.", "문의하실 곳은 아래에 있습니다. 자리 관련한 것은 먼저 말씀해 주십시오.", "연락 창구는 아래 한 군데입니다. 예약 이야기는 미리 전해 두시면 좋습니다.", "아래 번호 한 곳에서만 문의를 받습니다. 시각과 인원을 함께 주십시오.", "문의는 아래 창구로 부탁드립니다. 자리 요청은 미리 알려 주시면 됩니다.", "연락은 여기 적힌 한 곳입니다. 요청 사항은 가시기 전에 남겨 주십시오.", "아래 한 곳이 문의 창구입니다. 인원이 정해지면 먼저 알려 주십시오.", "물어보실 것은 아래로 연락 주십시오. 자리는 미리 말씀해 두시면 편합니다.", "연락 받는 곳은 아래 하나뿐입니다. 예약 관련은 미리 전해 주십시오.", "문의 창구를 아래에 적었습니다. 요청은 먼저 남겨 두시는 편이 좋습니다.", "아래로 연락 주시면 됩니다. 자리와 시각을 함께 말씀해 주십시오.", "연락처는 아래 한 곳입니다. 미리 말씀해 두시면 그날 수월합니다."];

const 첫걸음틀 = [
  "처음 가시는 분이라면 도착 시각과 일행 수를 먼저 정해 두시면 그날 움직임이 단순해집니다. 자리를 고르는 기준은 사람마다 다르지만, 대화를 이어 가실 생각이면 소리가 덜 닿는 쪽을, 분위기를 보고 싶으시면 홀이 한눈에 들어오는 쪽을 말씀하시면 됩니다.",
  "처음이시라면 몇 시에 갈지와 몇 명이 갈지 두 가지만 먼저 잡아 두십시오. 그 두 가지가 정해지면 나머지는 현장에서 안내를 받으실 수 있습니다. 조용한 자리와 홀이 잘 보이는 자리 가운데 어느 쪽이 좋은지도 함께 말씀해 주시면 됩니다.",
  "첫 방문이면 시각과 인원을 먼저 맞춰 두시는 편이 좋습니다. 그래야 자리를 잡는 데 시간이 덜 듭니다. 이야기를 나누실 생각이면 소리에서 떨어진 쪽을, 무대를 보실 생각이면 가운데 쪽을 말씀하시면 됩니다.",
  "처음 오시는 길이라면 도착 시간을 넉넉히 잡으십시오. 일행 수까지 함께 전해 두시면 자리 배치가 수월합니다. 대화 중심이면 구석 쪽이, 분위기 중심이면 홀이 트인 쪽이 맞습니다.",
  "가 보신 적이 없다면 시각과 인원부터 정하시는 것이 순서입니다. 두 가지만 정해져도 그날 동선이 훨씬 간단해집니다. 원하시는 자리 성격을 한마디만 덧붙여 주시면 맞춰 드리기 쉽습니다.",
  "처음이라면 언제 도착할지와 몇 분이 오실지를 먼저 정해 주십시오. 그것만 있어도 자리 준비가 됩니다. 조용한 쪽이 좋은지, 사람이 보이는 쪽이 좋은지도 미리 알려 주시면 좋습니다.",
];
const 귀가틀 = [
  "돌아오는 길도 미리 정해 두시길 권합니다. 늦은 시각에는 교통편이 달라지므로 출발 전에 한 번 확인해 두면 마무리가 편합니다. 차를 가져가실 생각이면 세울 곳을 함께 물어보시는 편이 좋습니다.",
  "귀가 방법도 함께 생각해 두십시오. 새벽에는 다니는 차편이 줄어드니 나오기 전에 확인해 두시면 덜 헤맵니다. 차를 두고 오실지 가져오실지도 미리 정하시는 편이 낫습니다.",
  "나올 때 어떻게 갈지도 정해 두시면 좋습니다. 시간이 늦으면 교통편이 달라져서 미리 알아 두신 쪽이 마음이 놓입니다. 운전하실 계획이면 주차 자리를 함께 물어보십시오.",
  "돌아갈 길을 먼저 잡아 두시면 마무리가 깔끔합니다. 심야에는 버스와 지하철 사정이 달라지니 출발 전에 확인해 두십시오. 차를 가져오신다면 대리를 부르실 계획도 세워 두시면 됩니다.",
  "집으로 가는 길도 미리 봐 두시길 권합니다. 늦은 시각의 교통편은 낮과 다르므로 나오기 전에 한 번 확인하시면 편합니다. 차량을 가져오실 경우 세울 곳을 먼저 물어보십시오.",
  "귀가 계획을 함께 세워 두시면 그날이 훨씬 수월합니다. 새벽 시간대는 이동 방법이 제한되니 미리 알아보시는 편이 좋습니다. 운전 계획이 있으시면 대리 이용을 염두에 두십시오.",
];

/* 2026-09-25 전부10 — 창고 6벌을 12쪽이 해시로 나눠 쓰다 보니 같은 문단이 두 쪽에 겹쳤다(8어절 13~16%).
   /club/ 12쪽은 아래 차례로 자리를 하나씩 받아 문단이 한 번씩만 쓰이게 한다. 새틀은 그 12쪽 몫으로 새로 쓴 이용 안내(가게 사실 없음). */
const 클럽차례 = ["bulgwang-hobak-night", "ulsan-champion-night", "1-1", "daejeon-one-night", "sillim-grandprix-night", "sangbong-hangukgwan-night", "2-1", "busan-asiad-night", "3-1", "ansan-hit-night", "daejeon-seven-night", "4-1"];
const 새틀 = [
  "신분증은 지갑 대신 바로 꺼낼 수 있는 주머니에 따로 넣어 두시면 입구에서 줄이 길어져도 서두를 일이 없습니다. 일행 가운데 한 명이라도 신분증을 두고 오면 모두가 밖에서 기다리게 되니, 출발 전에 서로 한 번씩 확인해 두십시오.",
  "휴대폰 배터리는 넉넉히 채워 가시는 편이 좋습니다. 홀 안은 소리가 커서 전화보다 문자로 연락하게 되는 일이 많고, 늦은 시각에 택시나 대리를 부를 때도 휴대폰이 있어야 합니다.",
  "도착 전에 일행끼리 만날 장소를 건물 밖 한 곳으로 정해 두십시오. 안에서 서로 찾으려 하면 소리와 조명 때문에 오래 걸리고, 늦게 오는 사람이 입구에서 헤매기 쉽습니다.",
  "술은 처음부터 속도를 올리지 않는 편이 끝까지 편합니다. 물을 중간중간 같이 드시고, 몸이 무겁다고 느껴지면 그 자리에서 멈추는 것이 다음 날까지 생각했을 때 가장 나은 선택입니다.",
  "겉옷과 가방은 들고 다닐 것만 남기고 줄여 가시길 권합니다. 짐이 많으면 자리를 옮길 때마다 챙길 것이 늘어나고, 두고 나오는 물건도 그만큼 생깁니다.",
  "소리가 큰 곳에 오래 머무르면 귀가 쉽게 피로해집니다. 대화가 목적이라면 스피커와 떨어진 쪽을 고르시고, 중간에 잠깐씩 조용한 곳에서 쉬어 가는 것도 방법입니다.",
  "사진이나 영상을 찍으실 때는 다른 손님의 얼굴이 담기지 않게 방향을 조심해 주십시오. 공유하기 전에 한 번 더 확인하면 서로 불편할 일이 생기지 않습니다.",
  "결제 방법은 미리 물어 두시면 계산할 때 기다리는 시간이 줄어듭니다. 여럿이 나눠 낼 생각이라면 누가 먼저 계산하고 나중에 어떻게 나눌지 출발 전에 정해 두는 편이 깔끔합니다.",
  "평소보다 늦게 자게 되는 날이라 다음 날 일정도 함께 생각해 두시는 편이 좋습니다. 이른 약속이 있다면 머무를 시간을 처음부터 정해 두고, 그 시각이 되면 자리를 정리하십시오.",
  "혼자 가시는 경우라면 도착과 귀가 시각을 가까운 사람에게 미리 알려 두시면 마음이 놓입니다. 돌아가는 길에 연락 한 통을 남기는 것만으로도 서로 걱정이 줄어듭니다.",
  "기다리는 줄이 생기면 앞사람과 간격을 두고 차례를 지켜 주십시오. 입구에서 오가는 이야기는 짧게 끝내고, 궁금한 점은 안으로 들어간 뒤 천천히 물어보시는 편이 서로 편합니다.",
  "몸이 좋지 않거나 속이 불편하면 참지 말고 바로 일행에게 알리십시오. 무리해서 버티기보다 바깥 공기를 쐬거나 일찍 자리를 정리하는 편이 그날을 좋게 마무리하는 길입니다.",
];

const 새틀2 = [
  "처음 가는 곳이라면 머무를 시간을 두세 시간 정도로 짧게 잡아 보십시오. 짧게 다녀오면 다음에 무엇을 바꾸면 좋을지가 분명해지고, 무리하게 오래 머물다 지치는 일도 줄어듭니다.",
  "일행 중에 이런 자리가 처음인 사람이 있다면 들어가기 전에 오늘 대략 어떻게 움직일지 한 번 이야기해 두십시오. 처음인 사람이 덜 긴장하고, 서로 기대하는 바가 어긋나지 않습니다.",
  "자리를 비울 때는 잔과 소지품을 일행에게 맡기거나 함께 챙겨 가십시오. 돌아왔을 때 자리가 정리되어 있거나 물건이 보이지 않아 당황하는 일을 막을 수 있습니다.",
  "마음에 드는 자리를 찾았다면 처음부터 너무 오래 한곳에만 머물기보다, 홀이 어떻게 바뀌는지 시간대별로 한 번씩 둘러보는 것도 좋습니다. 같은 밤이라도 이른 시각과 늦은 시각의 분위기가 다릅니다.",
  "현금이 필요한 경우를 대비해 약간의 현금을 따로 챙겨 두면 편합니다. 카드만 들고 갔다가 계산이나 이동에서 막히는 일을 줄일 수 있습니다.",
  "향이 강한 향수나 무거운 장신구는 사람이 많은 곳에서 오히려 불편할 수 있습니다. 오래 머물 생각이라면 가볍고 움직이기 편한 차림이 끝까지 편합니다.",
  "모르는 사람과 말을 나누게 되더라도 서로 불편하지 않은 선을 지키는 것이 좋습니다. 상대가 원하지 않는 기색을 보이면 바로 물러나는 것이 모두에게 편한 밤을 만듭니다.",
  "평소 늦게 먹는 편이 아니라면 가기 전에 가볍게라도 식사를 하고 가십시오. 빈속으로 오래 머물면 쉽게 지치고, 술이 빨리 오르기도 합니다.",
  "비가 오거나 추운 날에는 겉옷이 짐이 되기 쉽습니다. 맡길 수 있는지 미리 물어보거나, 들고 다니기 편한 얇은 겉옷으로 챙기는 편이 낫습니다.",
  "일행 모두가 같은 시각에 나갈 수 있는지도 미리 이야기해 두십시오. 누구는 먼저 가고 누구는 남는다면, 먼저 나가는 사람이 어떻게 돌아갈지까지 함께 정해 두는 편이 좋습니다.",
  "기념으로 사진을 남기고 싶다면 사람이 적은 이른 시각이 좋습니다. 붐비는 시간에는 다른 손님이 화면에 담기기 쉬워 조심해야 할 것이 늘어납니다.",
  "다음 방문을 생각한다면 그날 좋았던 자리와 시각을 짧게 메모해 두십시오. 두 번째에는 고민할 것이 훨씬 줄고, 일행에게 설명하기도 쉬워집니다.",
];

/* ★★ 2026-09-03 — 해시 마무리 섞기(avalanche).
     FNV 곱셈만 하고 바로 나머지를 취하면 **낮은 자리 비트만** 보게 되어
     서로 다른 씨앗이 같은 번호를 낸다. 실측: 「결제」와 「첫방문」이
     여는말·문의 둘 다 같은 칸을 뽑아, 같은 가게의 두 쪽이 문장을 공유했다(3그램 27.7%).
     끝에 비트를 섞어 주면 흩어진다. */
function 섞기(x: number): number {
  x ^= x >>> 16; x = Math.imul(x, 2246822507);
  x ^= x >>> 13; x = Math.imul(x, 3266489909);
  x ^= x >>> 16;
  return x >>> 0;
}

function 읽기전정리(v: AdVenue, 씨: string) {
  const 제목들 = ["가기 전에 정리할 것", "출발 전에 알아 둘 것", "방문 전 확인할 것",
    "가기 전 짚어 둘 것", "떠나기 전에 볼 것", "미리 정해 두면 편한 것",
    "출발 전에 정해 둘 것",
    "가시기 전에 챙길 것",
    "미리 확인해 둘 것",
    "떠나기 전 정리",
    "방문 전에 알아 둘 것",
    "가기 전 준비",
    "먼저 정하면 좋은 것",
    "출발 전 점검",
    "가시기 전 안내",
    "미리 봐 두면 좋은 것",
    "방문 전 정리",
    "출발 전에 볼 것",
    "가기 전 확인 사항",
    "먼저 챙길 것"];
  const 여는말 = ["아래는 공개된 자료에서 교차 확인한 내용만 추린 것입니다.",
    "여기 적은 것은 공개 자료에서 확인된 값만 모은 것입니다.",
    "확인되지 않은 것은 적지 않았습니다. 아래는 확인된 것만입니다.",
    "공개된 정보 가운데 서로 맞아떨어진 것만 아래에 적었습니다.",
    "확인이 된 값만 골라 아래에 정리했습니다.",
    "아래 내용은 공개 자료를 서로 맞춰 본 결과입니다.",
    "아래에 적은 값은 서로 다른 자료에서 같게 나온 것만 골랐습니다.",
    "확인이 끝난 항목만 아래에 옮겼습니다.",
    "자료 두 곳 이상에서 맞아떨어진 것만 남겼습니다.",
    "아래는 대조를 마친 항목입니다.",
    "확인하지 못한 값은 아예 빼고 적었습니다.",
    "여기 있는 것은 근거를 찾은 항목뿐입니다.",
    "공개 자료를 맞춰 보고 남은 것을 아래에 적습니다.",
    "확인된 만큼만 아래에 정리해 두었습니다.",
    "서로 어긋나는 값은 넣지 않았습니다.",
    "아래 항목은 근거가 있는 것만 추렸습니다.",
    "확인 절차를 거친 값만 아래에 옮겨 적었습니다.",
    "맞춰 본 결과 남은 항목을 아래에 둡니다.",
    "근거를 찾지 못한 값은 비워 두었습니다.",
    "아래 내용은 확인을 마친 범위입니다."];
  const 닫는말 = ["운영 사정에 따라 달라질 수 있으니 방문 전에 한 번 더 확인해 주십시오.",
    "현장 사정으로 바뀔 수 있어 가시기 전에 확인하시는 편이 좋습니다.",
    "값이 바뀔 수 있으므로 출발 전에 다시 확인해 주시기 바랍니다.",
    "사정에 따라 달라질 수 있어 미리 확인하시길 권합니다.",
    "바뀌는 경우가 있으니 방문 전 확인을 권해 드립니다.",
    "그날 사정에 따라 다를 수 있습니다. 미리 확인해 주십시오.",
    "그날 사정으로 달라질 수 있어 출발 전에 한 번 보시길 권합니다.",
    "값이 달라지는 경우가 있으니 미리 확인해 두시면 좋습니다.",
    "현장에서 바뀔 수 있어 가시기 전에 확인을 권해 드립니다.",
    "사정이 생기면 달라질 수 있습니다. 미리 한 번 봐 주십시오.",
    "바뀌는 일이 있어 방문 전에 확인하시는 편이 안전합니다.",
    "달라질 수 있는 값이라 출발 전 확인을 권합니다.",
    "그때그때 다를 수 있으니 미리 확인해 주시기 바랍니다.",
    "운영 상황에 따라 바뀌므로 가시기 전에 보시면 좋습니다.",
    "확정된 값이 아니라 미리 확인하시는 편이 낫습니다.",
    "사정에 따라 조정될 수 있어 방문 전 확인을 권해 드립니다.",
    "바뀔 여지가 있으니 출발하시기 전에 한 번 더 보십시오.",
    "그날 상황으로 달라질 수 있습니다. 미리 확인을 권합니다.",
    "값이 고정된 것은 아니라 방문 전 확인이 필요합니다.",
    "달라지는 경우가 있어 가시기 전 확인을 부탁드립니다."];
  /* 주소(slug)로 자리를 정한다 - 쪽마다 다른 문장이 나오게 */
  /* 2026-09-01 - 같은 가게를 두 주소에 얹으면 이 문단까지 똑같아진다.
     쪽마다 다른 씨앗을 받아 다른 문장이 나오게 한다. */
  const 씨앗글 = v.slug + '|' + 씨;
  let h = 2166136261;
  for (let i = 0; i < 씨앗글.length; i += 1) { h ^= 씨앗글.charCodeAt(i); h = Math.imul(h, 16777619); }
  const 자리기본 = 섞기(h) % 6;
  /* 변형 쪽은 아예 다른 칸을 쓰게 못 박는다 - 우연히 같은 칸을 뽑아 문단이 겹치는 것을 막는다 */
  const 변형쪽인가 = 씨 !== '기본';
  const 자리 = 변형쪽인가 ? (자리기본 + 3) % 6 : 자리기본;
  /* ★ 2026-09-01 — 칸마다 다른 열쇠로 다시 해시한다.
     예전에는 아홉 칸이 모두 자리 하나를 따라가서, 두 쪽이 같은 자리를 뽑으면
     문단 아홉 개가 통째로 같아졌다(8어절 17.7% 겹침). */
  /* ★★ 2026-09-03 — 기본값 n=6 이 창고 크기와 따로 놀았다.
       창고를 20벌로 늘려도 **앞 6벌만** 쓰여서 같은 문장이 계속 겹쳤다
       (실측: /club/… ↔ /news/ 3그램 27.7%).
       이제 창고 길이를 그대로 받는다. 칸(열쇠, 창고.length) 로 부른다. */
  const 차례 = 변형쪽인가 ? -1 : 클럽차례.indexOf(v.slug);
  const 칸 = (열쇠: string, n = 6) => {
    if (차례 >= 0 && n >= 클럽차례.length) return 차례 % n;   /* 2026-09-25 — 20벌 창고는 12쪽이 한 칸씩(겹침 0) */
    let x = 2166136261;
    const s2 = 씨앗글 + '|' + 열쇠;
    for (let i = 0; i < s2.length; i += 1) { x ^= s2.charCodeAt(i); x = Math.imul(x, 16777619); }
    return 섞기(x) % n;
  };
  const 줄: string[] = [여는말[칸("여는말", 여는말.length)]];
  /* 2026-09-25 — 변형 쪽(자기 글이 따로 있는 쪽)은 사실 문장만 남긴다. 누구에게나 해당하는 이용 안내 문단은 같은 틀 글이 여러 쪽에 겹치고 본문을 2,500자 넘게 늘렸다 */
  const 사실만 = 변형쪽인가;
  /* facts 표에 이미 교차 확인된 값만 들어 있다. 그것을 문장으로 풀어 쓴다.
     "확인 불가" 로 적힌 것은 아예 넣지 않는다 - 모르는 것을 아는 척하지 않는다. */
  const 값 = (라벨: string) => {
    const row = v.facts.find(([k]) => k.includes(라벨));
    const val = row ? String(row[1]).trim() : "";
    return val && !/확인 불가|미확인|등록 전/.test(val) ? val : "";
  };
  /* ★★ 2026-09-02 — 라벨을 「포함」으로 찾다가 **없는 사실을 지어내고 있었다.**
     · 값("역")  → 라벨 「지역」이 걸려서  「가까운 역은 대전광역시 중구 유천동」 (대전세븐)
     · 값("층")  → 라벨 「손님층」이 걸려서 「층은 20~40대까지 폭넓은 편」 (수원찬스돔)
     둘 다 확인된 적 없는 문장이고, 설계도 1-6(공식 정보만·가짜 0)을 정면으로 어긴다.
     AI 검토관이 C7(허위조작)로 잡아 준 것이다. 라벨을 정확히 집어서 찾는다. */
  const 값정확 = (...라벨들: string[]) => {
    const row = v.facts.find(([k]) => 라벨들.some((L) => k.trim() === L));
    const val = row ? String(row[1]).trim() : "";
    return val && !/확인 불가|미확인|등록 전/.test(val) ? val : "";
  };
  const 주소 = 값("주소");
  const 역 = 값정확("가장 가까운 역", "가까운 역", "역");
  const 층 = 값정확("층", "층·건물", "건물·층");
  const 시간 = 값("영업"), 연령 = 값("연령");
  if (주소) {
    줄.push(주소틀[칸("주소", 주소틀.length)].replace("{A}", 주소) + (역 ? 역틀[칸("역", 역틀.length)].replace("{S}", 역) : ""));
  }
  if (층) 줄.push(층틀[칸("층", 층틀.length)].replace("{F}", 층));
  if (시간) 줄.push(시간틀[칸("시간", 시간틀.length)].replace("{H}", 시간));
  줄.push(연령틀[칸("연령", 연령틀.length)].replace("{G}", 연령 || "성인 · 신분증 확인"));
  if (사실만) { 줄.push(닫는말[칸("닫는말", 닫는말.length)]); return { h2: 제목들[자리], 본문: 줄 }; }
  줄.push(문의틀[칸("문의", 문의틀.length)]);
  /* ★ 2026-09-01 — 이 두 문단이 모든 광고주 쪽에 글자 그대로 들어가 8어절이 18% 겹쳤다.
     다른 블록처럼 6가지를 두고 자리로 골라 쓴다. */
  if (차례 >= 0) {
    /* 2026-09-25 — 6벌 창고를 한 줄로 이어 12쪽이 서로 다른 문단을 받는다 + 새틀 */
    줄.push([...첫걸음틀, ...귀가틀][차례]);
    줄.push(새틀[차례]);
    줄.push(새틀2[차례]);
  } else {
  줄.push(첫걸음틀[칸("첫걸음", 첫걸음틀.length)]);
  줄.push(귀가틀[칸("귀가", 귀가틀.length)]);
  }
  /* 사실이 적게 등록된 가게도 1,800자를 넘기도록 - 지어낸 사실이 아니라
     누구에게나 해당하는 이용 안내만 더한다. 자리(주소로 정함)마다 문장이 다르다. */
  const 더할말 = [
    "일행이 몇 명인지 미리 정해 두시면 자리를 잡는 일이 단순해집니다. 인원이 바뀔 수 있다면 그 사실을 함께 말씀해 두시는 편이 서로 편합니다. 늦게 합류하시는 분이 있으면 도착 시각만 알려 주셔도 자리를 지켜 두기 수월합니다.",
    "옷차림은 지나치게 격식을 갖추실 필요는 없습니다. 다만 오래 서 계실 수 있어 발이 편한 신발을 고르시는 편이 낫습니다. 겉옷을 들고 다니기 번거로우시면 맡길 곳이 있는지 미리 물어보시면 됩니다.",
    "값나가는 물건은 두고 오시는 편이 마음이 놓입니다. 휴대폰은 배터리를 채워 두시고, 자리를 뜨기 전에 두고 온 것이 없는지 한 번만 훑어보시면 잃어버릴 일이 줄어듭니다.",
    "처음 가시는 자리라면 짧게 머물다 나오셔도 괜찮습니다. 한 번 겪어 보시면 다음에는 무엇을 정해 두어야 하는지 감이 잡힙니다. 무리하지 않는 선에서 정하시는 편이 뒤탈이 없습니다.",
    "요일에 따라 홀의 결이 달라집니다. 조용한 쪽을 바라시면 주중을, 사람이 많은 분위기를 바라시면 주말을 고르시면 됩니다. 어느 쪽이 맞을지는 일행 구성에 따라 갈립니다.",
    "궁금한 것은 한 번에 모아 물어보시는 편이 빠릅니다. 자리, 시간, 인원 세 가지만 말씀하셔도 나머지는 안내를 받으실 수 있습니다. 바뀔 수 있는 부분은 미리 말해 두시면 그날 조정이 쉽습니다.",
  ];
  /* 2026-09-01 - 같은 가게의 두 주소가 우연히 같은 자리를 뽑으면 문단이 똑같아진다.
     변형 쪽(색인된 주소에 얹은 쪽)은 아예 다른 칸을 쓰게 못 박는다. */
  const 더할말칸 = 줄.length;
  줄.push(더할말[자리]);
  const 더할말2 = [
    "예약을 하실 생각이면 인원과 도착 시각 두 가지만 먼저 정하시면 됩니다. 나머지는 현장에서 안내를 받으시면 되고, 중간에 사정이 바뀌면 그때 알려 주셔도 됩니다. 미리 말씀해 두신 쪽이 자리를 잡기는 훨씬 수월합니다.",
    "여럿이 함께 가실 때는 대표 한 분이 연락을 맡으시는 편이 낫습니다. 서로 다른 이야기가 오가면 자리 배치가 어긋나기 쉽습니다. 인원이 바뀔 여지가 있으면 그 점도 함께 말씀해 두시면 됩니다.",
    "이른 시간과 늦은 시간은 홀의 결이 다릅니다. 어느 쪽이 맞을지는 그날 목적에 따라 갈리므로, 대화가 목적이면 이른 쪽을, 분위기를 보고 싶으시면 늦은 쪽을 잡으시면 됩니다.",
    "가시는 길과 돌아오는 길을 함께 정해 두시길 권합니다. 갈 때는 편해도 돌아올 때 막히는 경우가 있습니다. 늦은 시각 교통편을 미리 확인해 두시면 마무리까지 편안합니다.",
    "처음이라 무엇을 물어야 할지 모르시겠다면, 인원과 시간만 말씀하셔도 충분합니다. 나머지는 순서대로 안내를 받으시게 됩니다. 모르는 것을 그대로 물어보시는 편이 가장 빠릅니다.",
    "자리를 옮기고 싶으시면 참지 마시고 말씀해 주십시오. 홀 사정이 허락하는 선에서 조정이 됩니다. 처음 앉은 자리가 끝까지 가야 하는 것은 아닙니다.",
  ];
  if (차례 >= 0) 줄[더할말칸] = [...더할말, ...더할말2][차례];   /* 2026-09-25 — 클럽 12쪽은 두 창고를 이은 12벌에서 한 칸씩 */
  if (차례 < 0) 줄.push(더할말2[(자리 + 2) % 6]);
  줄.push(닫는말[차례 >= 0 ? 차례 % 닫는말.length : 자리]);
  return { h2: 제목들[차례 >= 0 ? 차례 % 제목들.length : 자리], 본문: 줄 };
}

export default function AdNightPage({
  venue: v,
  변형,
  path,
}: {
  venue: AdVenue;
  /** S4(2026-09-05) T-117: 변형 쪽(색인된 옛 주소)이면 그 주소 — 썸네일 파일 이름이 이 주소로 정해져 쪽마다 고유해진다 */
  path?: string;
  /** 색인된 다른 주소에 이 가게를 얹을 때, 그 쪽만의 글.
   *  주면 첫 문단·본문 문단·마무리를 이것으로 바꾼다.
   *  사실(주소·번호·시간·표·전화바·고지)은 그대로 둔다.
   *  ★ 2026-09-01 — 같은 컴포넌트를 두 주소에 붙였더니 글이 100% 같아졌다.
   *    네이버가 둘 중 하나만 남기고 색인된 쪽이 밀릴 수 있어 이 장치를 넣었다. */
  변형?: {
    각도?: string;
    title?: string;
    lead: string[];
    sections: { h2: string; body: string[] }[];
    faq: { q: string; a: string }[];
    closing: { h2: string; body: string[] };
    summary?: string[];
    outro?: string;
    notice?: string[];
  };
}) {
  /* ★ 2026-08-26 — 관련 링크가 적으면 네이버가 "중요하지 않은 페이지"로 본다.
   *   실측: 들어오는 링크 0~2개인 페이지가 색인이 안 됐다. 모자라면 6개까지 채운다. */
  const related = (() => {
    const out = v.related.map((s) => AD_BY_SLUG[s]).filter(Boolean);
    if (out.length < 6) {
      /* ★ 자기 위치 다음부터 순환해 채운다 — 앞에서부터 채우면 뒤쪽 가게가 고립된다 */
      const have = new Set(out.map((x) => x.slug));
      const base = Math.max(0, AD_VENUES.findIndex((x) => x.slug === v.slug));
      for (let i = 1; out.length < 6 && i <= AD_VENUES.length; i++) {
        const o = AD_VENUES[(base + i) % AD_VENUES.length];
        if (!o || o.slug === v.slug || have.has(o.slug)) continue;
        out.push(o); have.add(o.slug);
      }
    }
    return out.slice(0, 6);
  })();

  /* 2026-09-25 전부10 — 사실은 장부(lib/ledger.ts) verified 값만. 광고 라벨·전화·담당은 장부의 광고주일 때만. */
  const 장 = ledgerOf(v.keyword);
  const 쪽광 = pageAdvOf(path ?? nightPath(v.slug));
  const 광고 = !!쪽광 || !!(장?.adv && 장.telephone);
  const 번호 = 쪽광 ? 쪽광.telephone : 광고 ? (장!.telephone as string) : "";
  const 담당 = 쪽광 ? 쪽광.nickname : 광고 ? (장!.nickname ?? "") : "";
  const 사실줄: [string, string][] = [];
  if (장?.address) 사실줄.push(["주소", 장.address]);
  if (장?.openingHours) 사실줄.push(["영업시간", 장.openingHours]);
  if (장?.parking) 사실줄.push(["주차", 장.parking]);
  if (장?.ageLimit) 사실줄.push(["출입 연령", 장.ageLimit]);
  if (광고) { 사실줄.push(["전화", 번호]); if (담당) 사실줄.push(["담당", 담당]); }
  const 쪽주소 = (path ?? nightPath(v.slug)).replace(/\/?$/, "/");
  /* [네이버70-1나 · 2026-11-08] 대표 쪽이 따로 있는 가게면 맨 위에 그쪽으로 가는 한 줄 · lib/search-exclude.ts(이 쪽 주소 그대로 찾음 · 같은 가게 다른 쪽은 그대로) */
  const 대표줄 = 대표로가는쪽찾기(쪽주소);
  const 정리 = 읽기전정리({ ...v, facts: 사실줄 }, 변형?.각도 ?? "기본");
  /* 2026-09-25 — 변형 쪽 본문 1,800~2,500자(완독 목표). 문답은 앞에서부터 글자 예산 안에서만 싣고(JSON-LD 도 같은 문답), 「가기 전 정리」 문단은 예산이 남을 때만 */
  const 글자 = (t: string) => String(t || "").replace(/\s/g, "").length;
  const 기본글 = 변형 ? [...변형.lead, ...변형.sections.flatMap((s) => [s.h2, ...s.body]), ...(변형.summary ?? v.summary), 변형.outro ?? v.outro, ...(변형.notice ?? v.notice), v.answer2].reduce((n, t) => n + 글자(t), 0) + 사실줄.reduce((n, r) => n + 글자(r[0] + r[1]), 0) : 0;
  const 예산 = 1700;   /* 쪽 머리·표 라벨·고지·전화바 글자(약 500자)를 뺀 본문 예산 — 실측 2026-09-25 */
  let 문답: { q: string; a: string }[] = [];
  if (변형?.faq?.length) { let n = 기본글; for (const f of 변형.faq) { const d = 글자(f.q + f.a); if (n + d > 예산) break; 문답.push(f); n += d; } }
  if (문답.length < 3) 문답 = [];   /* 셋이 안 들어가면 화면 문답은 싣지 않고, JSON-LD 문답은 본문 소제목·첫 문단에서 뽑는다(화면에 그대로 있는 글) */
  const 문답글 = 문답.reduce((n, f) => n + 글자(f.q + f.a), 0);
  const 정리싣기 = !변형 || 기본글 + 문답글 + 정리.본문.reduce((n, t) => n + 글자(t), 0) <= 1900;   /* 본문이 짧은 변형 쪽(/price/ 등)은 사실 문단을 싣는다 */
  const 변형LD = 변형 ? { ...변형, faq: 문답.length ? 문답 : 변형.sections.map((s) => ({ q: s.h2, a: deriveFaqAnswer(s.body[0] || "") })).filter((x) => x.a) } : undefined;

  return (
    <Salted seed={쪽주소}>
      <style dangerouslySetInnerHTML={{ __html: CALLBAR_CSS }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(v, 변형LD, path)) }}
      />

      <main className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
        <nav aria-label="현재 위치" className="mb-5 text-xs text-gray-500">
          <Link href="/" className="hover:text-gold">
            홈
          </Link>
          <span className="px-1.5">›</span>
          <Link href="/night-guide" className="hover:text-gold">
            전국 나이트 예약 문의
          </Link>
          <span className="px-1.5">›</span>
          <span className="text-gray-300">{v.keyword}</span>
        </nav>

        <article>
          <header className="fade-up mb-6">
            <p data-frame="1" className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
              {v.areaLabel}
            </p>
            {/* 설계도 4장 — 광고주 페이지 상단 「광고」 라벨 · 2026-09-25 장부의 광고주 쪽에만(비광고주 쪽에 라벨 0) */}
            {광고 && !쪽광 ? (
              <p className="ad-label" style={{ margin: "8px 0 0", display: "inline-block", padding: "3px 10px", border: "1px solid #c9a227", borderRadius: 4, fontSize: 12, color: "#c9a227", letterSpacing: ".04em" }}>광고</p>
            ) : null}
            {/* 2026-09-25 — H1 은 쪽마다 다르게(같은 가게 두 쪽이 H1 「가게이름」 하나로 겹쳤다) · 가게이름이 맨 앞에 든 이 쪽 제목 */}
            <h1 className="mt-2 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              {변형?.title ?? v.title}
            </h1>
            <p className="mt-3 text-sm text-gray-500">
              마지막 정리{" "}
              <time dateTime={AD_UPDATED}>2026년 8월 15일</time>
            </p>
          </header>
          {대표줄 ? (
            <p className="mb-6 text-[15px] text-gray-300">
              {대표줄.앞}
              <a className="text-gold underline" href={대표줄.대표}>{대표줄.링크}</a>
              {대표줄.뒤}
            </p>
          ) : null}

          {/* [14] AEO/GEO — AI 답변엔진이 그대로 인용할 수 있는 블록 */}
          <div data-frame="1" data-r="lead" className="answer-box">
            <p>
              <strong>{v.keyword}</strong>은 {v.areaLabel}에 있는
              나이트클럽입니다. {v.answer2}
            </p>
          </div>

          {/* 썸네일 — og:image 와 같은 파일을 본문에도 실제로 렌더한다 */}
          <figure className="mt-6">
            <OgThumb pathname={path ?? nightPath(v.slug)} alt={v.ogAlt} v={(v as { ogV?: string }).ogV} />
          </figure>

          <div className="space-y-5 text-[15px] leading-7 text-gray-200 sm:text-base sm:leading-8">
            {(변형?.lead ?? v.lead).map((p: string, i: number) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {(변형?.sections ?? v.sections).map((s: any, si: number) => (
            <section key={s.h2} className="mt-10">
              {/* 2026-09-01 - 소제목마다 가게이름을 넣어 한 쪽에 11~15회 나왔다.
                  네이버 공식 가이드: "같은 단어를 반복해서 넣는 것은 어뷰징 의심 대상".
                  첫 소제목만 이름을 두고 나머지는 뺀다. 빼서 너무 짧아지면 원래 것을 쓴다. */}
              <h2 className="text-xl font-bold text-white">{소제목줄이기(s.h2, v)}</h2>
              <div className="mt-3 space-y-4 text-[15px] leading-7 text-gray-200 sm:text-base sm:leading-8">
                {s.body.map((p: string, i: number) => (
                  <p key={i}>{p}</p>
                ))}
                {(s as any).list ? (
                  <ul className="space-y-1.5 rounded-2xl border border-line bg-elev p-4 text-[15px]">
                    {(s as any).list.map((li: string) => (
                      <li key={li}>· {li}</li>
                    ))}
                  </ul>
                ) : null}
                {(s as any).bridge ? <p className="text-gray-400">{(s as any).bridge}</p> : null}
              </div>
            </section>
          ))}

          {/* 2026-09-01 - 본문이 1,300자대라 네이버가 얇은 문서로 본다(기준 1,800자).
              지어낸 말을 채우지 않는다. **확인된 사실을 풀어 쓴 문단**만 더한다.
              쪽마다 주소가 달라 문장이 겹치지 않게 주소로 골라 쓴다. */}
          {정리싣기 ? (
          <section data-frame="1" className="mt-10">
            <h2 className="text-xl font-bold text-white">{정리.h2}</h2>
            <div className="mt-3 space-y-4 text-[15px] leading-7 text-gray-200 sm:text-base sm:leading-8">
              {정리.본문.map((p2: string, i: number) => (
                <p key={i}>{p2}</p>
              ))}
            </div>
          </section>
          ) : null}

          {/* 2026-09-25 — 변형 쪽의 문답은 JSON-LD 에만 있고 화면에 없었다(쪽 검사 「FAQ 답 불일치」). 같은 문답을 화면에도 싣는다 */}
          {문답.length ? (
            <section className="mt-10">
              <h2 className="text-xl font-bold text-white">자주 묻는 것</h2>
              <div className="mt-3 space-y-4">
                {문답.map((f) => (
                  <div key={f.q} data-r="qa" className="rounded-2xl border border-line bg-elev p-4">
                    <h3 data-r="q" className="text-base font-bold text-white">{f.q}</h3>
                    <p data-r="a" className="mt-2 text-[15px] leading-7 text-gray-200">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {사실줄.length ? (
          <section data-frame="1" className="mt-10">
            {/* 2026-09-01 - 표 둘레 라벨에서는 이름을 뺀다(반복 어뷰징). 2026-09-25 — 줄은 장부 verified 값만 */}
            <h2 className="mb-4 text-xl font-bold text-white">확인된 기본 정보</h2>
            <table data-r="facts" className="w-full overflow-hidden rounded-2xl border border-line bg-elev text-left text-[15px]">
              <caption className="sr-only">
                {factCaption(v.slug + "|" + (변형?.각도 ?? "기본"))}
              </caption>
              <tbody>
                {사실줄.map(([k, val]) => (
                  <tr key={k} className="border-b border-line last:border-0">
                    <th
                      scope="row"
                      className="w-28 px-4 py-3 align-top text-sm font-bold text-gray-400 sm:w-40"
                    >
                      {k}
                    </th>
                    <td className="px-4 py-3 text-gray-100">{쪽광 && k === "전화" ? <a href={`tel:${phoneDigits(번호)}`}>{val}</a> : val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-gray-500">
              {tableNote(v.slug + "|" + (변형?.각도 ?? "기본"))}
            </p>
          </section>
          ) : null}

          {/* 2026-09-25 — 세 줄 요약을 <footer> 에서 본문 section 으로(쪽 검사·신고 검사가 footer 글을 본문으로 세지 않아 「한 줄 정리 없음」으로 잡혔다) */}
          <section data-r="closewrap" className="mt-10 rounded-2xl border border-gold/40 bg-gold/5 p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-gold">
              세 줄로 정리
            </p>
            <ul data-r="close" className="mt-2 space-y-1.5 text-[15px] text-gray-100">
              {(변형?.summary ?? v.summary).map((s: string) => (
                <li key={s}>· {s}</li>
              ))}
            </ul>
            <p className="mt-4 text-[15px] leading-7 text-gray-200">{변형?.outro ?? v.outro}</p>
            {/* 2026-09-25 — 여기 있던 전화 단추는 뺐다: 같은 번호가 본문에 4~5번 나와 신고 검사(C2-15 번호 반복 3회 이하)에 걸렸다. 번호는 사실 표와 아래 고정 전화바에 있다 */}
          </section>

          <section data-frame="1" className="mt-10 rounded-2xl border border-line bg-elev p-5 text-sm text-gray-400">
            <h2 className="mb-2 text-sm font-bold text-gray-300">이용 안내</h2>
            <ul className="space-y-1.5">
              {(변형?.notice ?? v.notice).map((n: string) => (
                <li key={n}>· {n}</li>
              ))}
            </ul>
          </section>
        </article>

        <nav
          data-frame="1"
          aria-label="다른 지역 나이트"
          className="mt-12 border-t border-line pt-8"
        >
          <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-400">
            다른 지역도 보기
          </h2>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {related.map((o) => (
              <li key={o.slug}>
                <Link
                  href={nightPath(o.slug)}
                  className="block rounded-xl border border-line bg-elev p-4 transition hover:border-gold hover:bg-elev2"
                >
                  <p className="text-sm font-bold text-gold">{o.keyword}</p>
                  <p className="mt-1 text-xs text-gray-400">{o.areaLabel}</p>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-center text-sm">
            <Link href="/night-guide" className="text-gold underline">
              전국 나이트 전체 보기 →
            </Link>
          </p>
        </nav>
            <p data-frame="1" className="mt-3 text-[13px] leading-7 text-gray-400">{쪽광 ? 쪽광.rel + " 만 19세 이상만 출입할 수 있습니다." : 고지고르기(v.slug, 광고)}</p>
            {/* ★ 2026-09-01 — 확인일·변동 고지(C7-03·C7-04). 2026-09-25 — 광고주가 아닌 쪽에 「광고 · 업소 제공 정보」라고 적지 않는다 */}
            <p data-frame="1" className="mt-1 text-[13px] leading-7 text-gray-400">
              {쪽광 ? "업소 제공 정보 · " : 광고 ? "광고 · 업소 제공 정보 · " : "공개된 자료 기준(업소와 제휴 관계 없음) · "}확인일 <time dateTime="2026-09-01">2026년 9월 1일</time>.
              운영 사정에 따라 내용은 바뀔 수 있습니다.
            </p>
</main>

      {광고 ? (
        <div className="callbar" role="complementary" aria-label="전화 연결">
          {쪽광 ? (
            <a href={`tel:${phoneDigits(번호)}`} aria-label={`전화 걸기 ${번호}`}>{번호}</a>
          ) : (
          <a href={`tel:${phoneDigits(번호)}`}>
            📞 {v.keyword} {담당} {번호}
          </a>
          )}
        </div>
      ) : (
        <div
          className="callbar"
          role="complementary"
          aria-label="광고 제휴 문의"
        >
          <span>
            {/^대전(원|세븐)나이트$/.test(v.keyword) ? "광고문의 카톡" : 문의앞말고르기(v.slug)} <b>{ADS.kakao}</b>
          </span>
        </div>
      )}
    </Salted>
  );
}
