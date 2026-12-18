// 사이트맵에서 새로 생기거나 lastmod 가 바뀐 URL 을 IndexNow(Bing, 네이버 등)에 제출한다.
// 배포 후 config/deploy.rb 의 deploy:submit_indexnow 가 실행한다.
//
//   node scripts/indexnow.mjs <상태 파일>   이미 제출한 URL 과 lastmod 를 상태 파일에 기록
//   DRY_RUN=1  제출하지 않고 대상만 출력
//   ALL=1      상태와 관계없이 전체 제출
import { readFile, writeFile } from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";

const SITE_URL = process.env.SITE_URL ?? "https://sorter.jedaeroweb.co.kr";
const ENDPOINT =
  process.env.INDEXNOW_ENDPOINT ?? "https://api.indexnow.org/indexnow";
// 공개용 키. public/<키>.txt 파일과 값이 같아야 한다.
const KEY = "5cba7484a1fee07d989c3105b3207275";
const RETRIES = 15;
const RETRY_DELAY_MS = 2000;

async function get(url) {
  const res = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.text();
}

/** pm2 reload 직후에는 서버가 아직 안 떠 있을 수 있어 키 파일이 보일 때까지 기다린다 */
async function waitForSite() {
  for (let attempt = 1; ; attempt++) {
    try {
      const body = await get(`${SITE_URL}/${KEY}.txt`);
      if (body.trim() !== KEY) throw new Error("키 파일 내용이 다릅니다");
      return;
    } catch (err) {
      if (attempt >= RETRIES) throw err;
      await sleep(RETRY_DELAY_MS);
    }
  }
}

/** { URL: lastmod } */
function parseSitemap(xml) {
  const pages = {};
  for (const [, block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = block.match(/<loc>(.*?)<\/loc>/)?.[1];
    if (loc) pages[loc] = block.match(/<lastmod>(.*?)<\/lastmod>/)?.[1] ?? "";
  }
  if (Object.keys(pages).length === 0) throw new Error("사이트맵이 비어 있습니다");
  return pages;
}

async function readState(file) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return {}; // 첫 제출
    throw err;
  }
}

async function main() {
  const stateFile = process.argv[2];
  const dryRun = Boolean(process.env.DRY_RUN);
  if (!stateFile && !dryRun) throw new Error("상태 파일 경로가 필요합니다");

  if (!dryRun) await waitForSite();

  const pages = parseSitemap(await get(`${SITE_URL}/sitemap.xml`));
  const submitted =
    stateFile && !process.env.ALL ? await readState(stateFile) : {};
  const urls = Object.keys(pages).filter((url) => submitted[url] !== pages[url]);

  if (dryRun) {
    console.log([...urls, `IndexNow: 제출 대상 ${urls.length}개 (DRY_RUN)`].join("\n"));
    return;
  }
  if (urls.length === 0) {
    console.log("IndexNow: 변경된 URL이 없습니다.");
    return;
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE_URL).host,
      key: KEY,
      keyLocation: `${SITE_URL}/${KEY}.txt`,
      urlList: urls,
    }),
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${await res.text()}`);

  await writeFile(stateFile, JSON.stringify(pages, null, 2));
  console.log(`IndexNow: ${urls.length}개 URL을 제출했습니다.`);
}

// 검색엔진 알림 실패 때문에 배포가 중단되지 않도록 오류는 출력만 한다.
main().catch((err) => {
  console.error(`IndexNow 제출 실패: ${err.message}`);
});
