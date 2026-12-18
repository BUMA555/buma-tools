import os
from pathlib import Path
from xml.etree import ElementTree

from playwright.sync_api import sync_playwright


BASE_URL = os.environ.get("GAME_TEST_BASE", "http://127.0.0.1:4173/buma-tools").rstrip("/")


def open_page(page, route):
    page.goto(f"{BASE_URL}/{route}", wait_until="domcontentloaded")
    if "/games/" in route and not route.endswith("/games/"):
        page.locator("#game-board").wait_for(state="visible")


def main():
    browser_errors = []
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        desktop = browser.new_page(viewport={"width": 1440, "height": 1000})
        desktop.on("pageerror", lambda error: browser_errors.append(str(error)))
        desktop.on(
            "console",
            lambda message: browser_errors.append(message.text) if message.type == "error" else None,
        )

        open_page(desktop, "zh-CN/games/")
        assert desktop.locator("h1").is_visible()
        desktop.locator(".game-directory-card .tool-icon svg").first.wait_for(state="attached")
        assert desktop.locator(".game-directory-card").count() == 6
        assert "stacklock" in desktop.locator(".game-directory-card").first.get_attribute("href")
        assert desktop.locator(".game-featured").count() == 1
        assert "stacklock" in desktop.locator(".game-featured").get_attribute("href")
        desktop.screenshot(path="dist/qa-games-directory.png", full_page=True)
        desktop.locator("#tool-search").fill("2048")
        assert desktop.locator(".game-directory-card:visible").count() == 1
        assert "2048-number-merge" in desktop.locator(".game-directory-card:visible").get_attribute("href")
        desktop.locator("#tool-search").fill("no matching game")
        assert desktop.locator("#empty-state").is_visible()
        desktop.locator("#tool-search").fill("")

        desktop.add_init_script(
            """Object.defineProperty(navigator, "share", {
              configurable: true,
              value: async (payload) => { window.__lastShare = payload; }
            });"""
        )
        open_page(desktop, "zh-CN/games/crossfall/")
        assert desktop.locator('link[rel="canonical"]').get_attribute("href").endswith(
            "/zh-CN/games/crossfall/"
        )
        assert desktop.locator('script[type="application/ld+json"]').count() == 1
        crossfall_board = desktop.locator("#game-board")
        assert crossfall_board.locator(".collapse-cell").count() == 25
        assert desktop.locator("#collapse-stage").inner_text() == "1/3"
        assert desktop.locator("[data-mode='daily']").inner_text() == "今日同题"
        initial_crossfall = [
            (cell.get_attribute("class"), cell.inner_text())
            for cell in crossfall_board.locator(".collapse-cell").all()
        ]
        desktop.locator(".collapse-direction-right").click()
        assert int(desktop.locator("#collapse-collapsed").inner_text().split("/")[0]) >= 3
        assert int(desktop.locator("#collapse-chain").inner_text()) >= 1
        assert crossfall_board.locator(".collapse-cell.is-empty").count() > 0
        crossfall_board.focus()
        desktop.keyboard.press("ArrowLeft")
        assert desktop.locator("#collapse-target").inner_text().endswith("2/11")
        desktop.locator('[data-game-action="share"]').click()
        desktop.wait_for_function("window.__lastShare !== undefined")
        crossfall_share = desktop.evaluate("window.__lastShare")
        assert "challenge=" in crossfall_share["url"]
        assert desktop.evaluate(
            "(url) => parseInt(new URL(url).searchParams.get('challenge').split('.')[2], 36)",
            crossfall_share["url"],
        ) == 11
        with desktop.expect_download() as crossfall_card_download:
            desktop.locator('[data-game-action="save-card"]').click()
        crossfall_card = crossfall_card_download.value
        assert crossfall_card.suggested_filename.startswith("crossfall-")
        crossfall_card.save_as("dist/qa-crossfall-share.png")
        desktop.goto(crossfall_share["url"], wait_until="domcontentloaded")
        desktop.locator("#game-board").wait_for(state="visible")
        replayed_crossfall = [
            (cell.get_attribute("class"), cell.inner_text())
            for cell in desktop.locator("#game-board .collapse-cell").all()
        ]
        assert replayed_crossfall == initial_crossfall
        desktop.locator("#language-select").select_option("en")
        desktop.wait_for_url("**/en/games/crossfall/**")
        assert "challenge=" in desktop.url
        desktop.screenshot(path="dist/qa-crossfall-desktop.png", full_page=True)

        desktop.goto(f"{BASE_URL}/ar/games/crossfall/", wait_until="domcontentloaded")
        arabic_board = desktop.locator("#game-board")
        arabic_board.wait_for(state="visible")
        assert desktop.locator("html").get_attribute("dir") == "rtl"
        assert arabic_board.evaluate("(board) => getComputedStyle(board).direction") == "ltr"
        arabic_cells = arabic_board.locator(".collapse-cell")
        assert (
            arabic_cells.nth(0).bounding_box()["x"]
            < arabic_cells.nth(1).bounding_box()["x"]
        )
        desktop.evaluate(
            """() => {
              window.__crossfallCanvasCalls = [];
              const prototype = CanvasRenderingContext2D.prototype;
              const fillText = prototype.fillText;
              const fillRect = prototype.fillRect;
              prototype.fillText = function(text, x, y) {
                window.__crossfallCanvasCalls.push({
                  type: "text", text: String(text), x, y,
                  direction: this.direction, align: this.textAlign
                });
                return fillText.call(this, text, x, y);
              };
              prototype.fillRect = function(x, y, width, height) {
                window.__crossfallCanvasCalls.push({ type: "rect", x, y });
                return fillRect.call(this, x, y, width, height);
              };
            }"""
        )
        desktop.locator('[data-game-action="share"]').click()
        desktop.wait_for_function("window.__lastShare !== undefined")
        arabic_share = desktop.evaluate("window.__lastShare")
        assert desktop.evaluate(
            "(url) => parseInt(new URL(url).searchParams.get('challenge').split('.')[2], 36)",
            arabic_share["url"],
        ) == 11
        canvas_calls = desktop.evaluate("window.__crossfallCanvasCalls")
        assert any(
            call["type"] == "text"
            and call["text"] == "CROSSFALL"
            and call["x"] == 1112
            and call["direction"] == "rtl"
            and call["align"] == "right"
            for call in canvas_calls
        )
        assert any(
            call["type"] == "text"
            and call["y"] == 296
            and "/11" in call["text"]
            for call in canvas_calls
        )
        assert any(
            call["type"] == "rect" and call["x"] == 120 and call["y"] == 140
            for call in canvas_calls
        )

        open_page(desktop, "zh-CN/games/rotating-maze/")
        assert desktop.locator('link[rel="canonical"]').get_attribute("href").endswith(
            "/zh-CN/games/rotating-maze/"
        )
        assert desktop.locator('script[type="application/ld+json"]').count() == 1
        turngate_board = desktop.locator("#game-board")
        assert turngate_board.locator(".turngate-cell").count() == 9
        assert turngate_board.locator(".turngate-cell.is-reachable:not(:disabled)").count() == 1
        for cell_index in [3, 4, 1, 2]:
            turngate_board.locator(f'[data-cell-index="{cell_index}"]').click()
        assert desktop.locator("#game-status").get_attribute("data-state") == "success"
        desktop.locator('[data-game-action="next"]').click()
        assert desktop.locator(".turngate-cell").count() == 25
        assert desktop.locator("#turngate-stage").inner_text() == "2/3"
        initial_turngate_board = [
            (cell.get_attribute("data-cell-index"), cell.get_attribute("class"))
            for cell in turngate_board.locator(".turngate-cell").all()
        ]
        desktop.locator('[data-game-action="share"]').click()
        desktop.wait_for_function("window.__lastShare !== undefined")
        turngate_share = desktop.evaluate("window.__lastShare")
        assert "challenge=" in turngate_share["url"]
        with desktop.expect_download() as turngate_card_download:
            desktop.locator('[data-game-action="save-card"]').click()
        turngate_card = turngate_card_download.value
        assert turngate_card.suggested_filename.startswith("turngate-")
        turngate_card.save_as("dist/qa-turngate-share.png")
        desktop.goto(turngate_share["url"], wait_until="domcontentloaded")
        desktop.locator("#game-board").wait_for(state="visible")
        replayed_turngate_board = [
            (cell.get_attribute("data-cell-index"), cell.get_attribute("class"))
            for cell in desktop.locator("#game-board .turngate-cell").all()
        ]
        assert replayed_turngate_board == initial_turngate_board
        desktop.screenshot(path="dist/qa-turngate-desktop.png", full_page=True)
        desktop.goto(f"{BASE_URL}/zh-CN/games/rotating-maze/?challenge=1.0.1", wait_until="domcontentloaded")
        desktop.locator("#game-board").wait_for(state="visible")
        for cell_index in [3, 4, 1, 2]:
            desktop.locator(f'#game-board [data-cell-index="{cell_index}"]').click()
        assert "超过步数目标" in desktop.locator("#game-status").inner_text()

        desktop.evaluate("localStorage.removeItem('buma-play:reef-quest:progress')")
        open_page(desktop, "zh-CN/games/stacklock/")
        assert desktop.locator('link[rel="canonical"]').get_attribute("href").endswith(
            "/zh-CN/games/stacklock/"
        )
        assert desktop.locator('script[type="application/ld+json"]').count() == 1
        stack_board = desktop.locator("#game-board")
        assert stack_board.locator(".unlock-stack:not(:disabled)").count() == 3
        assert desktop.locator("#unlock-tray > span").count() == 7
        assert desktop.locator("[data-mode='campaign']").get_attribute("aria-pressed") == "true"
        assert desktop.locator(".reef-instruction-step").count() == 3
        assert "跟着发光牌" in desktop.locator(".reef-instruction-step").first.inner_text()
        assert "三枚相同" in desktop.locator(".reef-rule").inner_text()
        assert "三星" in desktop.locator(".reef-star-goal").inner_text()
        assert stack_board.locator(".reef-tile.is-guided").count() == 3
        assert stack_board.locator(".reef-treasure-icon").count() == 3
        assert stack_board.locator(".reef-layer").count() == 6
        assert "2048" not in desktop.locator("#game-status").inner_text()
        assert desktop.locator(".game-hint").inner_text().strip()

        for lane in range(3):
            stack_board.locator(f'[data-stack="{lane}"][data-kind="0"]').click()
        assert desktop.locator("#reef-match-pop .reef-match-icons .reef-treasure-icon").count() == 3
        for kind in ["1", "2"]:
            for lane in range(3):
                stack_board.locator(f'[data-stack="{lane}"][data-kind="{kind}"]').click()
        assert desktop.locator("#game-status").get_attribute("data-state") == "success"
        assert desktop.locator("#game-stars").inner_text() == "3"
        assert desktop.locator("#reef-clear-reward").is_visible()
        assert "★★★" in desktop.locator("#reef-clear-stars").inner_text()
        assert desktop.locator('[data-game-action="next"]').is_visible()
        saved_progress = desktop.evaluate(
            "JSON.parse(localStorage.getItem('buma-play:reef-quest:progress'))"
        )
        assert saved_progress["unlocked"] == 2
        assert saved_progress["stars"][0] == 3
        desktop.locator('[data-game-action="next"]').click()
        assert desktop.locator("#unlock-stage").inner_text().endswith("2/12")
        assert desktop.locator(".reef-map-stop").count() == 12
        assert desktop.locator(".reef-map-stop:disabled").count() == 10
        desktop.locator('[data-game-action="hint"]').click()
        assert stack_board.locator(".reef-tile.is-hinted").count() == 1
        stack_board.locator(".reef-tile:not(:disabled)").first.click()
        assert desktop.locator("#unlock-tray-count").inner_text() != "0/7"
        desktop.locator('[data-game-action="undo"]').click()
        assert desktop.locator("#unlock-tray-count").inner_text() == "0/7"
        assert stack_board.locator(".reef-tile.is-guided").count() > 0

        for _ in range(20):
            if desktop.locator("#game-status").get_attribute("data-state") == "success":
                break
            stack_board.locator(".reef-tile.is-guided:not(:disabled)").first.click()
        assert desktop.locator("#game-status").get_attribute("data-state") == "success"
        assert desktop.locator("#game-stars").inner_text() == "6"
        desktop.locator('[data-game-action="next"]').click()
        assert desktop.locator("#unlock-stage").inner_text().endswith("3/12")
        assert stack_board.locator(".reef-tile.is-guided").count() > 0
        for _ in range(20):
            if desktop.locator("#game-status").get_attribute("data-state") == "success":
                break
            stack_board.locator(".reef-tile.is-guided:not(:disabled)").first.click()
        assert desktop.locator("#game-status").get_attribute("data-state") == "success"
        assert desktop.locator("#game-stars").inner_text() == "9"

        desktop.evaluate(
            """() => localStorage.setItem(
              'buma-play:reef-quest:progress',
              JSON.stringify({ unlocked: 8, current: 7, stars: [1, 2, 3, 1, 2, 0, 0, 0, 0, 0, 0, 0] })
            )"""
        )
        desktop.locator('[data-level-index="0"]').click()
        for kind in ["0", "1", "2"]:
            for lane in range(3):
                stack_board.locator(f'[data-stack="{lane}"][data-kind="{kind}"]').click()
        merged_progress = desktop.evaluate(
            "JSON.parse(localStorage.getItem('buma-play:reef-quest:progress'))"
        )
        assert merged_progress["unlocked"] == 8
        assert merged_progress["current"] == 7
        assert merged_progress["stars"][:5] == [3, 3, 3, 1, 2]

        desktop.evaluate("localStorage.removeItem('buma-play:reef-quest:progress')")
        open_page(desktop, "zh-CN/games/stacklock/")
        desktop.evaluate(
            """() => {
              window.__stacklockCardText = [];
              const prototype = CanvasRenderingContext2D.prototype;
              const fillText = prototype.fillText;
              prototype.fillText = function(text, ...args) {
                window.__stacklockCardText.push(String(text));
                return fillText.call(this, text, ...args);
              };
            }"""
        )
        with desktop.expect_download() as card_download:
            desktop.locator('[data-game-action="save-card"]').click()
        card = card_download.value
        assert card.suggested_filename.startswith("tidebound-treasures-")
        assert "潮汐宝藏：三消闯关" in desktop.evaluate("window.__stacklockCardText")
        card.save_as("dist/qa-stacklock-share.png")
        desktop.locator('[data-mode="campaign"]').click()
        assert desktop.locator('[data-mode="campaign"]').get_attribute("aria-pressed") == "true"
        assert desktop.locator("#unlock-tray-count").inner_text() == "0/7"
        desktop.locator('[data-mode="daily"]').click()
        daily_initial_stack = [
            (tile.get_attribute("data-stack"), tile.get_attribute("data-kind"))
            for tile in stack_board.locator(".unlock-stack").all()
        ]
        stack_board.locator(".unlock-stack:not(:disabled)").first.click()
        assert desktop.locator("#unlock-tray-count").inner_text() == "1/7"
        desktop.locator('[data-game-action="undo"]').click()
        assert desktop.locator("#unlock-tray-count").inner_text() == "0/7"
        stack_board.locator(".unlock-stack:not(:disabled)").first.click()
        desktop.locator('[data-game-action="share"]').click()
        desktop.wait_for_function("window.__lastShare !== undefined")
        share_payload = desktop.evaluate("window.__lastShare")
        assert "challenge=" in share_payload["url"]
        desktop.goto(share_payload["url"], wait_until="domcontentloaded")
        desktop.locator("#game-board").wait_for(state="visible")
        replayed_stack = [
            (tile.get_attribute("data-stack"), tile.get_attribute("data-kind"))
            for tile in desktop.locator("#game-board .unlock-stack").all()
        ]
        assert replayed_stack == daily_initial_stack
        legacy_challenge_url = share_payload["url"].rsplit(".", 1)[0]
        desktop.goto(legacy_challenge_url, wait_until="domcontentloaded")
        desktop.locator("#game-board").wait_for(state="visible")
        legacy_stack = [
            (tile.get_attribute("data-stack"), tile.get_attribute("data-kind"))
            for tile in desktop.locator("#game-board .unlock-stack").all()
        ]
        assert legacy_stack == daily_initial_stack
        desktop.screenshot(path="dist/qa-stacklock-desktop.png", full_page=True)

        open_page(desktop, "zh-CN/games/2048-number-merge/")
        assert desktop.locator('link[rel="canonical"]').get_attribute("href").endswith(
            "/zh-CN/games/2048-number-merge/"
        )
        assert desktop.locator('script[type="application/ld+json"]').count() == 1
        board = desktop.locator("#game-board")
        assert board.locator(".merge-cell").count() == 16
        assert board.locator(".merge-cell:not(:empty)").count() == 2
        board.focus()
        for key in ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"]:
            desktop.keyboard.press(key)
        assert int(desktop.locator("#game-moves").inner_text()) > 0
        desktop.screenshot(path="dist/qa-games-desktop.png", full_page=True)

        desktop.add_init_script(
            "Math.random = () => 0; localStorage.setItem('buma-play:minesweeper:best-time', '999')"
        )
        open_page(desktop, "zh-CN/games/minesweeper/")
        mine_board = desktop.locator("#game-board")
        assert mine_board.locator("[data-cell]").count() == 100
        first_cell = mine_board.locator('[data-cell="55"]')
        first_cell.click()
        assert "is-open" in (first_cell.get_attribute("class") or "")

        safe_cells = {55, 44, 45, 46, 54, 56, 64, 65, 66}
        candidates = [index for index in range(100) if index not in safe_cells]
        for index in range(len(candidates) - 1, 0, -1):
            candidates[index], candidates[0] = candidates[0], candidates[index]
        mines = set(candidates[:15])
        for index in range(100):
            if index not in mines:
                mine_board.locator(f'[data-cell="{index}"]').click()
        assert desktop.locator("#game-status").get_attribute("data-state") == "success"
        assert desktop.locator("#game-best").inner_text() != "999 秒"

        desktop.locator('[data-game-action="new"]').click()
        mine_board.locator('[data-cell="55"]').click()
        mine_board.locator(f'[data-cell="{min(mines)}"]').click()
        revealed_mines = mine_board.locator(".mine-cell.is-mine")
        assert revealed_mines.count() == 15
        assert all(cell.inner_text() == "●" for cell in revealed_mines.all())
        assert all("," in (cell.get_attribute("aria-label") or "") for cell in revealed_mines.all())

        desktop.locator('[data-game-action="new"]').click()
        desktop.locator('[data-mine-mode="flag"]').click()
        closed_cell = mine_board.locator("[data-cell]:not(.is-open)").first
        closed_cell.click()
        assert desktop.locator("#game-flags").inner_text() == "1"
        assert closed_cell.get_attribute("aria-pressed") == "true"
        desktop.locator('[data-game-action="new"]').click()
        assert "is-open" not in (mine_board.locator('[data-cell="55"]').get_attribute("class") or "")

        open_page(desktop, "en/games/snake-game/")
        snake = desktop.locator("#game-board")
        assert snake.locator(".is-snake").count() == 3
        desktop.locator(".nav-games").focus()
        desktop.keyboard.press("ArrowUp")
        assert desktop.locator('[data-game-action="toggle"] span').inner_text() == "Play"
        snake.focus()
        desktop.keyboard.press("ArrowUp")
        desktop.wait_for_timeout(250)
        assert desktop.locator('[data-game-action="toggle"] span').inner_text() == "Pause"
        desktop.keyboard.press("Space")
        assert desktop.locator('[data-game-action="toggle"] span').inner_text() == "Play"

        english_game_url = f"{BASE_URL}/en/games/snake-game/"
        desktop.goto(english_game_url, wait_until="domcontentloaded")
        desktop.locator("#language-select").select_option("fr")
        desktop.wait_for_url("**/fr/games/snake-game/")
        desktop.locator("#game-board").wait_for(state="visible")
        assert desktop.url.endswith("/fr/games/snake-game/")

        mobile = browser.new_page(
            viewport={"width": 390, "height": 844},
            is_mobile=True,
            has_touch=True,
        )
        mobile.on("pageerror", lambda error: browser_errors.append(str(error)))
        open_page(mobile, "zh-CN/games/crossfall/")
        crossfall_mobile = mobile.locator("#game-board")
        assert crossfall_mobile.locator(".collapse-cell").count() == 25
        assert mobile.locator("[data-mode='daily']").inner_text() == "今日同题"
        assert mobile.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
        mobile.locator(".collapse-direction-right").tap()
        assert int(mobile.locator("#collapse-collapsed").inner_text().split("/")[0]) >= 3
        assert crossfall_mobile.locator(".collapse-cell.is-empty").count() > 0
        mobile.screenshot(path="dist/qa-crossfall-mobile.png", full_page=True)

        open_page(mobile, "en/games/stacklock/")
        stack_board = mobile.locator("#game-board")
        assert stack_board.is_visible()
        assert mobile.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
        tray_bounds = mobile.locator(".reef-basket-slot").first.bounding_box()
        assert tray_bounds["y"] + tray_bounds["height"] <= 844
        stack_board.locator(".unlock-stack:not(:disabled)").first.tap()
        assert mobile.locator("#unlock-tray-count").inner_text() == "1/7"
        assert stack_board.locator(".reef-treasure-icon").count() > 0
        mobile.screenshot(path="dist/qa-stacklock-mobile.png", full_page=True)

        open_page(mobile, "en/games/rotating-maze/")
        turngate_mobile = mobile.locator("#game-board")
        assert turngate_mobile.locator(".turngate-cell").count() == 9
        assert mobile.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
        turngate_mobile.locator('[data-cell-index="3"]').tap()
        assert mobile.locator("#turngate-moves").inner_text() == "1"
        mobile.screenshot(path="dist/qa-turngate-mobile.png", full_page=True)

        open_page(mobile, "zh-CN/games/2048-number-merge/")
        mobile_board = mobile.locator("#game-board")
        assert mobile_board.is_visible()
        assert mobile.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
        bounds = mobile_board.bounding_box()
        mobile.mouse.move(bounds["x"] + bounds["width"] * 0.75, bounds["y"] + bounds["height"] / 2)
        mobile.mouse.down()
        mobile.mouse.move(bounds["x"] + bounds["width"] * 0.25, bounds["y"] + bounds["height"] / 2)
        mobile.mouse.up()
        assert int(mobile.locator("#game-moves").inner_text()) > 0
        mobile.screenshot(path="dist/qa-games-mobile.png", full_page=True)

        browser.close()
    assert not browser_errors, "\n".join(browser_errors)
    sitemap = ElementTree.parse("dist/sitemap.xml").getroot()
    namespace = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    assert len(sitemap.findall("s:url", namespace)) == 484
    print("PASS: localized directory, Crossfall, Turngate, SEO metadata, all games, and mobile layouts")


if __name__ == "__main__":
    Path("dist").mkdir(exist_ok=True)
    main()
