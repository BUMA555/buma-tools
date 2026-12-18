import os
from pathlib import Path

from playwright.sync_api import sync_playwright


BASE_URL = os.environ.get("TOOL_TEST_BASE", "http://127.0.0.1:4175/buma-tools").rstrip("/")


def open_page(page, route):
    page.goto(f"{BASE_URL}/{route}", wait_until="networkidle")


def main():
    errors = []
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1440, "height": 1000})
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on(
            "console",
            lambda message: errors.append(message.text) if message.type == "error" else None,
        )

        open_page(page, "zh-CN/")
        page.locator("#tool-search").fill("字幕文件生成")
        assert page.locator("[data-tool-card]:visible").count() == 1
        assert "subtitle-maker" in page.locator("[data-tool-card]:visible").get_attribute("href")
        page.locator("#tool-search").fill("")
        assert page.locator("[data-category-filter='shortVideo']").is_visible()
        page.locator("[data-category-filter='shortVideo']").click()
        assert page.locator("[data-tool-card]:visible").count() == 4

        open_page(page, "zh-CN/subtitle-text-extractor/")
        assert page.get_by_text(
            "仅清理粘贴或导入的字幕文本；不会识别视频语音或抓取视频链接。"
        ).is_visible()
        page.locator("#subtitle-source").fill(
            "1\n00:00:01,000 --> 00:00:02,000\n<i>你好 &amp; 世界</i>"
        )
        assert page.locator("#subtitle-cleaned").input_value() == "你好 & 世界"
        with page.expect_download() as extracted_download:
            page.locator("#subtitle-extract-download").click()
        assert extracted_download.value.suggested_filename == "subtitle-text.txt"
        page.locator("#subtitle-file").set_input_files({
            "name": "captions.vtt",
            "mimeType": "text/vtt",
            "buffer": b"WEBVTT\n\n00:00.000 --> 00:02.000\nLocal subtitle",
        })
        assert page.locator("#subtitle-cleaned").input_value() == "Local subtitle"
        page.screenshot(path="dist/qa-subtitle-text-extractor.png", full_page=True)

        open_page(page, "en/short-video-copy-formatter/")
        assert page.get_by_text(
            "Generic formatting only; YouTube Shorts separates title and description. No platform limits or publishing."
        ).is_visible()
        page.locator("#short-copy-title").fill("New release")
        page.locator("#short-copy-body").fill("A quick update")
        page.locator("#short-copy-hashtags").fill("#news, video")
        assert page.locator("#short-copy-output").input_value() == (
            "New release\nA quick update\n\n#news #video"
        )
        page.locator("#short-copy-platform").select_option("tiktok")
        assert page.locator("#short-copy-output").input_value() == (
            "New release\nA quick update\n\n#news #video"
        )
        page.locator("#short-copy-platform").select_option("youtube")
        assert page.locator("#short-copy-output").input_value() == (
            "Title: New release\n\nDescription:\nA quick update\n\n#news #video"
        )
        page.screenshot(path="dist/qa-short-video-copy-formatter.png", full_page=True)
        with page.expect_download() as formatted_download:
            page.locator("#short-copy-download").click()
        assert formatted_download.value.suggested_filename == "short-video-caption.txt"

        open_page(page, "zh-CN/subtitle-maker/")
        assert page.locator("#subtitle-output").input_value().startswith("1\n")
        page.locator("#subtitle-text").fill("第一条\n\n第二条")
        page.locator("#subtitle-start").fill("1.25")
        page.locator("#subtitle-duration").fill("2")
        page.locator("#subtitle-gap").fill("0.5")
        assert page.locator("#subtitle-output").input_value() == (
            "1\n00:00:01,250 --> 00:00:03,250\n第一条\n\n"
            "2\n00:00:03,750 --> 00:00:05,750\n第二条"
        )
        page.locator("[data-subtitle-format='vtt']").click()
        assert page.locator("#subtitle-output").input_value().startswith(
            "WEBVTT\n\n00:00:01.250 --> 00:00:03.250"
        )
        with page.expect_download() as subtitle_download:
            page.locator("#subtitle-download").click()
        assert subtitle_download.value.suggested_filename == "subtitles.vtt"

        open_page(page, "en/streaming-bitrate-calculator/")
        assert page.locator("#stream-total").inner_text() == "6,160 kbps"
        assert page.locator("#stream-upload").inner_text() == "8.01 Mbps"
        assert page.locator("#stream-data").inner_text() == "2.77 GB"
        page.locator("#stream-reserve").fill("0")
        page.locator("#stream-hours").fill("2")
        assert page.locator("#stream-upload").inner_text() == "6.16 Mbps"
        assert page.locator("#stream-data").inner_text() == "5.54 GB"

        page.add_init_script(
            """(() => {
              window.__coverDrawCalls = [];
              const original = CanvasRenderingContext2D.prototype.fillText;
              CanvasRenderingContext2D.prototype.fillText = function(text, x, y, ...args) {
                window.__coverDrawCalls.push({
                  text, y, font: this.font, baseline: this.textBaseline
                });
                return original.call(this, text, x, y, ...args);
              };
            })();"""
        )
        open_page(page, "zh-CN/video-cover-maker/")
        canvas = page.locator("#cover-canvas")
        assert canvas.evaluate("(node) => [node.width, node.height]") == [1280, 720]
        assert canvas.evaluate("(node) => node.toDataURL('image/png').length") > 20_000
        assert page.evaluate(
            """(() => {
              const [kicker, title] = window.__coverDrawCalls;
              return kicker.baseline === 'top' && title.baseline === 'top'
                && kicker.y + parseFloat(kicker.font.match(/[\\d.]+px/)[0]) < title.y;
            })()"""
        )
        Path("dist").mkdir(exist_ok=True)
        page.screenshot(path="dist/qa-creator-cover-landscape.png", full_page=True)
        with page.expect_download() as cover_download:
            page.locator("#cover-download").click()
        assert cover_download.value.suggested_filename == "video-cover.png"

        tiny_png = bytes.fromhex(
            "89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c489"
            "0000000d4944415408d763f8cfc0f01f00050001ff89993d1d0000000049454e44ae426082"
        )
        page.locator("#cover-image").set_input_files({
            "name": "background.png",
            "mimeType": "image/png",
            "buffer": tiny_png,
        })
        page.locator("#tool-status.is-success").wait_for()
        page.locator("#cover-ratio").select_option("9:16")
        assert canvas.evaluate("(node) => [node.width, node.height]") == [720, 1280]
        assert canvas.evaluate("(node) => node.dataset.ratio") == "9:16"
        page.locator("[data-cover-color='#d86b4b']").click()
        assert page.locator("[data-cover-color='#d86b4b']").get_attribute("aria-pressed") == "true"
        page.screenshot(path="dist/qa-creator-cover-portrait.png", full_page=True)

        mobile = browser.new_page(
            viewport={"width": 390, "height": 844},
            is_mobile=True,
            has_touch=True,
        )
        mobile.on("pageerror", lambda error: errors.append(str(error)))
        mobile.add_init_script(
            """(() => {
              window.__coverTextDirection = [];
              const original = CanvasRenderingContext2D.prototype.fillText;
              CanvasRenderingContext2D.prototype.fillText = function(...args) {
                window.__coverTextDirection.push({ direction: this.direction, align: this.textAlign });
                return original.apply(this, args);
              };
            })();"""
        )
        open_page(mobile, "en/video-cover-maker/")
        mobile.locator("#cover-ratio").select_option("9:16")
        assert mobile.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
        bounds = mobile.locator("#cover-canvas").bounding_box()
        assert bounds["width"] <= 390
        mobile.locator("#cover-title").fill("A new story")
        assert mobile.locator("#cover-canvas").evaluate(
            "(node) => node.toDataURL('image/png').length"
        ) > 20_000

        open_page(mobile, "ar/subtitle-maker/")
        assert mobile.locator("html").get_attribute("dir") == "rtl"
        assert mobile.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
        open_page(mobile, "ar/video-cover-maker/")
        assert mobile.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
        assert mobile.evaluate(
            "window.__coverTextDirection.length > 0 && window.__coverTextDirection.every((item) => item.direction === 'ltr' && item.align === 'left')"
        )
        open_page(mobile, "ar/short-video-copy-formatter/")
        assert mobile.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
        assert mobile.locator("html").get_attribute("dir") == "rtl"

        browser.close()
    assert not errors, "\n".join(errors)
    print("PASS: short-video tools, subtitle extraction/export, copy layouts, streaming estimates, cover export, localization, and mobile layout")


if __name__ == "__main__":
    main()
