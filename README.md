# PDF to Markdown Converter

PDFファイルからテキストを抽出し、Markdown形式に変換するNode.js製のCLIツールです。

## 機能

- PDFファイルからテキストを抽出
- Markdown形式への自動変換
- 見出しの自動検出
- 箇条書きの自動検出
- URLの自動リンク化
- PDFメタデータの埋め込み
- ページ番号の自動削除

## インストール

### 必要な環境

- Node.js (v14以降推奨)
- npm

### セットアップ

```bash
# リポジトリのクローン
git clone <repository-url>
cd todo

# 依存関係のインストール
npm install

# グローバルインストール（オプション）
npm link
```

## 使い方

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
├── src/
│   ├── cli.js          # CLIインターフェース
│   ├── converter.js    # PDF→Markdown変換ロジック
│   └── index.js        # ライブラリエントリーポイント
├── package.json        # プロジェクト設定
└── README.md          # このファイル
```

## 依存関係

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
