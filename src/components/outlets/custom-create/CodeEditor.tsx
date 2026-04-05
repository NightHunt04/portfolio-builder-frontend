import React, { useState } from 'react';
import Editor from 'react-simple-code-editor';
import { highlight, languages } from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-markup';
import 'prismjs/themes/prism-tomorrow.css';
import { 
  Folder, 
  FolderOpen, 
  FileText, 
  ChevronRight, 
  ChevronDown,
  Copy,
  Download,
  LoaderCircle,
} from 'lucide-react';
import { usePortfolioContext } from '@/context/PortfolioContext';
import { AnimatedShinyText } from '@/components/magicui/animated-shiny-text';

interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  extension?: string;
  content?: string;
  children?: FileItem[];
}

const FileExplorer: React.FC<{
  files: FileItem[];
  onFileSelect: (file: FileItem) => void;
  selectedFileId: string | null;
  expandedFolders: Set<string>;
  onToggleFolder: (folderId: string) => void;
  level?: number;
}> = ({ files, onFileSelect, selectedFileId, expandedFolders, onToggleFolder, level = 0 }) => {
  const getFileIcon = (file: FileItem) => {
    if (file.type === 'folder') {
      return expandedFolders.has(file.id) ? (
        <FolderOpen className="w-4 h-4 text-blue-400" />
      ) : (
        <Folder className="w-4 h-4 text-blue-400" />
      );
    }

    const iconColor = {
      html: 'text-orange-400',
      css: 'text-blue-400',
      js: 'text-yellow-400',
    }[file.extension || ''] || 'text-neutral-400';

    return <FileText className={`w-4 h-4 ${iconColor}`} />;
  };

  return (
    <div className="text-sm">
      {files && files.map((file) => (
        <div key={file.id}>
          <div
            className={`flex items-center gap-2 py-1.5 px-2 hover:bg-neutral-800 cursor-pointer rounded transition-colors ${
              selectedFileId === file.id ? 'bg-neutral-800 text-white' : 'text-neutral-400'
            }`}

            style={{ paddingLeft: `${(level * 16) + 8}px` }}
            onClick={() => {
              if (file.type === 'folder') {
                onToggleFolder(file.id);
              } else {
                onFileSelect(file);
              }
            }}
          >
            {file.type === 'folder' && (
              <span className="w-4 flex justify-center">
                {expandedFolders.has(file.id) ? (
                  <ChevronDown className="w-3 h-3 text-white" />
                ) : (
                  <ChevronRight className="w-3 h-3 text-white" />
                )}
              </span>
            )}
            {getFileIcon(file)}
            <span className="truncate">{file.name}</span>
          </div>
          {file.type === 'folder' && expandedFolders.has(file.id) && file.children && (
            <FileExplorer
              files={file.children}
              onFileSelect={onFileSelect}
              selectedFileId={selectedFileId}
              expandedFolders={expandedFolders}
              onToggleFolder={onToggleFolder}
              level={level + 1}
            />
          )}
        </div>
      ))}
    </div>
  );
};

