const fs = require('fs').promises;
const pdf = require('pdf-parse');

/**
 * PDFファイルからテキストを抽出する
 * @param {string} pdfPath - PDFファイルのパス
 * @returns {Promise<Object>} PDFのメタデータとテキスト
 */
async function extractTextFromPDF(pdfPath) {
  try {
    const dataBuffer = await fs.readFile(pdfPath);
    const data = await pdf(dataBuffer);

    return {
      text: data.text,
      numpages: data.numpages,
      info: data.info,
      metadata: data.metadata
    };
  } catch (error) {
    throw new Error(`PDFの読み込みに失敗しました: ${error.message}`);
  }
}

/**
 * テキストをMarkdown形式に変換する
 * @param {string} text - 変換するテキスト
 * @param {Object} options - 変換オプション
 * @returns {string} Markdown形式のテキスト
 */
function convertToMarkdown(text, options = {}) {
  let markdown = text;

  // 基本的なクリーンアップ
  // 複数の空白行を2つまでに制限
  markdown = markdown.replace(/\n{4,}/g, '\n\n\n');

  // ページ番号らしき行を検出して削除（オプション）
  if (options.removePageNumbers) {
    markdown = markdown.replace(/^\s*\d+\s*$/gm, '');
  }

  // 見出しの自動検出（全て大文字の短い行や、単独の太字行など）
  if (options.detectHeadings) {
    // 全て大文字の短い行を見出しとして扱う
    markdown = markdown.replace(/^([A-Z\s]{3,50})$/gm, (match) => {
      if (match.trim().length > 2) {
        return `## ${match.trim()}`;
      }
      return match;
    });
  }

  // 箇条書きの検出
  if (options.detectLists) {
    // • や ● などの記号を - に変換
    markdown = markdown.replace(/^([•●○▪▫◦])\s+/gm, '- ');
    // 番号付きリストの整形
    markdown = markdown.replace(/^(\d+)\.\s+/gm, '$1. ');
  }

  // URLの検出とリンク化
  if (options.autoLink) {
    markdown = markdown.replace(
      /(https?:\/\/[^\s]+)/g,
      '[$1]($1)'
    );
  }

  return markdown;
}

/**
 * PDFをMarkdownに変換してファイルに保存する
 * @param {string} pdfPath - PDFファイルのパス
 * @param {string} outputPath - 出力先のMarkdownファイルパス
 * @param {Object} options - 変換オプション
 */
async function convertPDFToMarkdown(pdfPath, outputPath, options = {}) {
  try {
    console.log(`PDFを読み込んでいます: ${pdfPath}`);
    const pdfData = await extractTextFromPDF(pdfPath);

    console.log(`ページ数: ${pdfData.numpages}`);
    console.log('Markdownに変換中...');

    let markdown = '';

    // メタデータをヘッダーとして追加（オプション）
    if (options.includeMetadata && pdfData.info) {
      markdown += '---\n';
      if (pdfData.info.Title) markdown += `title: ${pdfData.info.Title}\n`;
      if (pdfData.info.Author) markdown += `author: ${pdfData.info.Author}\n`;
      if (pdfData.info.Subject) markdown += `subject: ${pdfData.info.Subject}\n`;
      if (pdfData.info.Creator) markdown += `creator: ${pdfData.info.Creator}\n`;
      markdown += `pages: ${pdfData.numpages}\n`;
      markdown += '---\n\n';
    }

    // テキストをMarkdownに変換
    markdown += convertToMarkdown(pdfData.text, options);

    // ファイルに保存
    await fs.writeFile(outputPath, markdown, 'utf8');

    console.log(`✓ 変換完了: ${outputPath}`);
    return {
      success: true,
      outputPath,
      pages: pdfData.numpages
    };
  } catch (error) {
    console.error('エラーが発生しました:', error.message);
    throw error;
  }
}

module.exports = {
  extractTextFromPDF,
  convertToMarkdown,
  convertPDFToMarkdown
};
