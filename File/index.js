const fs = require('fs');
const path = require('path');

function writeFile(filePath, data) {
    if (!/\.(txt|json|rtf)$/i.test(filePath)) {
        throw new Error('Неверное расширение файла');
    }
    fs.writeFileSync(filePath, data, 'utf8');
}

function readFile(filePath) {
    return fs.readFileSync(filePath, 'utf8');
}

function replaceFileContent(filePath, data) {
    writeFile(filePath, data);
}

function clearFile(filePath) {
    writeFile(filePath, '');
}

function cleanFile(filePath) {
    let content = readFile(filePath);
    content = content.replace(/[0-9]/g, '').toLowerCase();
    writeFile(filePath, content);
}

function copyFile(srcPath, destPath) {
    if (!/\.(txt|json|rtf)$/i.test(srcPath) || !/\.(txt|json|rtf)$/i.test(destPath)) {
        throw new Error('Неверное расширение файла');
    }
    const data = readFile(srcPath);
    writeFile(destPath, data);
}

function createFolder(folderPath) {
    if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath, { recursive: true });
    }
}

function deleteFolder(folderPath) {
    if (fs.existsSync(folderPath)) {
        fs.rmSync(folderPath, { recursive: true, force: true });
    }
}

function getAllFiles(dir = process.cwd(), fileList = []) {
    const files = fs.readdirSync(dir, { withFileTypes: true });
    for (const file of files) {
        if (['node_modules', '.git'].includes(file.name)) continue;
        const fullPath = path.join(dir, file.name);
        if (file.isDirectory()) {
            getAllFiles(fullPath, fileList);
        } else {
            fileList.push(fullPath);
        }
    }
    return fileList;
}

function clearProject(dir = process.cwd()) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
        if (['node_modules', '.git'].includes(entry.name)) continue;
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            fs.rmSync(fullPath, { recursive: true, force: true });
        } else {
            fs.unlinkSync(fullPath);
        }
    }
}