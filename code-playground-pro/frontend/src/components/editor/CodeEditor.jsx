import React from 'react';
import Editor from '@monaco-editor/react';

const CodeEditor = ({ language, value, onChange, theme = 'vs-dark' }) => {
    return (
        <div className="h-full w-full overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-4 py-2 bg-black/40 border-b border-white/5">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{language}</span>
            </div>
            <div className="flex-1">
                <Editor
                    height="100%"
                    language={language === 'js' ? 'javascript' : language}
                    value={value}
                    theme={theme}
                    onChange={onChange}
                    options={{
                        minimap: { enabled: false },
                        fontSize: 14,
                        fontFamily: "'Fira Code', monospace",
                        fontLigatures: true,
                        scrollBeyondLastLine: false,
                        automaticLayout: true,
                        padding: { top: 16 },
                        lineNumbers: 'on',
                        roundedSelection: true,
                        cursorStyle: 'line',
                        cursorBlinking: 'smooth',
                        formatOnPaste: true,
                        autoClosingBrackets: 'always',
                        autoClosingQuotes: 'always',
                    }}
                />
            </div>
        </div>
    );
};

export default CodeEditor;
