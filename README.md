# PDF to Markdown Converter

PDFファイルからテキストを抽出し、Markdown形式に変換するツールです。

## 2つの使い方

### 🌐 ウェブアプリ版（推奨・スマホ対応）

ブラウザで動作するウェブアプリ版です。**スマホ・タブレット・PCのどれでも使えます。**

**使い方:**
1. `index.html` をブラウザで開く
2. PDFファイルをドラッグ&ドロップ、または「ファイルを選択」ボタンをクリック
3. 変換オプションを選択
4. 「Markdownに変換」ボタンをクリック
5. 結果をプレビュー、コピー、またはダウンロード

**特徴:**
- インストール不要（ブラウザだけで動作）
- スマホ・タブレット対応のレスポンシブデザイン
- ドラッグ&ドロップ対応
- リアルタイムプレビュー
- クリップボードにコピー機能
- Markdownファイルのダウンロード

### 💻 CLI版（コマンドライン）

Node.js製のコマンドラインツールです。バッチ処理やスクリプトに組み込めます。

## 機能

- PDFファイルからテキストを抽出
- Markdown形式への自動変換
- 見出しの自動検出
- 箇条書きの自動検出
- URLの自動リンク化
- PDFメタデータの埋め込み
- ページ番号の自動削除

## ウェブアプリ版の使い方（詳細）

### 起動方法

**方法1: ローカルで開く**
```bash
# リポジトリをクローン
git clone <repository-url>
cd todo

# index.html をブラウザで開く（ダブルクリックでOK）
```

**方法2: ウェブサーバーで公開**
```bash
# 簡易サーバーを起動（Python 3の場合）
python -m http.server 8000

# ブラウザで http://localhost:8000 を開く
```

### 変換オプション

- **メタデータを含める**: PDFのタイトル、著者などの情報をMarkdownの先頭に追加
- **見出しを検出**: 大文字のテキストや短い行を見出しとして自動検出
- **箇条書きを検出**: 箇条書き記号（•、●など）をMarkdown形式に変換
- **URLをリンク化**: URLを自動的にMarkdownリンク形式に変換
- **ページ番号を削除**: 単独の数字行（ページ番号）を削除

## CLI版の使い方

### インストール

**必要な環境:**
- Node.js (v14以降推奨)
- npm

**セットアップ:**

```bash
# リポジトリのクローン
git clone <repository-url>
cd todo

# 依存関係のインストール
npm install

# グローバルインストール（オプション）
npm link
```

### 基本的な使い方

```bash
# 基本的な変換
node src/cli.js input.pdf

# 出力ファイル名を指定
node src/cli.js input.pdf -o output.md

# グローバルインストールした場合
pdf2md input.pdf
```

### オプション

| オプション | 短縮形 | 説明 |
|----------|--------|------|
| `--output <file>` | `-o` | 出力先のMarkdownファイルパスを指定 |
| `--metadata` | `-m` | PDFのメタデータ（タイトル、著者など）を含める |
| `--headings` | `-h` | 見出しを自動検出してMarkdown形式に変換 |
| `--lists` | `-l` | 箇条書きを自動検出してMarkdown形式に変換 |
| `--auto-link` | `-a` | URLを自動的にリンク化 |
| `--remove-page-numbers` | `-p` | ページ番号を削除 |

### 使用例

#### すべてのオプションを有効にして変換

```bash
node src/cli.js document.pdf -o output.md -m -h -l -a -p
```

#### メタデータと見出し検出のみ有効

```bash
node src/cli.js document.pdf -m -h
```

## プログラムから使用する

このツールはライブラリとしても使用できます。

```javascript
const { convertPDFToMarkdown } = require('./src/converter');

async function convert() {
  await convertPDFToMarkdown(
    'input.pdf',
    'output.md',
    {
      includeMetadata: true,
      detectHeadings: true,
      detectLists: true,
      autoLink: true,
      removePageNumbers: false
    }
  );
}

convert();
```

## API

### `extractTextFromPDF(pdfPath)`

PDFファイルからテキストとメタデータを抽出します。

**パラメータ:**
- `pdfPath` (string): PDFファイルのパス

**戻り値:**
- Promise<Object>: テキスト、ページ数、メタデータを含むオブジェクト

### `convertToMarkdown(text, options)`

テキストをMarkdown形式に変換します。

**パラメータ:**
- `text` (string): 変換するテキスト
- `options` (Object): 変換オプション
  - `detectHeadings` (boolean): 見出しの自動検出
  - `detectLists` (boolean): 箇条書きの自動検出
  - `autoLink` (boolean): URLの自動リンク化
  - `removePageNumbers` (boolean): ページ番号の削除

**戻り値:**
- string: Markdown形式のテキスト

### `convertPDFToMarkdown(pdfPath, outputPath, options)`

PDFファイルをMarkdownに変換してファイルに保存します。

**パラメータ:**
- `pdfPath` (string): PDFファイルのパス
- `outputPath` (string): 出力先のMarkdownファイルパス
- `options` (Object): 変換オプション
  - `includeMetadata` (boolean): メタデータを含めるか
  - `detectHeadings` (boolean): 見出しの自動検出
  - `detectLists` (boolean): 箇条書きの自動検出
  - `autoLink` (boolean): URLの自動リンク化
  - `removePageNumbers` (boolean): ページ番号の削除

**戻り値:**
- Promise<Object>: 成功フラグ、出力パス、ページ数を含むオブジェクト

## ファイル構成

```
todo/
├── index.html          # ウェブアプリ版のHTML
├── styles.css          # ウェブアプリ版のスタイル
├── script.js           # ウェブアプリ版のJavaScript
├── src/
│   ├── cli.js          # CLIインターフェース
│   ├── converter.js    # CLI版のPDF→Markdown変換ロジック
│   └── index.js        # ライブラリエントリーポイント
├── example.js          # CLI版の使用例
├── package.json        # プロジェクト設定（CLI版）
└── README.md          # このファイル
```

## 依存関係

### ウェブアプリ版
- [PDF.js](https://mozilla.github.io/pdf.js/): ブラウザでPDFを読み込み（CDN経由で自動ロード）

### CLI版
- [pdf-parse](https://www.npmjs.com/package/pdf-parse): PDFテキスト抽出
- [commander](https://www.npmjs.com/package/commander): CLIフレームワーク

## 制限事項

- 画像やグラフは変換されません（テキストのみ）
- PDFのレイアウトは完全には保持されません
- 複雑な表組みは正しく変換されない場合があります
- スキャンされたPDF（画像のみ）からはテキストを抽出できません

## ライセンス

MIT

## 貢献

バグ報告や機能リクエストは、Issueでお願いします。
