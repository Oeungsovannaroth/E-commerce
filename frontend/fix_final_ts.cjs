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
      content = content.replace(/async \(e\)/g, 'async (e: any)');
      fs.writeFileSync(fullPath, content);
    }
  }
}

traverse(srcDir);

const authServicePath = path.join(__dirname, 'src', 'api', 'authService.ts');
if (fs.existsSync(authServicePath)) {
    let authServiceContent = fs.readFileSync(authServicePath, 'utf8');
    authServiceContent = authServiceContent.replace(/import type {.*?}.*?;/g, '');
    authServiceContent = authServiceContent.replace(/register: \(data: RegisterData\)/g, 'register: (data: any)');
    authServiceContent = authServiceContent.replace(/login: \(data: LoginCredentials\)/g, 'login: (data: any)');
    authServiceContent = authServiceContent.replace(/forgotPassword: \(data: ForgotPasswordData\)/g, 'forgotPassword: (data: any)');
    authServiceContent = authServiceContent.replace(/resetPassword: \(data: ResetPasswordData\)/g, 'resetPassword: (data: any)');
    authServiceContent = authServiceContent.replace(/verifyOtp: \(data: VerifyOtpData\)/g, 'verifyOtp: (data: any)');
    fs.writeFileSync(authServicePath, authServiceContent);
}

const authContextPath = path.join(__dirname, 'src', 'contexts', 'AuthContext.tsx');
if (fs.existsSync(authContextPath)) {
    let authContextContent = fs.readFileSync(authContextPath, 'utf8');
    authContextContent = authContextContent.replace(/import { createContext, useContext, useState, ReactNode }/g, 'import { createContext, useContext, useState }');
    authContextContent = authContextContent.replace(/import type { ReactNode } from 'react';\n/g, '');
    authContextContent = "import type { ReactNode } from 'react';\n" + authContextContent;
    fs.writeFileSync(authContextPath, authContextContent);
}

console.log('Fixed final TS errors');
