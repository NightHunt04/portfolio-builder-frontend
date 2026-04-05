import { getBlobURL } from '@/utils/getBlobUrl'
import { useEffect, useMemo, useState } from 'react'
import { usePortfolioContext } from '@/context/PortfolioContext'

export default function GrapeEditor({ html, js, css }: { html: string, js: string, css: string}) {
  const context = usePortfolioContext()
    const [source, setSource] = useState(`
                        <html>
                            <head>
                                <link rel="stylesheet" type="text/css" href="${getBlobURL(css, 'text/css')}"></link>
                                <style>
                                    body {
                                        zoom: 0.7; /* shrink to 25% */
                                        transform-origin: 0 0;
                                    }
                                </style>
                                <script src="${getBlobURL(js, 'text/javascript')}"></script>
                            </head>
                            <body>
                                ${html || ''}
                            </body>
                        </html>
                    `)
    
    useEffect(() => {
      if (!context?.currentCodeBase) return
      const parser = new DOMParser()
      const doc = parser.parseFromString(source, 'text/html')
      const body = doc.body.innerHTML

      const newSource = `
        <html>
            <head>
                <link rel="stylesheet" type="text/css" href="${getBlobURL(context?.currentCodeBase?.css || '', 'text/css')}"></link>
                <style>
                    body {
                        zoom: 0.7; /* shrink to 25% */
                        transform-origin: 0 0;
                    }
                </style>
                <script src="${getBlobURL(context?.currentCodeBase?.js || '', 'text/javascript')}"></script>
            </head>
            <body>
                ${body || ''}
            </body>
        </html>
      `
      setSource(newSource)
    }, [context?.currentCodeBase])
    
  return (
    <div className="flex flex-col h-full px-3 pb-3 flex-1 w-[60vw]">
        <iframe src={useMemo(() => getBlobURL(source, 'text/html'), [source])} frameBorder={0} title="grapesjs-editor" className="rounded-md w-full h-full"></iframe>
        {/* <GjsEditor
          grapesjs={grapesjs}
          grapesjsCss="https://unpkg.com/grapesjs/dist/css/grapes.min.css"
          options={{
            container: '#gjs',
            fromElement: false,
            height: '100%',
            width: '100%',
            storageManager: false,
            richTextEditor: {
                actions: ['bold', 'italic', 'underline']
            }
          }}
          onEditor={(editor) => {
            // 🔥 Parse your combined code
            const htmlContent = html || ''
            const cssContent = css || ''
            const jsContent = js || ''

            const htmlMatch = htmlContent.match(/<body[^>]*>([\s\S]*?)<\/body>/i)
            const bodyContent = htmlMatch ? htmlMatch[1] : html
            editor.addComponents(bodyContent)

              editor.on('load', () => {
                const iframeDoc = editor.Canvas.getDocument()
                if (cssContent) {
                  const styleEl = iframeDoc.createElement('style')
                  styleEl.innerHTML = cssContent
                  iframeDoc.head.appendChild(styleEl)
                }

                // if (jsContent) {
                //   // @ts-ignore
                //   editor.Canvas.getWindow().eval(jsContent)
                // }

              })

              editor.on('load', () => {
                editor.DomComponents?.getWrapper()?.find('*')?.forEach(comp =>
                  comp.set({ draggable: false, removable: true, copyable: true })
                )
              })

              editor.on('component:selected', comp => {
                const model = comp
                if (model) model.set('toolbar', [])
              })

              const updateOutput = () => {
                const html = editor.getHtml()
                const css = editor.getCss()
                const js = editor.getJs()
                // You can sync or export the updated code here
              }

              editor.on('update', updateOutput)
              editor.on('component:update', updateOutput)
      }}>
      <Canvas />
    </GjsEditor> */}
    </div>
  )
}
