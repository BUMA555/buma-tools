import os
from pathlib import Path
from xml.etree import ElementTree
from urllib.request import urlopen

from playwright.sync_api import sync_playwright


BASE_URL = os.environ.get("GAME_TEST_BASE", "http://127.0.0.1:4173/buma-tools").rstrip("/")


def open_page(page, route):
    page.goto(f"{BASE_URL}/{route}", wait_until="domcontentloaded")
    page.wait_for_load_state("networkidle")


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
        assert desktop.locator("h1").inner_text() == "免费在线小游戏"
        assert desktop.locator(".game-directory-card").count() == 3
        desktop.screenshot(path="dist/qa-games-directory.png", full_page=True)
        desktop.locator("#tool-search").fill("2048")
        assert desktop.locator(".game-directory-card:visible").count() == 1
        assert "2048-number-merge" in desktop.locator(".game-directory-card:visible").get_attribute("href")
        desktop.locator("#tool-search").fill("no matching game")
        assert desktop.locator("#empty-state").is_visible()
        desktop.locator("#tool-search").fill("")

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
        desktop.wait_for_load_state("networkidle")
        desktop.locator("#language-select").select_option("fr")
        desktop.wait_for_url("**/fr/games/snake-game/")
        desktop.wait_for_load_state("networkidle")
        assert desktop.url.endswith("/fr/games/snake-game/")

        mobile = browser.new_page(
            viewport={"width": 390, "height": 844},
            is_mobile=True,
            has_touch=True,
        )
        mobile.on("pageerror", lambda error: browser_errors.append(str(error)))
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
    with urlopen(f"{BASE_URL}/sitemap.xml") as response:
        sitemap = ElementTree.parse(response).getroot()
    namespace = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    assert len(sitemap.findall("s:url", namespace)) == 352
    print("PASS: localized directory, SEO metadata, merge, minesweeper, snake, and mobile layout")


if __name__ == "__main__":
    Path("dist").mkdir(exist_ok=True)
    main()
