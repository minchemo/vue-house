// 新系統打包：npm run output（取代舊 build.sh + head.php）
// 1. 把 head.txt 的 SEO 寫進 dist/index.html 的 </head> 前
// 2. 刪除 PWA 產生的 service-worker.js（禁止快取，同舊 build.sh）
const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, 'dist');
const date = new Date().toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
}).replace(/\//g, '-');

let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const head = fs.readFileSync(path.join(__dirname, 'head.txt'), 'utf8');

html = html.replace('</head>', `${head}\n</head>`);
html = `<!-- ${date} -->\n${html}`;
fs.writeFileSync(path.join(dist, 'index.html'), html);
console.log('\x1b[33m%s\x1b[0m', 'head.txt SEO 設定已寫入 index.html');

const sw = path.join(dist, 'service-worker.js');
if (fs.existsSync(sw)) {
    fs.unlinkSync(sw);
    console.log('\x1b[33m%s\x1b[0m', '已刪除 service-worker.js（禁止緩存）');
}

console.log('');
console.log('\x1b[36m%s\x1b[0m', '編譯完成');
