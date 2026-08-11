const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src', 'pages');

function traverse(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      traverse(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      content = content.replace(/useState\(\[\]\)/g, 'useState<any[]>([])');
      content = content.replace(/catch \(err\)/g, 'catch (err: any)');
      fs.writeFileSync(fullPath, content);
    }
  }
}

traverse(srcDir);
console.log('Fixed TypeScript errors');
