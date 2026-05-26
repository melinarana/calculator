const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
const srcJsDir = path.join(root, 'js');
const distJsDir = path.join(dist, 'js');

const htmlTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript ISMT</title>
</head>
<body>
    <h1>JavaScript ISMT Starter</h1>
    <p>Open the developer console to see the generated output.</p>
    <script src="./js/index.js"></script>
</body>
</html>
`;

const jsTemplate = `// Auto-generated starter code
console.log('Hello from generated JavaScript');

const appTitle = document.querySelector('h1');
if (appTitle) {
  appTitle.textContent = 'JavaScript ISMT - Generated App';
}
`;

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

const writeFile = (filePath, content) => {
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Created ${path.relative(root, filePath)}`);
};

const copyFile = (source, dest) => {
  fs.copyFileSync(source, dest);
  console.log(`Copied ${path.relative(root, source)} -> ${path.relative(root, dest)}`);
};

const clean = () => {
  if (fs.existsSync(dist)) {
    fs.rmSync(dist, { recursive: true, force: true });
    console.log(`Removed ${path.relative(root, dist)}`);
  }
};

const main = () => {
  const args = process.argv.slice(2);
  if (args.includes('--clean')) {
    clean();
    return;
  }

  ensureDir(srcJsDir);
  ensureDir(distJsDir);

  writeFile(path.join(root, 'index.html'), htmlTemplate);
  writeFile(path.join(srcJsDir, 'index.js'), jsTemplate);

  writeFile(path.join(dist, 'index.html'), htmlTemplate);
  writeFile(path.join(distJsDir, 'index.js'), jsTemplate);

  console.log('Generation complete. Use `make clean` to remove the dist folder.');
};

main();
