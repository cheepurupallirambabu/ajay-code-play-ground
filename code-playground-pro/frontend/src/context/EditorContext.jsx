import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const EditorContext = createContext();

export const EditorProvider = ({ children }) => {
    const [html, setHtml] = useLocalStorage('html', '<h1>Hello World</h1>');
    const [css, setCss] = useLocalStorage('css', 'h1 { color: #8b5cf6; }');
    const [js, setJs] = useLocalStorage('js', 'console.log("Welcome to Code Playground Pro!");');
    const [output, setOutput] = useState('');
    const [libraries, setLibraries] = useState([]);
    const [title, setTitle] = useState('Untitled Pen');

    const updateOutput = useCallback(() => {
        const scriptTags = libraries.filter(lib => lib.url.endsWith('.js'))
            .map(lib => `<script src="${lib.url}"></script>`).join('\n');
        const styleTags = libraries.filter(lib => lib.url.endsWith('.css'))
            .map(lib => `<link rel="stylesheet" href="${lib.url}">`).join('\n');

        const combinedOutput = `
            <html>
                <head>
                    <style>${css}</style>
                    ${styleTags}
                </head>
                <body>
                    ${html}
                    ${scriptTags}
                    <script>
                        // Catch console.log
                        const originalLog = console.log;
                        console.log = (...args) => {
                            window.parent.postMessage({ type: 'log', content: args }, '*');
                            originalLog(...args);
                        };
                        try {
                            ${js}
                        } catch (err) {
                            window.parent.postMessage({ type: 'error', content: err.message }, '*');
                        }
                    </script>
                </body>
            </html>
        `;
        setOutput(combinedOutput);
    }, [html, css, js, libraries]);

    // Debounce output update
    useEffect(() => {
        const timeout = setTimeout(updateOutput, 500);
        return () => clearTimeout(timeout);
    }, [updateOutput]);

    return (
        <EditorContext.Provider value={{ 
            html, setHtml, 
            css, setCss, 
            js, setJs, 
            output, 
            libraries, setLibraries,
            title, setTitle 
        }}>
            {children}
        </EditorContext.Provider>
    );
};

export const useEditor = () => useContext(EditorContext);
