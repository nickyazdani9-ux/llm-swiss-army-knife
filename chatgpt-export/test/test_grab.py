"""Run the built bookmarklet against a mock chat page that unloads off-screen
messages, and check that all 300 come back, in order, with the maths intact.

Needs: pip install playwright, and a Chrome or Chromium binary.
Usage: python3 test_grab.py [path-to-chrome]
"""
import asyncio
import pathlib
import sys

from playwright.async_api import async_playwright

HERE = pathlib.Path(__file__).resolve().parent
CODE = (HERE.parent / "bookmarklet.txt").read_text().removeprefix("javascript:")
CHROME = sys.argv[1] if len(sys.argv) > 1 else None


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        page = await browser.new_page(viewport={"width": 400, "height": 800})
        await page.goto("file://" + str(HERE / "mock_chat.html"))
        await page.evaluate(CODE)
        await page.wait_for_selector("textarea", timeout=240000)
        text = await page.eval_on_selector("textarea", "e => e.value")
        await browser.close()
    parts = text.split("\n\n-----\n\n")
    assert len(parts) == 300, len(parts)
    for i, part in enumerate(parts):
        assert part.startswith("GPT:" if i % 2 else "USER:"), (i, part[:20])
        assert f"Message {i} line one" in part, i
        assert f"$x_{{{i}}}^2$" in part and "junk" not in part, i
    print("ok: 300 messages, in order, maths kept as LaTeX")


asyncio.run(main())
