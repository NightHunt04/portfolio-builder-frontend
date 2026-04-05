import React, { useState } from 'react'
import Editor from 'react-simple-code-editor'
import Prism from "prismjs"
import 'prismjs/components/prism-json'
// import 'prismjs/themes/prism-okaidia.css'
import 'prismjs/themes/prism-tomorrow.css'

interface JsonEditorProps {
  initialJson?: string
  onChange?: (json: any) => void
  readOnly?: boolean
}

export const JsonEditor: React.FC<JsonEditorProps> = ({
  initialJson = '{}',
  onChange,
  readOnly = false
}) => {
  const [code, setCode] = useState(initialJson);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (newCode: string) => {
    setCode(newCode);
    try {
      const parsed = JSON.parse(newCode);
      setError(null);
      onChange?.(parsed);
    } catch (e: any) {
      setError(e.message);
    }
  }

  return (
    <div style={{
        borderRadius: 10,
        border: 'none',
        overflow: 'hidden',
        background: '#272822',
        fontFamily: 'monospace',
        position: 'relative',
        width: '100%',
        maxWidth: '100%',
        maxHeight: '450px',
        overflowY: 'auto',
        ...(readOnly ? {} : { minHeight: 300 }) 
      }}>

      <Editor
        value={code}
        onValueChange={readOnly ? () => {} : handleChange}
        highlight={code =>
          Prism.highlight(
            typeof code === 'string' ? code : JSON.stringify(code, null, 2),
            Prism.languages.json,
            'json'
          )
        }
        padding={10}
        style={{
          backgroundColor: '#1f1f19',
          color: '#fff',
          fontSize: 12,
          width: '100%',
          maxWidth: '100%',
          boxSizing: 'border-box',
          borderRadius: '10px',
          border: 'none',
          outline: 'none',
          fontFamily: 'monospace',
          maxHeight: '450px',
          overflowY: 'auto',
          caretColor: '#f8f8f2',
          ...(readOnly ? {} : { minHeight: 300 }) 
        }}
        textareaId='json-editor'
        textareaClassName='outline-none border-none w-full max-w-full'
      />
      {error && (
        <div
          style={{
            marginTop: '8px',
            padding: '4px 8px',
            backgroundColor: 'rgba(255,0,0,0.2)',
            color: '#f00',
            fontSize: 12,
          }}
        >
          JSON Error: {error}
        </div>
      )}
    </div>
  )
}