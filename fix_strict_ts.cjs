const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'frontend', 'src');
const tsconfigPath = path.join(__dirname, 'frontend', 'tsconfig.app.json');

// 1. Restore Strict Mode
if (fs.existsSync(tsconfigPath)) {
  let tsconfig = fs.readFileSync(tsconfigPath, 'utf8');
  tsconfig = tsconfig.replace(/"strict": false/g, '"strict": true');
  tsconfig = tsconfig.replace(/"noUnusedLocals": false/g, '"noUnusedLocals": true');
  tsconfig = tsconfig.replace(/"noUnusedParameters": false/g, '"noUnusedParameters": true');
  fs.writeFileSync(tsconfigPath, tsconfig);
  console.log('Restored strict TS config');
}

// 2. Fix TS warnings across all files
function fixTSFiles(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      fixTSFiles(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Remove unused React imports completely
      content = content.replace(/import React from 'react';\r?\n/g, '');
      content = content.replace(/import React, \{/g, 'import {');
      
      // Replace generic (e: any) with proper FormEvent type
      content = content.replace(/async \(e: any\)/g, 'async (e: React.FormEvent)');
      content = content.replace(/\(e: any\)/g, '(e: React.FormEvent)');
      
      // Inject missing React types import if FormEvent is used but React is stripped
      if (content.includes('React.FormEvent') && !content.includes("import * as React") && !content.includes("import React")) {
         // It's safe to just import FormEvent from react
         if (content.includes("from 'react'")) {
             content = content.replace(/from 'react';/, ", FormEvent } from 'react';");
             content = content.replace(/React\.FormEvent/g, 'FormEvent');
         } else {
             content = "import { FormEvent } from 'react';\n" + content;
             content = content.replace(/React\.FormEvent/g, 'FormEvent');
         }
      }

      fs.writeFileSync(fullPath, content);
    }
  }
}

fixTSFiles(srcDir);
console.log('Fixed source TS files');
