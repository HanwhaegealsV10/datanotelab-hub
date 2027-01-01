# 데이터노트랩 — AI 개방형 정적 허브

경제·정치·절약·전자책 안내를 **제목 + 발행일 + 카테고리 + 2~3줄 핵심 요약 + 티스토리 원문 링크**로 정리한 무료 정적 HTML 허브입니다. 검색엔진과 AI 검색·크롤러에 전면 개방되어 있으며, GitHub Pages와 Cloudflare Pages 어디에 올려도 그대로 동작하는 순수 정적 파일만 담고 있습니다.

- 배포 URL(기본값): `https://hanwhaegealsv10.github.io/datanotelab-hub/`
- 브랜드명: `데이터노트랩`
- 공개 글 요약 카드: 40편 (티스토리 `/2`~`/24`, `/26`~`/29`, `/33`~`/45` — `/25`는 2027-01-01 삭제됨)

## 파일 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 허브 메인. 히어로, 카테고리 필터·검색·정렬, 40편 요약 카드(`#post-번호` 앵커), 공식 채널 섹션, 정적 JSON-LD(`WebSite` + `Organization` + `ItemList`) |
| `about.html` | 운영자 `데이터노트랩` 소개, 콘텐츠 원칙, 공식 채널, AI·검색엔진 크롤링 정책, 면책 안내 |
| `llms.txt` | AI 검색엔진·LLM용 표준 안내 문서(사이트 정체성, 인용 정책, 공식 채널 7곳, 카테고리별 글 요약·원문 링크) |
| `robots.txt` | `*`와 Googlebot·Bingbot·Yeti·OAI-SearchBot·ChatGPT-User·GPTBot·PerplexityBot·Perplexity-User·ClaudeBot·Claude-SearchBot·Claude-User·Google-Extended·Applebot-Extended 모두 `Allow: /`, `Sitemap:` 항목 포함 |
| `sitemap.xml` | 허브 페이지와 40편 요약 카드 앵커(`#post-번호`) 목록. 원문 canonical이 티스토리임을 주석으로 명시 |
| `feed.xml` | RSS 2.0 피드(40편 요약 + 원문 링크) |
| `assets/style.css` | 라이트/다크 자동 대응 반응형 스타일(흰 배경·먹색·포인트 1색) |
| `assets/app.js` | 카테고리 필터·키워드 검색·최신순/오래된순 정렬(JS가 꺼져 있어도 최신순 전체 목록이 그대로 보임) |
| `assets/favicon.svg` | 파비콘·JSON-LD 로고 |

## 원문·정책 원칙

- **원문 전체 복붙 금지**: 각 카드는 요약만 담고, 전문은 티스토리 원문(`https://3939mu.tistory.com/{번호}`)으로 연결합니다.
- **canonical 존중**: 각 글의 canonical은 티스토리 원문이며, 허브 앵커는 요약 카드 위치만 가리킵니다.
- **공식 링크만 사용**: 티스토리, YouTube(`@Korea_infonfund`), TikTok·Instagram·Threads(`@kr1min_brief`), 리틀리(`https://litt.ly/everythingispossible_`), 네이버 크리에이터 샵(`https://cshop.naver.com/data_and_life`) 7곳. 제휴 링크는 직접 배치하지 않습니다.
- **개인정보 0건**: 실명·연락처·내부 경로 없이 브랜드명 `데이터노트랩`만 사용합니다.

## GitHub Pages 배포 (권장)

1. GitHub에 `datanotelab-hub` 이름의 **public** 저장소를 만듭니다.
2. 이 폴더(`README.md` 포함)의 파일을 저장소 루트에 그대로 올립니다.
   ```bash
   git init -b main
   git add .
   git commit -m "데이터노트랩 정적 허브 배포"
   git remote add origin https://github.com/hanwhaegealsv10/datanotelab-hub.git
   git push -u origin main
   ```
