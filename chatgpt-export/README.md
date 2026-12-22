# chatgpt-export

Saves one ChatGPT conversation as a text file. ChatGPT has a share link and a full account export, and no way to export a single chat.

## Use it

1. Copy the whole of [`bookmarklet.txt`](bookmarklet.txt).
2. In Chrome, bookmark any page. Edit the bookmark: name it `grab` and paste the copied text as its URL.
3. Open the conversation on chatgpt.com (the website, not the app).
4. Tap the address bar, type `grab`, and choose the bookmark from the suggestions. On desktop you can click the bookmark instead.
5. Leave the page alone while it scrolls. A label in the corner counts the messages.
6. When it finishes, press **Download gpt-chat.txt** or **Copy all**.

Pasting the text straight into the address bar does not work: Chrome strips the `javascript:` prefix. It has to be a bookmark.

## What you get

```
USER:
first message

-----

GPT:
first reply, with maths as $x^2$
```

## How it works

ChatGPT keeps only the messages near the screen in the page. The script scrolls to the top, waits for older messages to load, then steps down the conversation and collects each message as it appears. Rendered maths is replaced by its LaTeX source. The readable source is [`grab.js`](grab.js).

## Limits

- Tested on a mock page that unloads off-screen messages (`test/`), and not by an automated test on the live site. On the live site the message selector is known to work.
- Images, files and canvases are not exported, only text.
- About half a second per screenful, so long chats take a minute or two.
- If ChatGPT changes its page, the count will stall or read zero. Open an issue with the number it stopped at.

## Build and test

```
../build.sh
python3 test/test_grab.py /path/to/chrome
```