const CodeEditor: React.FC<{ setIsCodeChanged: React.Dispatch<React.SetStateAction<boolean>> }> = ({ setIsCodeChanged }) => {
    const context = usePortfolioContext()
//   const [files, setFiles] = useState<FileItem[]>(context?.currentEditorFiles || []);
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(context?.currentEditorFiles?.[0] || null);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['1']));

  const handleFileSelect = (file: FileItem) => {
    setSelectedFile(file);
  };

  const handleToggleFolder = (folderId: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderId)) {
      newExpanded.delete(folderId);
    } else {
      newExpanded.add(folderId);
    }
    setExpandedFolders(newExpanded);
  };

  const handleCodeChange = (code: string) => {
    if (!selectedFile) return;

    // Update the file content
    const updateFileContent = (items: FileItem[]): FileItem[] => {
      return items.map(item => {
        if (item.id === selectedFile.id) {
            const changed = context?.currentEditorFiles?.map(file => 
                file.id === selectedFile.id ? { ...file, content: code } : file) || []
            context?.setCurrentEditorFiles(changed)
            const editorHtml = changed.find(file => file.extension === 'html')?.content
            const editorCss = changed.find(file => file.extension === 'css')?.content
            const editorJs = changed.find(file => file.extension === 'js')?.content

            if (editorHtml != context?.currentCodeBase?.html || editorCss != context?.currentCodeBase?.css || editorJs != context?.currentCodeBase?.js)
                setIsCodeChanged(true)
            else setIsCodeChanged(false)
            
            // if (changed.every(file => file.content !== context?.currentFiles?.find(file => file.id === file.id)?.content)) 
            //     setIsCodeChanged(true)
            // else setIsCodeChanged(false)
          return { ...item, content: code };
        }
        if (item.children) {
            context?.setCurrentEditorFiles(
                context?.currentEditorFiles?.map(file => 
                    file.id === selectedFile.id ? { ...file, children: updateFileContent(item.children || []) } : file) || []
                )
          return { ...item, children: updateFileContent(item.children || []) };
        }
        return item
      });
    };

    const updatedFiles = updateFileContent(context?.currentEditorFiles || []);
    context?.setCurrentEditorFiles(updatedFiles);
    setSelectedFile({ ...selectedFile, content: code });
  };

  const getLanguageFromExtension = (extension?: string) => {
    const langMap = {
      html: 'HTML',
      css: 'CSS',
      js: 'JavaScript',
    };
    return langMap[extension as keyof typeof langMap] || 'Text';
  };

  const getPrismLanguage = (extension?: string) => {
    const langMap = {
      html: languages.markup,
      css: languages.css,
      js: languages.javascript,
    };
    return langMap[extension as keyof typeof langMap] || languages.javascript;
  };

  const copyToClipboard = async () => {
    if (selectedFile?.content) {
      try {
        await navigator.clipboard.writeText(selectedFile.content);
      } catch (err) {
        console.error('Failed to copy code:', err);
      }
    }
  };

  const downloadFile = () => {
    if (selectedFile?.content && selectedFile?.name) {
      const blob = new Blob([selectedFile.content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = selectedFile.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="flex relative overflow-hidden flex-col h-[86.5vh] px-3 pb-3 w-[60vw]">
      {context?.aiResponseLoader && (
        <div className="absolute w-full h-full flex gap-1 overflow-hidden items-center justify-center z-30 backdrop-blur-xs rounded-md bg-neutral-900/10">
          <AnimatedShinyText className="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400">
            <span className="flex items-center gap-1 font-medium text-sm">
              <LoaderCircle className="animate-spin w-4 h-4" strokeWidth={3} /> Creating your code
            </span>
          </AnimatedShinyText>
        </div>
      )}      
      <div className="flex h-full bg-neutral-900 rounded-lg overflow-hidden shadow-2xl border dark:border-neutral-800 border-neutral-700">
        {/* File Explorer */}
        <div className="w-[20%] bg-neutral-900 border-r border-neutral-800 flex flex-col">
          <div className="p-4 border-b border-neutral-800">
            <h3 className="text-white font-semibold text-sm flex items-center gap-2">
              <Folder className="w-4 h-4 text-neutral-400" />
              Explorer
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            <FileExplorer
              files={context?.currentFiles!}
              onFileSelect={handleFileSelect}
              selectedFileId={selectedFile?.id || null}
              expandedFolders={expandedFolders}
              onToggleFolder={handleToggleFolder}
            />
          </div>
        </div>

        {/* Code Editor */}
        <div className="flex-1 flex flex-col">
          {selectedFile ? (
            <>
              {/* Editor Header */}
              <div className="bg-neutral-900 border-b dark:border-neutral-800 border-neutral-700 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <FileText className={`w-4 h-4 ${
                      {
                        html: 'text-orange-400',
                        css: 'text-blue-400',
                        js: 'text-yellow-400',
                      }[selectedFile.extension || ''] || 'text-gray-400'
                    }`} />
                    <span className="text-white font-medium">{selectedFile.name}</span>
                    {/* <span className="text-xs bg-neutral-800 text-neutral-300 px-2 py-1 rounded">
                      {getLanguageFromExtension(selectedFile.extension)}
                    </span> */}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={copyToClipboard}
                    className="p-1.5 hover:cursor-pointer hover:bg-neutral-800 rounded transition-colors"
                    title="Copy code"
                  >
                    <Copy className="w-4 h-4 text-gray-400" />
                  </button>
                  <button 
                    onClick={downloadFile}
                    className="p-1.5 hover:cursor-pointer hover:bg-neutral-800 rounded transition-colors"
                    title="Download file"
                  >
                    <Download className="w-4 h-4 text-gray-400" />
                  </button>
                  {/* <button className="p-1.5 hover:bg-gray-700 rounded transition-colors">
                    <Settings className="w-4 h-4 text-gray-400" />
                  </button> */}
                </div>
              </div>

              {/* Editor Content */}
              <div className="flex-1 h-full overflow-y-auto bg-neutral-900 dark:bg-neutral-800">
                <div className="h-full overflow-y-auto">
                  <Editor
                    value={selectedFile.content || ''}
                    onValueChange={handleCodeChange}
                    highlight={code => highlight(code, getPrismLanguage(selectedFile.extension), selectedFile.extension || 'javascript')}
                    padding={20}
                    className='min-h-full w-full'
                    style={{
                      fontFamily: '"Fira Code", "Consolas", "Monaco", monospace',
                      fontSize: 14,
                      lineHeight: 1.6,
                      backgroundColor: '#1a1a1a',
                      color: '#e5e5e5',
                      outline: 'none',
                      border: 'none',
                    //   overflowY: 'auto',
                    //   height: '100%'
                    }}
                    textareaClassName="focus:outline-none w-full h-full"
                    preClassName="language-javascript w-full"
                  />
                </div>
              </div>

              {/* Status Bar */}
              <div className="bg-neutral-900 dark:bg-neutral-800 border-t border-neutral-700 px-4 py-2 flex items-center justify-between text-xs text-gray-400">
                <div className="flex items-center gap-4">
                  <span>
                    Lines: {selectedFile.content?.split('\n').length || 0}
                  </span>
                  <span>{getLanguageFromExtension(selectedFile.extension)}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span>UTF-8</span>
                  <span>LF</span>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-900">
              <div className="text-center">
                <FileText className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">Select a file to view its contents</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;