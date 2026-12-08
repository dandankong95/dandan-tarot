import asyncio, os, sys
from playwright.async_api import async_playwright

ROOT = "/workspace/work/dandan-tarot"
SHOTS = os.path.join(ROOT, "_shots")
DL = "/workspace/downloads"
URL = "https://dandankong95.github.io/dandan-tarot/"
os.makedirs(SHOTS, exist_ok=True)
os.makedirs(DL, exist_ok=True)


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2,
                                  is_mobile=True, has_touch=True, locale="ko-KR")
        page = await ctx.new_page()
        errors, failed = [], []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("requestfailed", lambda r: failed.append(r.url))

        resp = await page.goto(URL, wait_until="load")
        print("HTTP", resp.status)
        await page.wait_for_timeout(2200)
        await page.screenshot(path=os.path.join(SHOTS, "01_intro.png"))

        # 운세 선택 → 카드 고르기
        await page.click('.fcard[data-cat="total"]')
        await page.wait_for_timeout(700)
        slots = await page.query_selector_all("#deck .slot")
        print("cards:", len(slots))
        await page.screenshot(path=os.path.join(SHOTS, "02_pick.png"))

        # 3번째 카드 터치 → 3D 플립
        await slots[2].click()
        await page.wait_for_timeout(1300)
        await page.screenshot(path=os.path.join(SHOTS, "03_flip.png"))

        await page.click("#revealBtn")
        await page.wait_for_timeout(900)
        name = await page.evaluate("document.getElementById('resName').textContent")
        cat = await page.evaluate("document.getElementById('resCat').textContent")
        print("RESULT:", cat, name)
        await page.screenshot(path=os.path.join(DL, "달빛콩_타로_웹앱_미리보기_2026-12-08.png"))
        await page.screenshot(path=os.path.join(SHOTS, "04_result_full.png"), full_page=True)

        # 복사 버튼
        await page.click("#btnCopy")
        await page.wait_for_timeout(400)
        print("toast:", await page.evaluate("document.getElementById('toast').textContent"))

        # 다시 뽑기 → 재배열
        await page.click("#btnAgain")
        await page.wait_for_timeout(600)
        print("again:", await page.evaluate("document.querySelectorAll('#deck .slot').length"))

        print("pageerrors:", errors)
        print("requestfailed:", failed)
        await b.close()


asyncio.run(main())
