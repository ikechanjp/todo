/**
 * PDF to Markdown Converter - 使用例
 *
 * このスクリプトは、pdf-to-markdown-converterの基本的な使い方を示します。
 */

const { convertPDFToMarkdown } = require('./src/converter');

async function main() {
  console.log('PDF to Markdown Converter - 使用例\n');

  // 例1: 基本的な変換
  console.log('例1: 基本的な変換');
  console.log('----------------------------');
  try {
    await convertPDFToMarkdown(
      'input.pdf',        // 入力PDFファイル
      'output.md',        // 出力Markdownファイル
      {}                  // デフォルトオプション
    );
  } catch (error) {
    console.log('ファイルが見つかりません（これは想定内です）\n');
  }

  // 例2: すべてのオプションを有効にした変換
  console.log('例2: すべてのオプションを有効にした変換');
  console.log('----------------------------');
  try {
    await convertPDFToMarkdown(
      'document.pdf',
      'document.md',
      {
        includeMetadata: true,     // メタデータを含める
        detectHeadings: true,      // 見出しを自動検出
        detectLists: true,         // 箇条書きを自動検出
        autoLink: true,            // URLを自動リンク化
        removePageNumbers: true    // ページ番号を削除
      }
    );
  } catch (error) {
    console.log('ファイルが見つかりません（これは想定内です）\n');
  }

  // 例3: CLIコマンドの例を表示
  console.log('例3: CLIコマンドの使い方');
  console.log('----------------------------');
  console.log('基本的な使い方:');
  console.log('  node src/cli.js input.pdf\n');

  console.log('出力ファイルを指定:');
  console.log('  node src/cli.js input.pdf -o output.md\n');

  console.log('すべてのオプションを有効にする:');
  console.log('  node src/cli.js input.pdf -o output.md -m -h -l -a -p\n');

  console.log('グローバルインストール後:');
  console.log('  pdf2md input.pdf -o output.md -m -h -l -a\n');
}

main().catch(console.error);
