const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if(file.endsWith('.ts') || file.endsWith('.tsx')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk('./src');
files.forEach(file => {
  if (file.includes('AppStore.tsx')) return;
  if (file.includes('src/hooks/')) return;
  if (file.includes('src/contexts/')) return;
  let text = fs.readFileSync(file, 'utf8');
  let original = text;

  text = text.replace(/import\s+{\s*useAuth\s*}\s+from\s+['"]([^'"]+)['"]/g, "import { useAppStore } from '$1'");
  text = text.replace(/import\s+{\s*usePatients\s*}\s+from\s+['"]([^'"]+)['"]/g, "import { useAppStore } from '$1'");
  text = text.replace(/import\s+{\s*useBilling\s*}\s+from\s+['"]([^'"]+)['"]/g, "import { useAppStore } from '$1'");
  text = text.replace(/import\s+{\s*useReports\s*}\s+from\s+['"]([^'"]+)['"]/g, "import { useAppStore } from '$1'");

  text = text.replace(/from\s+['"]\.\.\/contexts\/AuthContext['"]/g, "from '../store/AppStore'");
  text = text.replace(/from\s+['"]\.\.\/\.\.\/contexts\/AuthContext['"]/g, "from '../../store/AppStore'");
  text = text.replace(/from\s+['"]\.\.\/hooks\/usePatients['"]/g, "from '../store/AppStore'");
  text = text.replace(/from\s+['"]\.\.\/\.\.\/hooks\/usePatients['"]/g, "from '../../store/AppStore'");
  text = text.replace(/from\s+['"]\.\.\/hooks\/useBilling['"]/g, "from '../store/AppStore'");
  text = text.replace(/from\s+['"]\.\.\/\.\.\/hooks\/useBilling['"]/g, "from '../../store/AppStore'");
  text = text.replace(/from\s+['"]\.\.\/hooks\/useReports['"]/g, "from '../store/AppStore'");
  text = text.replace(/from\s+['"]\.\.\/\.\.\/hooks\/useReports['"]/g, "from '../../store/AppStore'");

  text = text.replace(/useAuth\(\)/g, "useAppStore()");
  text = text.replace(/usePatients\(\)/g, "useAppStore()");
  text = text.replace(/useBilling\(\)/g, "useAppStore()");
  text = text.replace(/useReports\(\)/g, "useAppStore()");

  // Fix duplicate imports of useAppStore inside the same file
  if(original !== text) {
     const lines = text.split('\n');
     const storeImports = [];
     const output = [];
     for(const line of lines) {
        if(line.includes("import { useAppStore }")) {
           storeImports.push(line);
        } else {
           output.push(line);
        }
     }
     if(storeImports.length > 0) {
        // take the first one and put it back
        output.unshift(storeImports[0]);
     }
     fs.writeFileSync(file, output.join('\n'));
  }
});
console.log('Done replacement');