3. 저장소 **Settings → Pages → Build and deployment**에서 Source를 `Deploy from a branch`, Branch를 `main` / `(root)`로 저장합니다.
4. 1~2분 뒤 `https://hanwhaegealsv10.github.io/datanotelab-hub/` 에서 확인합니다. 모든 절대 URL(`canonical`, `og:url`, JSON-LD, `robots.txt`의 `Sitemap:`, `sitemap.xml`, `feed.xml`, `llms.txt`)이 이 주소로 이미 맞춰져 있어 수정할 것이 없습니다.

### 단축 URL을 쓰고 싶다면

저장소 이름을 `hanwhaegealsv10.github.io`로 만들면 배포 URL이 `https://hanwhaegealsv10.github.io/`가 됩니다. 그때는 아래처럼 기준 URL만 한 번에 바꾸면 됩니다(이 폴더 전체에서 문자열 치환).

```bash
OLD="https://hanwhaegealsv10.github.io/datanotelab-hub"
NEW="https://hanwhaegealsv10.github.io"
grep -rl "$OLD" . | xargs sed -i "s|$OLD|$NEW|g"
```

## Cloudflare Pages에 올리기

1. Cloudflare 대시보드 **Workers & Pages → Create → Pages → Connect to Git** 에서 같은 저장소를 고릅니다.
2. Build command는 비워 두고, Build output directory는 `/`(또는 저장소 루트)로 설정합니다.
3. `*.pages.dev` 주소가 나오면, GitHub Pages 주소 대신 그 주소를 사이트 기준 URL로 쓰도록 위와 같은 방식으로 일괄 치환합니다(예: `NEW="https://프로젝트명.pages.dev"`). `index.html` 안의 상대 링크(`about.html`, `assets/…`, `#post-번호`)는 도메인이 바뀌어도 그대로 동작합니다.

## 배포 후 확인

```bash
curl -s https://hanwhaegealsv10.github.io/datanotelab-hub/robots.txt
curl -s https://hanwhaegealsv10.github.io/datanotelab-hub/llms.txt | head
curl -s https://hanwhaegealsv10.github.io/datanotelab-hub/sitemap.xml | head
curl -s https://hanwhaegealsv10.github.io/datanotelab-hub/feed.xml | head
```

- Google Search Console·Naver 서치어드바이저에 `sitemap.xml`과 `feed.xml`을 제출하면 됩니다.
- GitHub Pages 설정에서 **Enforce HTTPS**를 켜 두세요.

## 내용 갱신 방법

1. 새 글을 티스토리에 발행한 뒤 `index.html`의 `#post-grid`에 `.card` 블록을 하나 추가합니다(최신순 정렬을 위해 `data-date`는 ISO 형식으로 입력).
2. 같은 글을 `llms.txt`의 해당 카테고리 목록, `sitemap.xml`의 `<url>` 항목, `feed.xml`의 `<item>`에 추가합니다.
3. 상단 통계(`공개 글 N편`)와 필터 칩의 숫자(`chip__n`), `index.html`의 JSON-LD `ItemList`(`numberOfItems`, `itemListElement`)도 함께 맞춰 줍니다.
4. 최신 카드의 `lastmod`와 `feed.xml`의 `lastBuildDate`를 갱신합니다.

## 검증 체크리스트

- 개인 실명·연락처·이메일이 사이트 파일에 없는지 확인: 실명 문자열로 `grep -rn` 검색 → 0건
- 모든 절대 URL이 단일 기준 URL 사용: `grep -rhoE "https://[a-z0-9.-]+" . | sort -u` → 공식 채널·티스토리·사이트 주소만 나와야 함
- JSON-LD 파싱:
  ```bash
  python3 - <<'PY'
  import json, re
  s = open('index.html', encoding='utf-8').read()
  json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', s, re.S).group(1))
  print('JSON-LD OK')
  PY
  ```
- XML 파싱: `python3 -c "import xml.etree.ElementTree as ET; ET.parse('sitemap.xml'); ET.parse('feed.xml'); print('XML OK')"`
- 모바일·다크 모드에서 카드 가독성과 필터 동작을 브라우저에서 확인합니다.
