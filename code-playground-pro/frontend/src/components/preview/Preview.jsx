import React, { useEffect, useState } from 'react';
import { Terminal, Maximize2, RotateCcw } from 'lucide-react';

const Preview = ({ srcDoc }) => {
    const [logs, setLogs] = useState([]);
    const [showConsole, setShowConsole] = useState(false);

    useEffect(() => {
        const handleMessage = (event) => {
            if (event.data.type === 'log') {
                setLogs(prev => [...prev, { type: 'log', content: event.data.content }]);
            } else if (event.data.type === 'error') {
                setLogs(prev => [...prev, { type: 'error', content: event.data.content }]);
            }
        };

        window.addEventListener('message', handleMessage);
        return () => window.removeEventListener('message', handleMessage);
    }, []);

    const clearConsole = () => setLogs([]);

    return (
        <div className="h-full w-full flex flex-col bg-white relative">
            <div className="flex items-center justify-between px-4 py-2 bg-black/5 border-b border-black/5 z-10">
                <span className="text-xs font-semibold uppercase tracking-wider text-black/40">Result</span>
                <div className="flex items-center gap-2">
                    <button 
                        onClick={() => setShowConsole(!showConsole)}
                        className={`p-1 rounded transition-colors ${showConsole ? 'bg-primary/10 text-primary' : 'hover:bg-black/5 text-black/40'}`}
                        title="Toggle Console"
                    >
                        <Terminal className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-black/5 text-black/40 rounded transition-colors">
                        <RotateCcw className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <iframe
                title="preview"
                srcDoc={srcDoc}
                sandbox="allow-scripts"
                className="flex-1 w-full border-none"
            />

            {showConsole && (
                <div className="absolute bottom-0 left-0 right-0 h-1/3 glass border-t border-white/10 flex flex-col z-20">
                    <div className="flex items-center justify-between px-4 py-2 bg-black/40 border-b border-white/5">
                        <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Console</span>
                        <button onClick={clearConsole} className="text-[10px] text-muted-foreground hover:text-white transition-colors">CLEAR</button>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 font-mono text-sm space-y-2">
                        {logs.length === 0 && <span className="text-muted-foreground italic">No console output...</span>}
                        {logs.map((log, i) => (
                            <div key={i} className={`flex gap-3 ${log.type === 'error' ? 'text-red-400' : 'text-blue-300'}`}>
                                <span className="text-muted-foreground opacity-50">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                                <span>{Array.isArray(log.content) ? log.content.join(' ') : log.content}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Preview;
