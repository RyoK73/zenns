# Zenns

[Zenn ダッシュボード](https://zenn.dev/dashboard)

Zennの記事を管理するリポジトリです。
次のカテゴリを管理しています。

- 技術記事
- 読書ログ
- 視聴ログ

## Zenn CLI

- [📘 How to use](https://zenn.dev/zenn/articles/zenn-cli-guide)

記事の管理には[Zenn CLI](https://zenn.dev/zenn/articles/zenn-cli-guide)を使っています。
Zenn CLIで行えない操作を、`makefile`と`scripts`以下のNode.jsスクリプトで補っています。

日常の操作は、Zenn CLIを直接叩かず、`make`コマンドから行います。

## 環境

### 想定環境

Wayland上のLinuxを想定しています。
もし、WindowsやMacで利用する際は、依存をインストールすれば動くと思いますが保証はありません。

クリップボードの操作に`wl-copy`と`wl-paste`を使うため、`wl-clipboard`がインストールされていなければ、X11やmacOS、Windowsでは`make upload-clipboard`が動きません。

| 依存                                 | 用途                                                                 |
| ------------------------------------ | -------------------------------------------------------------------- |
| Node.js                              | `scripts/`以下のスクリプトとZenn CLIの実行                           |
| pnpm                                 | 依存パッケージの管理。`package.json`の`packageManager`で版を固定する |
| `wl-copy` / `wl-paste`(wl-clipboard) | `make upload-clipboard`でクリップボードの画像を読み、URLを書き戻す   |

次のコマンドは、該当する`make`コマンドを使うときだけ必要です。

| 依存       | 使う`make`コマンド                                                                            |
| ---------- | --------------------------------------------------------------------------------------------- |
| `make`     | すべて                                                                                        |
| `$EDITOR`  | `article` / `book-log` / `video-log` / `edit`で記事を開くエディタ。環境変数`EDITOR`で指定する |
| `fzf`      | `edit`                                                                                        |
| `bat`      | `edit` / `list` / `help`                                                                      |
| `openssl`  | `article` / `book-log` / `video-log`                                                          |
| `xdg-open` | `view`                                                                                        |

### 動作環境

次の環境で動作を確認しています。

| 項目         | バージョン |
| ------------ | ---------- |
| OS           | Arch Linux |
| セッション   | Wayland    |
| Node.js      | v26.12.0   |
| wl-clipboard | 2.3.0      |
| zenn-cli     | 0.5.18     |
| fzf          | 0.74.5     |
| bat          | 0.26.1     |
| OpenSSL      | 3.6.5      |

## インストール方法

1. 依存をインストールします。
   Arch Linuxの例です。

   ```bash
   sudo pacman -S nodejs wl-clipboard make fzf bat openssl xdg-utils
   ```

2. このリポジトリはpnpmを前提としています。

   インストール方法は、[pnpm公式のインストールガイド](https://pnpm.io/installation)を参照してください。

3. リポジトリをcloneして、パッケージをインストールしてください。

   ```bash
   git clone <このリポジトリのURL>
   cd zenns
   make init
   ```

4. 画像アップロードを使う場合は、`.env.local`にZennのAPIキーを記述してください。

   ```bash
   ZENN_API_KEY="ZennのAPIキー"
   ```

## 書影の版権

- [版権ドットコム](https://www.hanmoto.com)を使用し、**著者名・書名・出版社名**を明記してください。

## 動画の引用

- 動画名とリンクを記述してください。

## Makefile

| command                 | description                             |
| ----------------------- | --------------------------------------- |
| `make init`             | 依存パッケージをインストール            |
| `make article`          | 技術記事を新規作成                      |
| `make book-log`         | 読書ログを新規作成                      |
| `make video-log`        | 視聴ログを新規作成                      |
| `make edit`             | 編集する記事を選択                      |
| `make list`             | 記事の一覧を表示                        |
| `make upload-clipboard` | クリップボードの画像をZenn用のURLを取得 |
| `make format-article`   | `articles/`以下の記事をPrettierで整形   |
| `make view`             | ブラウザでプレビュー表示                |
| `make help`             | このREADMEの一部を表示                  |

## scripts/

| ファイル                           | 役割                                                                |
| ---------------------------------- | ------------------------------------------------------------------- |
| `scripts/articles.mjs`             | 全記事のfront matterを読み、表示順に並べた行を返します。            |
| `scripts/list-articles.mjs`        | `make list`の表を組み立てます。                                     |
| `scripts/list-article-choices.mjs` | `make edit`のfzfに渡す、slugとtitleのタブ区切りの一覧を出力します。 |
| `scripts/upload-clipboard.mjs`     | `make upload-clipboard`の本体です。                                 |
| `scripts/help.mjs`                 | `make help`で表示するセクションを、このREADMEから抜き出します。     |

`scripts/help.mjs`は、見出しの名前で表示するセクションを選んでいます。
「書影の版権」「動画の引用」「Makefile」の見出しを変えるときは、`scripts/help.mjs`の`HEADING_NAMES_TO_PRINT`も変えてください。

## テンプレート

`make article` / `make book-log` / `make video-log`は、`templates/`以下のテンプレートを使います。

| ファイル                | 使う`make`コマンド |
| ----------------------- | ------------------ |
| `templates/articles.md` | `make article`     |
| `templates/books.md`    | `make book-log`    |
| `templates/videos.md`   | `make video-log`   |

## ライセンス

MIT
