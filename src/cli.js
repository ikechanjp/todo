#!/usr/bin/env node

const { program } = require('commander');
const path = require('path');
const { convertPDFToMarkdown } = require('./converter');

program
  .name('pdf2md')
  .description('PDFファイルをMarkdown形式に変換するCLIツール')
  .version('1.0.0');

program
  .argument('<pdf-file>', '変換するPDFファイルのパス')
  .option('-o, --output <file>', '出力先のMarkdownファイルパス')
  .option('-m, --metadata', 'PDFのメタデータを含める', false)
  .option('-h, --headings', '見出しを自動検出する', false)
  .option('-l, --lists', '箇条書きを自動検出する', false)
  .option('-a, --auto-link', 'URLを自動的にリンク化する', false)
  .option('-p, --remove-page-numbers', 'ページ番号を削除する', false)
  .action(async (pdfFile, options) => {
    try {
      // 入力ファイルの絶対パスを取得
      const pdfPath = path.resolve(pdfFile);

      // 出力ファイル名を決定
      let outputPath;
      if (options.output) {
        outputPath = path.resolve(options.output);
      } else {
        // 拡張子を .md に変更
        const parsedPath = path.parse(pdfPath);
        outputPath = path.join(parsedPath.dir, `${parsedPath.name}.md`);
      }

      // 変換オプション
      const conversionOptions = {
        includeMetadata: options.metadata,
        detectHeadings: options.headings,
        detectLists: options.lists,
        autoLink: options.autoLink,
        removePageNumbers: options.removePageNumbers
      };

      console.log('');
      console.log('PDF→Markdown変換ツール');
      console.log('='.repeat(50));

      // 変換実行
      await convertPDFToMarkdown(pdfPath, outputPath, conversionOptions);

      console.log('='.repeat(50));
      console.log('');
    } catch (error) {
      console.error('\n❌ エラー:', error.message);
      process.exit(1);
    }
  });

program.parse();
