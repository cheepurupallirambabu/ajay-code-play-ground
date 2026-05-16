import React, { useState } from 'react';
import { Save, Share2, Plus, Download, Settings, LayoutGrid, SplitSquareVertical } from 'lucide-react';
import { useEditor } from '../context/EditorContext';
import CodeEditor from '../components/editor/CodeEditor';
import Preview from '../components/preview/Preview';
import { toast } from 'react-hot-toast';
import API from '../api/axios';

const EditorPage = () => {
    const { html, setHtml, css, setCss, js, setJs, output, title, setTitle, libraries } = useEditor();
    const [layout, setLayout] = useState('grid'); // grid, vertical
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        setSaving(true);
        try {
            await API.post('/pens', { title, html, css, js, libraries });
            toast.success('Pen saved to cloud!');
        } catch (error) {
            toast.error('Failed to save pen');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="h-[calc(100vh-64px)] flex flex-col overflow-hidden bg-background">
            {/* Toolbar */}
            <div className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-black/20">
                <div className="flex items-center gap-4 flex-1">
                    <input 
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)}
                        className="bg-transparent text-lg font-bold focus:outline-none border-b border-transparent focus:border-primary/50 transition-all min-w-[200px]"
                    />
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-muted-foreground uppercase font-bold tracking-widest">Autosaved</span>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50">
                        <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save'}
                    </button>
                    <button className="p-2 hover:bg-white/5 rounded-lg text-muted-foreground transition-colors" title="Settings">
                        <Settings className="w-5 h-5" />
                    </button>
                    <div className="h-6 w-[1px] bg-white/10 mx-1" />
                    <button 
                        onClick={() => setLayout(layout === 'grid' ? 'vertical' : 'grid')}
                        className="p-2 hover:bg-white/5 rounded-lg text-muted-foreground transition-colors"
                    >
                        {layout === 'grid' ? <SplitSquareVertical className="w-5 h-5" /> : <LayoutGrid className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Main Workspace */}
            <div className={`flex-1 overflow-hidden p-2 gap-2 ${layout === 'grid' ? 'grid grid-cols-2 grid-rows-2' : 'flex flex-col md:flex-row'}`}>
                <div className="glass rounded-xl overflow-hidden shadow-2xl">
                    <CodeEditor language="html" value={html} onChange={setHtml} />
                </div>
                <div className="glass rounded-xl overflow-hidden shadow-2xl">
                    <CodeEditor language="css" value={css} onChange={setCss} />
                </div>
                <div className="glass rounded-xl overflow-hidden shadow-2xl">
                    <CodeEditor language="js" value={js} onChange={setJs} />
                </div>
                <div className="rounded-xl overflow-hidden shadow-2xl bg-white">
                    <Preview srcDoc={output} />
                </div>
            </div>
        </div>
    );
};

export default EditorPage;
