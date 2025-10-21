// グローバル変数
let currentPdfFile = null;
let currentMarkdown = '';

// DOM要素の取得
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const optionsSection = document.getElementById('optionsSection');
const convertButton = document.getElementById('convertButton');
const progressSection = document.getElementById('progressSection');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const resultSection = document.getElementById('resultSection');
const previewText = document.getElementById('previewText');
const fileInfo = document.getElementById('fileInfo');
const copyButton = document.getElementById('copyButton');
const downloadButton = document.getElementById('downloadButton');
const resetButton = document.getElementById('resetButton');

// ファイル選択イベント
fileInput.addEventListener('change', handleFileSelect);
uploadArea.addEventListener('click', () => fileInput.click());

// ドラッグ&ドロップイベント
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('drag-over');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');

    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type === 'application/pdf') {
        handleFile(files[0]);
    } else {
        alert('PDFファイルを選択してください');
    }
});

// 変換ボタン
convertButton.addEventListener('click', convertPdfToMarkdown);

// アクションボタン
copyButton.addEventListener('click', copyToClipboard);
downloadButton.addEventListener('click', downloadMarkdown);
resetButton.addEventListener('click', reset);

// ファイル選択処理
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
        handleFile(file);
    } else {
        alert('PDFファイルを選択してください');
    }
}

// ファイル処理
function handleFile(file) {
    currentPdfFile = file;

    // UIを更新
    uploadArea.style.display = 'none';
    optionsSection.style.display = 'block';

    // オプションセクションにファイル情報を表示
    const fileSize = (file.size / 1024 / 1024).toFixed(2);
    optionsSection.querySelector('.section-title').textContent =
        `変換オプション - ${file.name} (${fileSize} MB)`;
}

// PDFからMarkdownへの変換
async function convertPdfToMarkdown() {
    if (!currentPdfFile) return;

    // UIを更新
    optionsSection.style.display = 'none';
    progressSection.style.display = 'block';
    progressFill.style.width = '0%';

    try {
        // PDFを読み込み
        const arrayBuffer = await currentPdfFile.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

        progressFill.style.width = '20%';
        progressText.textContent = `PDFを読み込み中... (${pdf.numPages}ページ)`;

        // 全ページのテキストを抽出
        let fullText = '';
        const metadata = await pdf.getMetadata();

        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(' ');
            fullText += pageText + '\n\n';

            // プログレス更新
            const progress = 20 + (i / pdf.numPages * 60);
            progressFill.style.width = `${progress}%`;
            progressText.textContent = `テキスト抽出中... (${i}/${pdf.numPages})`;
        }

        progressFill.style.width = '85%';
        progressText.textContent = 'Markdown形式に変換中...';

        // オプションを取得
        const options = {
            includeMetadata: document.getElementById('optMetadata').checked,
            detectHeadings: document.getElementById('optHeadings').checked,
            detectLists: document.getElementById('optLists').checked,
            autoLink: document.getElementById('optAutoLink').checked,
            removePageNumbers: document.getElementById('optRemovePageNumbers').checked
        };

        // Markdownに変換
        currentMarkdown = convertToMarkdown(fullText, metadata.info, pdf.numPages, options);

        progressFill.style.width = '100%';
        progressText.textContent = '変換完了！';

        // 結果を表示
        setTimeout(() => {
            progressSection.style.display = 'none';
            displayResult(currentMarkdown, {
                filename: currentPdfFile.name,
                pages: pdf.numPages,
                size: currentPdfFile.size,
                metadata: metadata.info
            });
        }, 500);

    } catch (error) {
        console.error('変換エラー:', error);
        alert('変換中にエラーが発生しました: ' + error.message);
        reset();
    }
}

// Markdown変換ロジック
function convertToMarkdown(text, metadata, numPages, options) {
    let markdown = '';

    // メタデータをヘッダーとして追加
    if (options.includeMetadata && metadata) {
        markdown += '---\n';
        if (metadata.Title) markdown += `title: ${metadata.Title}\n`;
        if (metadata.Author) markdown += `author: ${metadata.Author}\n`;
        if (metadata.Subject) markdown += `subject: ${metadata.Subject}\n`;
        if (metadata.Creator) markdown += `creator: ${metadata.Creator}\n`;
        markdown += `pages: ${numPages}\n`;
        markdown += '---\n\n';
    }

    // テキストの基本的なクリーンアップ
    let processedText = text;

    // 複数の空白行を2つまでに制限
    processedText = processedText.replace(/\n{4,}/g, '\n\n\n');

    // ページ番号らしき行を削除
    if (options.removePageNumbers) {
        processedText = processedText.replace(/^\s*\d+\s*$/gm, '');
    }

    // 見出しの自動検出
    if (options.detectHeadings) {
        // 全て大文字の短い行を見出しとして扱う
        processedText = processedText.replace(/^([A-Z\s]{3,50})$/gm, (match) => {
            if (match.trim().length > 2 && match.trim().length < 50) {
                return `## ${match.trim()}`;
            }
            return match;
        });

        // 日本語の見出しっぽい行（短い行の後に空白行）
        processedText = processedText.replace(/^([^\n]{5,40})\n\n/gm, (match, title) => {
            // 句読点で終わる場合は見出しではない可能性が高い
            if (title.match(/[。、]$/)) return match;
            return `## ${title}\n\n`;
        });
    }

    // 箇条書きの検出
    if (options.detectLists) {
        // • や ● などの記号を - に変換
        processedText = processedText.replace(/^([•●○▪▫◦])\s+/gm, '- ');
        // 番号付きリストの整形
        processedText = processedText.replace(/^(\d+)\.\s+/gm, '$1. ');
    }

    // URLの検出とリンク化
    if (options.autoLink) {
        processedText = processedText.replace(
            /(https?:\/\/[^\s]+)/g,
            '[$1]($1)'
        );
    }

    markdown += processedText;

    return markdown;
}

// 結果表示
function displayResult(markdown, info) {
    previewText.value = markdown;

    const fileSize = (info.size / 1024).toFixed(2);
    const charCount = markdown.length;
    const lineCount = markdown.split('\n').length;

    fileInfo.innerHTML = `
        <strong>ファイル:</strong> ${info.filename} |
        <strong>ページ数:</strong> ${info.pages} |
        <strong>サイズ:</strong> ${fileSize} KB |
        <strong>文字数:</strong> ${charCount.toLocaleString()} |
        <strong>行数:</strong> ${lineCount.toLocaleString()}
    `;

    resultSection.style.display = 'block';
}

// クリップボードにコピー
async function copyToClipboard() {
    try {
        await navigator.clipboard.writeText(currentMarkdown);
        const originalText = copyButton.textContent;
        copyButton.textContent = '✓ コピーしました';
        setTimeout(() => {
            copyButton.textContent = originalText;
        }, 2000);
    } catch (error) {
        alert('クリップボードへのコピーに失敗しました');
    }
}

// Markdownをダウンロード
function downloadMarkdown() {
    if (!currentMarkdown) return;

    const filename = currentPdfFile.name.replace('.pdf', '.md');
    const blob = new Blob([currentMarkdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
}

// リセット
function reset() {
    currentPdfFile = null;
    currentMarkdown = '';
    fileInput.value = '';

    uploadArea.style.display = 'block';
    optionsSection.style.display = 'none';
    progressSection.style.display = 'none';
    resultSection.style.display = 'none';

    progressFill.style.width = '0%';
    previewText.value = '';
    fileInfo.innerHTML = '';
}
