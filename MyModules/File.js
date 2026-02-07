const fs = require("fs");
const path = require("path");


const SYSTEM_ENTITIES = new Set([
    "node_modules",
    ".git",
    ".idea",
    ".vscode",
    ".DS_Store",
    "package.json",
    "package-lock.json",
    "yarn.lock",
    "pnpm-lock.yaml",
    ".env",
    ".env.local",
    ".env.production",
    ".env.development",
    ".env.domain",
]);

const VALID_EXTENSIONS = [".txt", ".json", ".rtf"];


function getRootDir() {
    return process.cwd();
}

function normalizeProjectPath(relativePath) {
    const root = getRootDir();
    const fullPath = path.resolve(root, relativePath);

    if (!fullPath.startsWith(root)) {
        throw new Error("Доступ за пределы проекта запрещён");
    }

    return fullPath;
}

function isSystemObject(absolutePath) {
    const relative = path.relative(getRootDir(), absolutePath);
    return relative
        .split(path.sep)
        .some(part => SYSTEM_ENTITIES.has(part));
}

function isExtensionAllowed(filePath) {
    return VALID_EXTENSIONS.includes(
        path.extname(filePath).toLowerCase()
    );
}

function sanitizeText(text) {
    return String(text)
        .replace(/[0-9]/g, "")
        .toLowerCase();
}


function saveFileSync(relativePath, data) {
    const full = normalizeProjectPath(relativePath);

    if (!isExtensionAllowed(full)) {
        throw new Error("Тип файла не поддерживается");
    }

    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, data, "utf8");
}

function loadFileSync(relativePath) {
    const full = normalizeProjectPath(relativePath);

    if (!isExtensionAllowed(full)) {
        throw new Error("Тип файла не поддерживается");
    }

    return fs.readFileSync(full, "utf8");
}

function overwriteFileSync(relativePath, data) {
    saveFileSync(relativePath, data);
}

function eraseFileSync(relativePath) {
    const full = normalizeProjectPath(relativePath);

    if (!isExtensionAllowed(full)) {
        throw new Error("Тип файла не поддерживается");
    }

    fs.writeFileSync(full, "", "utf8");
}

function removeNoiseSync(relativePath) {
    const full = normalizeProjectPath(relativePath);

    if (!isExtensionAllowed(full)) {
        throw new Error("Тип файла не поддерживается");
    }

    const content = fs.readFileSync(full, "utf8");
    fs.writeFileSync(full, sanitizeText(content), "utf8");
}

function duplicateFileSync(fromRelative, toRelative) {
    const source = normalizeProjectPath(fromRelative);
    const target = normalizeProjectPath(toRelative);

    if (!isExtensionAllowed(source) || !isExtensionAllowed(target)) {
        throw new Error("Тип файла не поддерживается");
    }

    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(source, target);
}


function makeDirSync(relativeDir) {
    const full = normalizeProjectPath(relativeDir);
    if (!fs.existsSync(full)) fs.mkdirSync(full, { recursive: true });
}

function deleteDirSync(relativeDir) {
    const full = normalizeProjectPath(relativeDir);
    if (fs.existsSync(full)) fs.rmSync(full, { recursive: true, force: true });
}

function scanProjectSync() {
    const collected = [];

    function traverse(dir) {
        const entries = fs.readdirSync(dir, { withFileTypes: true });

        for (const entry of entries) {
            const current = path.join(dir, entry.name);

            if (isSystemObject(current)) continue;

            if (entry.isDirectory()) {
                traverse(current);
            } else {
                collected.push(current);
            }
        }
    }

    traverse(getRootDir());
    return collected;
}

function cleanProjectSync() {
    function traverse(dir) {
        const entries = fs.readdirSync(dir, { withFileTypes: true });

        for (const entry of entries) {
            const current = path.join(dir, entry.name);

            if (isSystemObject(current)) continue;

            if (entry.isDirectory()) {
                traverse(current);
                fs.rmSync(current, { recursive: true, force: true });
            } else {
                fs.unlinkSync(current);
            }
        }
    }

    traverse(getRootDir());
}


module.exports = {
    saveFileSync,
    loadFileSync,
    overwriteFileSync,
    eraseFileSync,
    removeNoiseSync,
    duplicateFileSync,

    makeDirSync,
    deleteDirSync,

    scanProjectSync,
    cleanProjectSync
};