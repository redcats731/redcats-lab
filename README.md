# RedCats Lab 0.1.0

Web技術を実験する静的サイト。おみくじ、負数対応カウンター、テーマ切り替えを搭載。カウンターとテーマは同一オリジンの localStorage に保存する。

## 開発

Node.js と npm が必要。Windows PowerShell でプロジェクト直下から実行する。

```powershell
npm.cmd start
```

http://127.0.0.1:4173/redcats-lab/ を開く。編集後は再読み込みし、終了は Ctrl+C。ビルド不要。

## テスト

初回または依存関係変更時に以下を実行する。ブラウザはプロジェクト内に配置する。

```powershell
npm.cmd ci
$env:PLAYWRIGHT_BROWSERS_PATH = "0"
npm.cmd run browser
```

以後は npm.cmd test で専用サーバー（4185番）が自動起動・終了する。Chromium で4画面幅、全運勢、カウンター、テーマ、再読み込み、表示幅、読み込みエラーを検査する。test-results/ の各テーマのPNGを目視確認する。再実行時に前回の結果は消去される。

## 構成

- index.html、style.css、app.js — 画面、配色・配置、操作・保存・波形描画
- assets/cat.svg — ロゴ兼favicon
- server.js — ローカル確認用サーバー
- playwright.config.js、tests/lab.spec.js — テスト設定とシナリオ
- package.json、package-lock.json — コマンドと依存関係
- AGENTS.md — 開発時の注意事項

GitHub Pages の予定先は https://redcats731.github.io/redcats-lab/ 。公開には先頭2項目の静的ファイルのみ必要。
