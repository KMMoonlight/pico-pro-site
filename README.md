# pico-pro

[下载桌面版](https://kmmoonlight.github.io/pico-pro-site/?lang=zh#downloads) · [使用指南](https://kmmoonlight.github.io/pico-pro-site/guide.html?lang=zh) · [API 文档](https://kmmoonlight.github.io/pico-pro-site/guide.html?lang=zh#api)

pico-pro 是一台用 JavaScript 创作像素游戏的虚拟主机。代码、精灵、地图、音效和音乐都可以保存在同一张 `.pp` 卡带里。打开应用即可新建项目，按 F5 运行，按 Esc 返回编辑器。

[1.3.2 版](https://github.com/KMMoonlight/pico-pro-site/releases/tag/v1.3.2) 支持窗口等比缩放。拖动窗口边缘时，编辑器保持正方形，游戏窗口跟随画面比例。退出游戏后，编辑器恢复原来的尺寸。

按 P 暂停，用 ↑ ↓ 选择，按 Enter 确认。从 RESUME 按 ↑ 可直接选中 EXIT。Z 和空格仍用于游戏操作。

桌面版和网页导出支持 4 个手柄，每人可独立使用 14 个按键。用 `btn('l')`、`btn('r')` 读取肩键，`btnv('lt')`、`btnv('rt')` 读取扳机深度。在 `init()` 里调用 `padmode(true)`，即可把手柄 X、Y、Start 分配给独立动作。旧卡带默认保留原有操作。

[在线测试手柄](https://kmmoonlight.github.io/pico-pro-site/gamepad.html) · [按键对照和示例](https://kmmoonlight.github.io/pico-pro-site/guide.html?lang=zh#gamepad) · [调整画布尺寸](https://kmmoonlight.github.io/pico-pro-site/guide.html?lang=zh#display)

[在线试玩《小丑牌 · 午夜游乐场》](https://kmmoonlight.github.io/pico-pro-site/play/balatro.html?lang=zh) · [下载可编辑卡带](https://kmmoonlight.github.io/pico-pro-site/carts/balatro.pp)。中文试玩版。点击手牌选择，回车出牌。保存时点牌桌左下角的「菜单」→「保存并返回标题」。在桌面编辑器中运行时，指向图案按 1 可定位精灵。

[在线试玩《密特罗德 · 融合》](https://kmmoonlight.github.io/pico-pro-site/play/fusion.html?lang=zh) · [下载卡带](https://kmmoonlight.github.io/pico-pro-site/carts/fusion.pp)。简体中文版。按回车开始，WASD 移动，J 射击，K 跳跃，I 斜瞄。获得导弹后按住 L 再按 J 发射。

[在线试玩《水浒神兽》](https://kmmoonlight.github.io/pico-pro-site/play/shss.html?lang=zh) · [下载可编辑卡带](https://kmmoonlight.github.io/pico-pro-site/carts/shss.pp)。简体中文版，原生 160 × 144。按回车开始或打开菜单，Z 确认，X 返回，Esc 或 P 暂停。可在暂停菜单中快速存档和读档。

[在线试玩《封神榜 · 伏魔三太子》](https://kmmoonlight.github.io/pico-pro-site/play/fsb.html?lang=zh) · [下载可编辑卡带](https://kmmoonlight.github.io/pico-pro-site/carts/fsb.pp)。简体中文版。网页上按回车开始，方向键移动，Z 确认，X 返回，Esc 或 P 暂停。出城后可在「辅助」中选择「储存」。网页版存档保存在当前浏览器，与桌面版分开。

[下载两款可编辑卡带和修改说明（ZIP）](https://kmmoonlight.github.io/pico-pro-site/carts/Pico-Pro-Editable-Games.zip)。在桌面版打开 `.pp`，先另存一份。按 F5 运行，点击游戏画面查找素材。按 Shift+Esc 回到编辑器，在 `TAB 0` 修改颜色，`TAB 4` 查看资源编号。可编辑版与普通版分开存档。请保留旧卡带以便继续之前的进度。

[在线试玩《方块》](https://kmmoonlight.github.io/pico-pro-site/play/blocks.html?lang=zh) · [下载卡带](https://kmmoonlight.github.io/pico-pro-site/carts/blocks.pp)。空格旋转，↑ 直落，R 暂存。网页版和桌面版都可按 Esc 或 P 暂停。

[在线试玩《贪吃蛇》](https://kmmoonlight.github.io/pico-pro-site/play/snake.html?lang=zh) · [下载卡带](https://kmmoonlight.github.io/pico-pro-site/carts/snake.pp)。按方向键或滑动转向，按住空格加速。网页版和桌面版都可按 Esc 或 P 暂停。

- Windows x64　解压 ZIP 后运行 `pico-pro.exe`。应用未签名。
- macOS（Apple 芯片）　打开 DMG 并将应用拖到“应用程序”，也可下载 ZIP。两个安装包中的应用均已使用 Developer ID 签名并通过 Apple 公证。
- Linux x86_64　解压 TAR.GZ 并运行 `./pico-pro`。在 Ubuntu 24.04 上构建。

## English

[Desktop downloads](https://kmmoonlight.github.io/pico-pro-site/index.en.html#downloads) · [User guide](https://kmmoonlight.github.io/pico-pro-site/guide.en.html) · [API reference](https://kmmoonlight.github.io/pico-pro-site/guide.en.html#api)

pico-pro is a fantasy console for making pixel games in JavaScript. A single `.pp` cartridge holds your code, sprites, maps, sound effects and music. Launch the app to start a project, press F5 to run it and Esc to return to the editor.

[Version 1.3.2](https://github.com/KMMoonlight/pico-pro-site/releases/tag/v1.3.2) keeps the editor square and the game window proportional to the picture as you resize it. Exiting the game restores the previous editor size.

Press P to pause, use ↑ or ↓ to move and press Enter to confirm. Press ↑ from RESUME to jump straight to EXIT. Z and Space keep their in-game actions.

The desktop app and HTML exports support four gamepads with 14 independent buttons each. Use `btn('l')` and `btn('r')` for shoulder buttons and `btnv('lt')` and `btnv('rt')` for analog trigger travel. Call `padmode(true)` in `init()` to give X, Y and Start independent actions. Older cartridges keep their original controls by default.

[Test your gamepad](https://kmmoonlight.github.io/pico-pro-site/gamepad.html) · [Button mapping and examples](https://kmmoonlight.github.io/pico-pro-site/guide.en.html#gamepad) · [Try custom resolutions](https://kmmoonlight.github.io/pico-pro-site/guide.en.html#display)

[Play Balatro · Midnight Carnival](https://kmmoonlight.github.io/pico-pro-site/play/balatro.html?lang=en) · [Download the editable cart](https://kmmoonlight.github.io/pico-pro-site/carts/balatro.pp). Demo in Chinese. Click cards to select them and press Enter to play. Choose the table menu to save and return to the title screen. In the desktop editor, point at an asset and press 1 to locate its sprite.

[Play Metroid Fusion](https://kmmoonlight.github.io/pico-pro-site/play/fusion.html?lang=en) · [Download the cartridge](https://kmmoonlight.github.io/pico-pro-site/carts/fusion.pp). The game is in Simplified Chinese. Press Enter to start. Move with WASD, shoot with J, jump with K and aim diagonally with I. Once you have missiles, hold L and press J to fire one.

[Play Shuihu Shenshou](https://kmmoonlight.github.io/pico-pro-site/play/shss.html?lang=en) · [Download the editable cart](https://kmmoonlight.github.io/pico-pro-site/carts/shss.pp). The game runs at 160 × 144 in Simplified Chinese. Press Enter to start or open the menu, Z to confirm and X to go back. Press Esc or P for quick saves and loads.

[Play Fengshen Bang](https://kmmoonlight.github.io/pico-pro-site/play/fsb.html?lang=en) · [Download the editable cart](https://kmmoonlight.github.io/pico-pro-site/carts/fsb.pp). The game is in Simplified Chinese. Press Enter to start online, arrow keys to move, Z to confirm, X to go back and Esc or P to pause. Browser saves are separate from desktop saves.

[Download both editable RPGs and the Chinese editing guide (ZIP)](https://kmmoonlight.github.io/pico-pro-site/carts/Pico-Pro-Editable-Games.zip). Open a `.pp` file in the desktop app and save a copy. Press F5 to run it and click the scene to locate assets. Return to the editor with Shift+Esc. Use `TAB 0` for colors and `TAB 4` for asset IDs. Editable carts use separate saves. Keep your original cart to resume existing progress.

[Play Blocks](https://kmmoonlight.github.io/pico-pro-site/play/blocks.html?lang=en) · [Download the cartridge](https://kmmoonlight.github.io/pico-pro-site/carts/blocks.pp). Press Space to rotate, ↑ to drop and R to hold. Press Esc or P to pause online or on desktop.

[Play Snake](https://kmmoonlight.github.io/pico-pro-site/play/snake.html?lang=en) · [Download the cartridge](https://kmmoonlight.github.io/pico-pro-site/carts/snake.pp). Use the arrow keys or swipe to turn. Hold Space to speed up. Press Esc or P to pause online or on desktop.

- **Windows x64** · Unzip the archive and launch `pico-pro.exe`. The executable is unsigned.
- **macOS (Apple silicon)** · Open the DMG and drag the app into Applications, or unzip the ZIP. Both downloads contain the same Developer ID–signed app, notarized by Apple.
- **Linux x86_64** · Extract the TAR.GZ and run `./pico-pro`. Built on Ubuntu 24.04.

## 字体许可 / Font license

《封神榜》使用文泉驿点阵宋体的部分字形。Fengshen Bang includes glyphs from [WenQuanYi Bitmap Song 1.0 RC1](https://deb.debian.org/debian/pool/main/x/xfonts-wqy/xfonts-wqy_1.0.0~rc1.orig.tar.gz). Copyright © 2004–2010 The WenQuanYi Project Board of Trustees and Qianqian Fang. [GNU GPL v2 with font embedding exception](WenQuanYi.txt).
