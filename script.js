(() => {
    'use strict';

    const $ = (id) => document.getElementById(id);

    const els = {
        language: $('language'),
        theme: $('theme'),
        customBase: $('customBase'),
        customThemeField: $('customThemeField'),
        editorBgField: $('editorBgField'),
        bgColor: $('bgColor'),
        bgHex: $('bgHex'),
        bgSwatch: $('bgSwatch'),
        bgControlsSolid: $('bgControlsSolid'),
        bgControlsGradient: $('bgControlsGradient'),
        gradColor1: $('gradColor1'),
        gradColor2: $('gradColor2'),
        gradSwatch1: $('gradSwatch1'),
        gradSwatch2: $('gradSwatch2'),
        gradAngle: $('gradAngle'),
        bgToggleBtns: document.querySelectorAll('.bg-toggle__btn[data-mode]'),
        titleColor: $('titleColor'),
        titleHex: $('titleHex'),
        titleSwatch: $('titleSwatch'),
        titleControls: $('titleControls'),
        titleToggleBtns: document.querySelectorAll('.bg-toggle__btn[data-title-mode]'),
        editorBgColor: $('editorBgColor'),
        editorBgHex: $('editorBgHex'),
        editorBgSwatch: $('editorBgSwatch'),
        padding: $('padding'),
        filename: $('filename'),
        exportBtn: $('exportBtn'),
        resetBtn: $('resetBtn'),
        previewFrame: $('previewFrame'),
        window: $('window'),
        windowFilename: $('windowFilename'),
        codeBlock: $('codeBlock'),
        hljsTheme: $('hljs-theme'),
    };

    const THEME_CDN = 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/';

    // Default editor background per theme (used as the starting point when "Custom" is picked).
    const THEME_DEFAULT_BG = {
        'atom-one-dark': '#282c34',
        'github-dark':   '#0d1117',
        'monokai':       '#272822',
        'dracula':       '#282a36',
        'nord':          '#2e3440',
        'vs2015':        '#1e1e1e',
    };

    const SAMPLE_CODE = {
        javascript: `function greet(name) {\n    const message = \`Hello, \${name}!\`;\n    console.log(message);\n    return message;\n}\n\n// Example usage\ngreet("World");`,
        typescript: `function greet(name: string): string {\n    const message: string = \`Hello, \${name}!\`;\n    console.log(message);\n    return message;\n}\n\ngreet("World");`,
        python: `def greet(name):\n    message = f"Hello, {name}!"\n    print(message)\n    return message\n\n# Example usage\ngreet("World")`,
        java: `public class Main {\n    public static String greet(String name) {\n        String message = "Hello, " + name + "!";\n        System.out.println(message);\n        return message;\n    }\n\n    public static void main(String[] args) {\n        greet("World");\n    }\n}`,
        csharp: `using System;\n\nclass Program {\n    static string Greet(string name) {\n        var message = $"Hello, {name}!";\n        Console.WriteLine(message);\n        return message;\n    }\n\n    static void Main() => Greet("World");\n}`,
        cpp: `#include <iostream>\n#include <string>\n\nstd::string greet(const std::string& name) {\n    std::string message = "Hello, " + name + "!";\n    std::cout << message << std::endl;\n    return message;\n}\n\nint main() {\n    greet("World");\n    return 0;\n}`,
        go: `package main\n\nimport "fmt"\n\nfunc greet(name string) string {\n    message := fmt.Sprintf("Hello, %s!", name)\n    fmt.Println(message)\n    return message\n}\n\nfunc main() {\n    greet("World")\n}`,
        rust: `fn greet(name: &str) -> String {\n    let message = format!("Hello, {}!", name);\n    println!("{}", message);\n    message\n}\n\nfn main() {\n    greet("World");\n}`,
        php: `<?php\nfunction greet(string $name): string {\n    $message = "Hello, {$name}!";\n    echo $message;\n    return $message;\n}\n\ngreet("World");`,
        ruby: `def greet(name)\n  message = "Hello, #{name}!"\n  puts message\n  message\nend\n\ngreet("World")`,
        swift: `func greet(_ name: String) -> String {\n    let message = "Hello, \\(name)!"\n    print(message)\n    return message\n}\n\ngreet("World")`,
        kotlin: `fun greet(name: String): String {\n    val message = "Hello, $name!"\n    println(message)\n    return message\n}\n\nfun main() {\n    greet("World")\n}`,
        xml: `<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <title>Hello</title>\n  </head>\n  <body>\n    <h1>Hello, World!</h1>\n  </body>\n</html>`,
        css: `.btn {\n    background: linear-gradient(135deg, #a855f7, #ec4899);\n    color: #fff;\n    padding: 12px 24px;\n    border-radius: 10px;\n    transition: transform 0.15s ease;\n}\n\n.btn:hover {\n    transform: translateY(-2px);\n}`,
        sql: `SELECT users.id, users.name, COUNT(orders.id) AS total_orders\nFROM users\nLEFT JOIN orders ON orders.user_id = users.id\nWHERE users.active = TRUE\nGROUP BY users.id, users.name\nORDER BY total_orders DESC\nLIMIT 10;`,
        bash: `#!/usr/bin/env bash\n\nset -euo pipefail\n\ngreet() {\n  local name="$1"\n  echo "Hello, ${name}!"\n}\n\ngreet "World"`,
        json: `{\n  "name": "code-screenshot",\n  "version": "1.0.0",\n  "scripts": {\n    "dev": "vite",\n    "build": "vite build"\n  }\n}`,
        yaml: `name: ci\non:\n  push:\n    branches: [main]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci\n      - run: npm test`,
    };

    const FILENAME_EXT = {
        javascript: 'js', typescript: 'ts', python: 'py', java: 'java',
        csharp: 'cs', cpp: 'cpp', go: 'go', rust: 'rs', php: 'php',
        ruby: 'rb', swift: 'swift', kotlin: 'kt', xml: 'html', css: 'css',
        sql: 'sql', bash: 'sh', json: 'json', yaml: 'yml',
    };

    const SAMPLE_FILENAME = {
        javascript: 'addItem.js', typescript: 'addItem.ts', python: 'main.py',
        java: 'Main.java', csharp: 'Program.cs', cpp: 'main.cpp', go: 'main.go',
        rust: 'main.rs', php: 'index.php', ruby: 'main.rb', swift: 'main.swift',
        kotlin: 'Main.kt', xml: 'index.html', css: 'styles.css', sql: 'query.sql',
        bash: 'deploy.sh', json: 'package.json', yaml: 'ci.yml',
    };

    let filenameUserEdited = false;
    let codeUserEdited = false;

    // --- Theme handling ---------------------------------------------------------

    function setHljsTheme(themeName) {
        const newHref = `${THEME_CDN}${themeName}.min.css`;
        if (els.hljsTheme.getAttribute('href') === newHref) return;
        els.hljsTheme.setAttribute('href', newHref);
    }

    function applyTheme() {
        const selected = els.theme.value;
        const isCustom = selected === 'custom';
        els.customThemeField.hidden = !isCustom;
        els.editorBgField.hidden = !isCustom;

        const baseTheme = isCustom ? els.customBase.value : selected;
        setHljsTheme(baseTheme);

        if (isCustom) {
            applyEditorBgColor(els.editorBgColor.value);
        } else {
            // Let the loaded stylesheet drive the editor bg.
            els.window.style.backgroundColor = '';
        }
        if (titleMode === 'auto') updateTitleAuto();
    }

    function applyEditorBgColor(color) {
        if (!isValidHex(color)) return;
        els.window.style.backgroundColor = color;
    }

    // --- Background frame -------------------------------------------------------

    function isValidHex(value) {
        return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value);
    }

    function expandHex(hex) {
        if (hex.length === 4) {
            return '#' + hex.slice(1).split('').map(c => c + c).join('');
        }
        return hex.toLowerCase();
    }

    let bgMode = 'solid';
    let titleMode = 'auto';

    function renderBackground() {
        if (bgMode === 'solid') {
            els.previewFrame.style.background = els.bgColor.value;
        } else {
            const c1 = els.gradColor1.value;
            const c2 = els.gradColor2.value;
            const angle = els.gradAngle.value;
            els.previewFrame.style.background = `linear-gradient(${angle}deg, ${c1}, ${c2})`;
        }
        if (titleMode === 'auto') updateTitleAuto();
    }

    // --- Color math -------------------------------------------------------------

    function hexToRgb(hex) {
        return [
            parseInt(hex.slice(1, 3), 16),
            parseInt(hex.slice(3, 5), 16),
            parseInt(hex.slice(5, 7), 16),
        ];
    }

    function rgbToHsl(r, g, b) {
        r /= 255; g /= 255; b /= 255;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s;
        const l = (max + min) / 2;
        if (max === min) {
            h = 0; s = 0;
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h *= 60;
        }
        return [h, s * 100, l * 100];
    }

    function hslToHex(h, s, l) {
        s /= 100; l /= 100;
        const k = (n) => (n + h / 30) % 12;
        const a = s * Math.min(l, 1 - l);
        const f = (n) => {
            const v = l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
            return Math.round(v * 255).toString(16).padStart(2, '0');
        };
        return `#${f(0)}${f(8)}${f(4)}`;
    }

    function mixHex(c1, c2) {
        const [r1, g1, b1] = hexToRgb(c1);
        const [r2, g2, b2] = hexToRgb(c2);
        return '#' + [(r1 + r2) / 2, (g1 + g2) / 2, (b1 + b2) / 2]
            .map((x) => Math.round(x).toString(16).padStart(2, '0'))
            .join('');
    }

    // Complementary hue of `frameHex`, with lightness chosen so the result is
    // readable when painted on `surfaceHex` (the window/editor background).
    function complementaryOnSurface(frameHex, surfaceHex) {
        const [fr, fg, fb] = hexToRgb(frameHex);
        const [fh, fs] = rgbToHsl(fr, fg, fb);
        const newH = (fh + 180) % 360;
        const newS = Math.max(fs, 45);
        const [sr, sg, sb] = hexToRgb(surfaceHex);
        const [, , surfaceL] = rgbToHsl(sr, sg, sb);
        const newL = surfaceL < 50 ? 78 : 22;
        return hslToHex(newH, newS, newL);
    }

    function getBgReferenceColor() {
        if (bgMode === 'solid') return els.bgColor.value;
        return mixHex(els.gradColor1.value, els.gradColor2.value);
    }

    function getWindowBgColor() {
        if (els.theme.value === 'custom') return els.editorBgColor.value;
        return THEME_DEFAULT_BG[els.theme.value] || '#282c34';
    }

    // --- Title color ------------------------------------------------------------

    function applyTitleColor(color) {
        els.windowFilename.style.color = color;
        els.titleSwatch.style.background = color;
    }

    function updateTitleAuto() {
        const c = els.theme.value === 'custom'
            ? complementaryOnSurface(getBgReferenceColor(), getWindowBgColor())
            : '#ffffff';
        els.titleColor.value = c;
        els.titleHex.value = c;
        applyTitleColor(c);
    }

    function setTitleMode(mode) {
        if (mode !== 'auto' && mode !== 'manual') return;
        titleMode = mode;
        const disabled = mode === 'auto';
        els.titleColor.disabled = disabled;
        els.titleHex.disabled = disabled;
        els.titleColor.closest('.color-swatch').classList.toggle('is-disabled', disabled);
        els.titleToggleBtns.forEach((btn) => {
            const active = btn.dataset.titleMode === mode;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-selected', String(active));
        });
        if (mode === 'auto') updateTitleAuto();
    }

    function syncTitleFromPicker() {
        const v = els.titleColor.value;
        els.titleHex.value = v;
        applyTitleColor(v);
    }

    function syncTitleFromHex() {
        let v = els.titleHex.value.trim();
        if (!v.startsWith('#')) v = '#' + v;
        if (!isValidHex(v)) return;
        v = expandHex(v);
        els.titleColor.value = v;
        els.titleHex.value = v;
        applyTitleColor(v);
    }

    function setBgMode(mode) {
        if (mode !== 'solid' && mode !== 'gradient') return;
        bgMode = mode;
        els.bgControlsSolid.hidden = mode !== 'solid';
        els.bgControlsGradient.hidden = mode !== 'gradient';
        els.bgToggleBtns.forEach(btn => {
            const active = btn.dataset.mode === mode;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-selected', String(active));
        });
        renderBackground();
    }

    function syncBgFromPicker() {
        const v = els.bgColor.value;
        els.bgHex.value = v;
        els.bgSwatch.style.background = v;
        renderBackground();
    }

    function syncBgFromHex() {
        let v = els.bgHex.value.trim();
        if (!v.startsWith('#')) v = '#' + v;
        if (!isValidHex(v)) return;
        v = expandHex(v);
        els.bgColor.value = v;
        els.bgHex.value = v;
        els.bgSwatch.style.background = v;
        renderBackground();
    }

    function syncGradFromPicker(idx) {
        const picker = idx === 1 ? els.gradColor1 : els.gradColor2;
        const swatch = idx === 1 ? els.gradSwatch1 : els.gradSwatch2;
        swatch.style.background = picker.value;
        renderBackground();
    }

    function syncEditorBgFromPicker() {
        const v = els.editorBgColor.value;
        els.editorBgHex.value = v;
        els.editorBgSwatch.style.background = v;
        applyEditorBgColor(v);
        if (titleMode === 'auto') updateTitleAuto();
    }

    function syncEditorBgFromHex() {
        let v = els.editorBgHex.value.trim();
        if (!v.startsWith('#')) v = '#' + v;
        if (!isValidHex(v)) return;
        v = expandHex(v);
        els.editorBgColor.value = v;
        els.editorBgHex.value = v;
        els.editorBgSwatch.style.background = v;
        applyEditorBgColor(v);
        if (titleMode === 'auto') updateTitleAuto();
    }

    // --- Language + code rendering ---------------------------------------------

    function getCaretOffset(root) {
        const sel = window.getSelection();
        if (!sel || sel.rangeCount === 0) return null;
        const range = sel.getRangeAt(0);
        if (!root.contains(range.startContainer)) return null;
        const pre = range.cloneRange();
        pre.selectNodeContents(root);
        pre.setEnd(range.startContainer, range.startOffset);
        return pre.toString().length;
    }

    function setCaretOffset(root, offset) {
        if (offset == null) return;
        const sel = window.getSelection();
        if (!sel) return;
        const range = document.createRange();
        let remaining = offset;
        let placed = false;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
        let node;
        while ((node = walker.nextNode())) {
            const len = node.nodeValue.length;
            if (remaining <= len) {
                range.setStart(node, remaining);
                range.collapse(true);
                placed = true;
                break;
            }
            remaining -= len;
        }
        if (!placed) {
            range.selectNodeContents(root);
            range.collapse(false);
        }
        sel.removeAllRanges();
        sel.addRange(range);
    }

    function highlightCode() {
        const isFocused = document.activeElement === els.codeBlock;
        const caret = isFocused ? getCaretOffset(els.codeBlock) : null;
        const code = els.codeBlock.innerText;
        const lang = els.language.value;
        els.codeBlock.className = `language-${lang}`;
        delete els.codeBlock.dataset.highlighted;
        els.codeBlock.textContent = code;
        window.hljs.highlightElement(els.codeBlock);
        if (caret != null) setCaretOffset(els.codeBlock, caret);
    }

    // --- Undo / Redo ------------------------------------------------------------
    // The native browser history is destroyed every time highlightCode rewrites
    // the DOM. We keep our own stacks of {text, caret} snapshots.

    const UNDO_LIMIT = 200;
    const COALESCE_MS = 500;
    const undoStack = [];
    const redoStack = [];
    let lastInputType = null;
    let lastInputTime = 0;

    function snapshot() {
        return {
            text: els.codeBlock.innerText,
            caret: getCaretOffset(els.codeBlock),
        };
    }

    function pushUndoSnapshot(snap) {
        undoStack.push(snap);
        if (undoStack.length > UNDO_LIMIT) undoStack.shift();
    }

    function restoreSnapshot(snap) {
        clearTimeout(onCodeInput._t);
        const lang = els.language.value;
        els.codeBlock.className = `language-${lang}`;
        delete els.codeBlock.dataset.highlighted;
        els.codeBlock.textContent = snap.text;
        window.hljs.highlightElement(els.codeBlock);
        els.codeBlock.focus();
        setCaretOffset(els.codeBlock, snap.caret);
    }

    function undo() {
        if (undoStack.length === 0) return;
        const current = snapshot();
        const prev = undoStack.pop();
        redoStack.push(current);
        restoreSnapshot(prev);
        lastInputType = null;
    }

    function redo() {
        if (redoStack.length === 0) return;
        const current = snapshot();
        const next = redoStack.pop();
        pushUndoSnapshot(current);
        restoreSnapshot(next);
        lastInputType = null;
    }

    function onCodeBeforeInput(e) {
        codeUserEdited = true;
        const now = performance.now();
        const sameBatch = lastInputType === e.inputType
            && (now - lastInputTime < COALESCE_MS);
        if (!sameBatch) {
            pushUndoSnapshot(snapshot());
            redoStack.length = 0;
        }
        lastInputType = e.inputType;
        lastInputTime = now;
    }

    function onCodeKeydown(e) {
        if (e.key === 'Tab') {
            e.preventDefault();
            // execCommand still fires beforeinput, so the undo stack picks it up.
            document.execCommand('insertText', false, '\t');
            return;
        }
        const meta = e.metaKey || e.ctrlKey;
        if (!meta) return;
        const key = e.key.toLowerCase();
        if (key === 'z' && !e.shiftKey) {
            e.preventDefault();
            undo();
        } else if ((key === 'z' && e.shiftKey) || key === 'y') {
            e.preventDefault();
            redo();
        }
    }

    function setSampleForLanguage(lang) {
        if (!codeUserEdited) {
            els.codeBlock.textContent = SAMPLE_CODE[lang] || SAMPLE_CODE.javascript;
            // Sample swap replaces the buffer — undo history for the old sample
            // would resurrect alien code.
            undoStack.length = 0;
            redoStack.length = 0;
            lastInputType = null;
        }
        if (!filenameUserEdited) {
            const fname = SAMPLE_FILENAME[lang] || `snippet.${FILENAME_EXT[lang] || 'txt'}`;
            els.filename.value = fname;
            els.windowFilename.textContent = fname;
        }
        highlightCode();
    }

    function onLanguageChange() {
        setSampleForLanguage(els.language.value);
    }

    function onCodeInput() {
        // Debounce highlight to avoid clobbering selection on every keystroke.
        clearTimeout(onCodeInput._t);
        onCodeInput._t = setTimeout(highlightCode, 350);
    }

    // --- Padding + filename -----------------------------------------------------

    function onPaddingChange() {
        els.previewFrame.dataset.padding = els.padding.value;
    }

    function onFilenameChange() {
        filenameUserEdited = true;
        els.windowFilename.textContent = els.filename.value || ' ';
    }

    // --- Export -----------------------------------------------------------------

    async function exportPng() {
        const node = els.previewFrame;
        const btn = els.exportBtn;
        const original = btn.innerHTML;
        btn.disabled = true;
        btn.textContent = 'Exporting…';

        try {
            const canvas = await window.html2canvas(node, {
                backgroundColor: null,
                scale: 2,
                useCORS: true,
                logging: false,
            });
            const url = canvas.toDataURL('image/png');
            const a = document.createElement('a');
            const base = (els.filename.value || 'code').replace(/\.[^.]+$/, '');
            a.href = url;
            a.download = `${base}.png`;
            document.body.appendChild(a);
            a.click();
            a.remove();
        } catch (err) {
            console.error('Export failed', err);
            alert('Export failed — see the console for details.');
        } finally {
            btn.disabled = false;
            btn.innerHTML = original;
        }
    }

    // --- Reset ------------------------------------------------------------------

    const DEFAULTS = {
        language: 'javascript',
        theme: 'atom-one-dark',
        customBase: 'atom-one-dark',
        bgMode: 'solid',
        bg: '#74a7fe',
        gradColor1: '#74a7fe',
        gradColor2: '#ec4899',
        gradAngle: '135',
        editorBg: '#282c34',
        titleMode: 'auto',
        padding: 'medium',
        filename: 'addItem.js',
    };

    function resetToDefaults() {
        els.theme.value = DEFAULTS.theme;
        els.customBase.value = DEFAULTS.customBase;

        els.bgColor.value = DEFAULTS.bg;
        els.bgHex.value = DEFAULTS.bg;
        els.bgSwatch.style.background = DEFAULTS.bg;

        els.gradColor1.value = DEFAULTS.gradColor1;
        els.gradColor2.value = DEFAULTS.gradColor2;
        els.gradSwatch1.style.background = DEFAULTS.gradColor1;
        els.gradSwatch2.style.background = DEFAULTS.gradColor2;
        els.gradAngle.value = DEFAULTS.gradAngle;

        setBgMode(DEFAULTS.bgMode);
        setTitleMode(DEFAULTS.titleMode);

        els.editorBgColor.value = DEFAULTS.editorBg;
        els.editorBgHex.value = DEFAULTS.editorBg;
        els.editorBgSwatch.style.background = DEFAULTS.editorBg;

        els.padding.value = DEFAULTS.padding;
        els.previewFrame.dataset.padding = DEFAULTS.padding;

        applyTheme();
    }

    // --- Init -------------------------------------------------------------------

    function init() {
        // Background — solid
        els.bgColor.addEventListener('input', syncBgFromPicker);
        els.bgHex.addEventListener('input', syncBgFromHex);
        els.bgHex.addEventListener('blur', syncBgFromHex);
        els.bgSwatch.style.background = els.bgColor.value;

        // Background — gradient
        els.gradColor1.addEventListener('input', () => syncGradFromPicker(1));
        els.gradColor2.addEventListener('input', () => syncGradFromPicker(2));
        els.gradAngle.addEventListener('change', renderBackground);
        els.gradSwatch1.style.background = els.gradColor1.value;
        els.gradSwatch2.style.background = els.gradColor2.value;

        // Background mode toggle
        els.bgToggleBtns.forEach(btn => {
            btn.addEventListener('click', () => setBgMode(btn.dataset.mode));
        });
        setBgMode('solid');

        // Title color
        els.titleColor.addEventListener('input', syncTitleFromPicker);
        els.titleHex.addEventListener('input', syncTitleFromHex);
        els.titleHex.addEventListener('blur', syncTitleFromHex);
        els.titleToggleBtns.forEach(btn => {
            btn.addEventListener('click', () => setTitleMode(btn.dataset.titleMode));
        });
        setTitleMode('auto');

        els.editorBgColor.addEventListener('input', syncEditorBgFromPicker);
        els.editorBgHex.addEventListener('input', syncEditorBgFromHex);
        els.editorBgHex.addEventListener('blur', syncEditorBgFromHex);
        els.editorBgSwatch.style.background = els.editorBgColor.value;

        // Theme
        els.theme.addEventListener('change', () => {
            // When switching INTO custom, seed editor bg with the current base's default.
            if (els.theme.value === 'custom') {
                const defaultBg = THEME_DEFAULT_BG[els.customBase.value] || '#282c34';
                els.editorBgColor.value = defaultBg;
                els.editorBgHex.value = defaultBg;
                els.editorBgSwatch.style.background = defaultBg;
            }
            applyTheme();
        });
        els.customBase.addEventListener('change', () => {
            const defaultBg = THEME_DEFAULT_BG[els.customBase.value] || '#282c34';
            els.editorBgColor.value = defaultBg;
            els.editorBgHex.value = defaultBg;
            els.editorBgSwatch.style.background = defaultBg;
            applyTheme();
        });

        // Language
        els.language.addEventListener('change', onLanguageChange);

        // Code editing
        els.codeBlock.addEventListener('beforeinput', onCodeBeforeInput);
        els.codeBlock.addEventListener('input', onCodeInput);
        els.codeBlock.addEventListener('keydown', onCodeKeydown);

        // Padding
        els.padding.addEventListener('change', onPaddingChange);
        els.previewFrame.dataset.padding = els.padding.value;

        // Filename
        els.filename.addEventListener('input', onFilenameChange);

        // Export
        els.exportBtn.addEventListener('click', exportPng);

        // Reset
        els.resetBtn.addEventListener('click', resetToDefaults);

        // Initial render
        applyTheme();
        highlightCode();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
