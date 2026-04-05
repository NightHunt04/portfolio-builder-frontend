import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
  SandpackFileExplorer,
  useSandpack,
  type SandpackFiles
} from "@codesandbox/sandpack-react"
import { usePortfolioContext } from "@/context/PortfolioContext"
import { LoaderCircle } from "lucide-react"
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text"
import { useEffect, useState, useCallback, useRef, memo } from "react"

const SandpackWithTracker = memo(({ 
  setIsCodeUnchanged,
  initialCodeBase 
}: { 
  setIsCodeUnchanged: React.Dispatch<React.SetStateAction<boolean>>
  initialCodeBase: { html: string; css: string; js: string } | null
}) => {
  const { sandpack } = useSandpack()
  const { files } = sandpack
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Only check for changes after user stops typing
  const checkForChanges = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    
    timeoutRef.current = setTimeout(() => {
      if (!initialCodeBase) return

      const currentHtml = files["/index.html"]?.code || ""
      const currentCss = files["/style.css"]?.code || ""
      const currentJs = files["/script.js"]?.code || ""

      const unchanged =
        currentHtml === initialCodeBase.html &&
        currentCss === initialCodeBase.css &&
        currentJs === initialCodeBase.js

      setIsCodeUnchanged(unchanged)
    }, 1000) // Wait 1 second after user stops typing
  }, [files, initialCodeBase, setIsCodeUnchanged])

  useEffect(() => {
    checkForChanges()
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [checkForChanges])

  return (
    <SandpackLayout className="flex !w-[60vw] !h-full rounded-md">
      <SandpackFileExplorer autoHiddenFiles className="!h-full border-r border-neutral-800" />
      <SandpackCodeEditor
        showLineNumbers
        showTabs
        wrapContent
        showInlineErrors
        closableTabs
        className="!w-full !h-full overflow-auto"
        style={{ maxHeight: "85.5vh", height: "100%", width: "100%" }}
      />
    </SandpackLayout>
  );
})

export default function Code({ setIsCodeUnchanged }: { setIsCodeUnchanged: React.Dispatch<React.SetStateAction<boolean>> }) {
  const context = usePortfolioContext()
  const [sandpackFiles, setSandpackFiles] = useState<SandpackFiles | null>(null)
  const [sessionKey, setSessionKey] = useState<string>("")
  const [initialCodeBase, setInitialCodeBase] = useState<{ html: string; css: string; js: string } | null>(null)
  const isInitializedRef = useRef(false)

  // Only initialize when we get a new session
  useEffect(() => {
    const newSessionId = context?.currentSessionId
    const newFiles = context?.currentFiles
    const newCodeBase = context?.currentCodeBase

    // Only update if we have a new session ID that's different from current
    if (newSessionId && newFiles && newCodeBase && sessionKey !== newSessionId) {
      console.log('Initializing editor for session:', newSessionId)
      
      // setSandpackFiles(newFiles)
      setInitialCodeBase(newCodeBase)
      setSessionKey(newSessionId)
      isInitializedRef.current = true
    }
  }, [context?.currentSessionId, context?.currentFiles, context?.currentCodeBase, sessionKey])

  // Don't render until we have everything we need
  if (!sandpackFiles || !sessionKey || !initialCodeBase) {
    return (
      <div className="flex items-center justify-center h-[85.5vh] w-[60vw]">
        <LoaderCircle className="animate-spin w-6 h-6" />
      </div>
    )
  }

  return (
    <div className="flex relative overflow-hidden flex-col h-[85.5vh] px-3 pb-3 w-[60vw]">
      {context?.aiResponseLoader && (
        <div className="absolute w-full h-full flex gap-1 items-center justify-center z-30 backdrop-blur-xs rounded-md bg-neutral-50/10 dark:bg-neutral-900/10">
          <AnimatedShinyText className="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400">
            <span className="flex items-center gap-1 font-medium text-sm">
              <LoaderCircle className="animate-spin w-4 h-4" strokeWidth={3} /> Creating your code
            </span>
          </AnimatedShinyText>
        </div>
      )}

      <div className="w-full h-full flex overflow-hidden rounded-md">
        <SandpackProvider
          key={sessionKey} // This ensures a fresh instance for each session
          files={sandpackFiles} // These files are now isolated from context
          options={{
            visibleFiles: ["/index.html", "/script.js", "/style.css"],
            recompileMode: "delayed",
            recompileDelay: 1000
          }}
          customSetup={{
            entry: "/index.html",
          }}
          theme="dark"
        >
          <SandpackWithTracker 
            setIsCodeUnchanged={setIsCodeUnchanged} 
            initialCodeBase={initialCodeBase}
          />
        </SandpackProvider>
      </div>
    </div>
  )
}




// import {
//   SandpackCodeEditor,
//   SandpackLayout,
//   SandpackProvider,
//   SandpackFileExplorer,
//   useSandpack,
//   type SandpackFiles
// } from "@codesandbox/sandpack-react"
// import { usePortfolioContext } from "@/context/PortfolioContext"
// import { LoaderCircle } from "lucide-react"
// import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text"
// import { useEffect, useMemo, useState, useCallback, useRef } from "react"

// function SandpackWithTracker({ 
//   setIsCodeUnchanged,
//   initialCodeBase 
// }: { 
//   setIsCodeUnchanged: React.Dispatch<React.SetStateAction<boolean>>
//   initialCodeBase: { html: string; css: string; js: string } | null
// }) {
//   const { sandpack } = useSandpack()
//   const { files } = sandpack
//   const debounceTimeout = useRef<NodeJS.Timeout | null>(null)

//   // Debounce the comparison to avoid excessive re-renders
//   const debouncedComparison = useCallback(() => {
//     if (debounceTimeout.current) {
//       clearTimeout(debounceTimeout.current)
//     }
    
//     debounceTimeout.current = setTimeout(() => {
//       if (!initialCodeBase) return

//       const currentHtml = files["/index.html"]?.code || ""
//       const currentCss = files["/style.css"]?.code || ""
//       const currentJs = files["/script.js"]?.code || ""

//       const unchanged =
//         currentHtml === initialCodeBase.html &&
//         currentCss === initialCodeBase.css &&
//         currentJs === initialCodeBase.js

//       setIsCodeUnchanged(unchanged)
//     }, 500) // Increased debounce time
//   }, [files, initialCodeBase, setIsCodeUnchanged])

//   useEffect(() => {
//     debouncedComparison()
    
//     return () => {
//       if (debounceTimeout.current) {
//         clearTimeout(debounceTimeout.current)
//       }
//     }
//   }, [debouncedComparison])

//   return (
//     <SandpackLayout className="flex !w-[60vw] !h-full rounded-md">
//       <SandpackFileExplorer autoHiddenFiles className="!h-full border-r border-neutral-800" />
//       <SandpackCodeEditor
//         showLineNumbers
//         showTabs
//         wrapContent
//         showInlineErrors
//         closableTabs
//         className="!w-full !h-full overflow-auto"
//         style={{ maxHeight: "85.5vh", height: "100%", width: "100%" }}
//       />
//     </SandpackLayout>
//   );
// }

// export default function Code({ setIsCodeUnchanged }: { setIsCodeUnchanged: React.Dispatch<React.SetStateAction<boolean>> }) {
//   const context = usePortfolioContext()
//   const [initialFiles, setInitialFiles] = useState<SandpackFiles | null>(null)
//   const [initialCodeBase, setInitialCodeBase] = useState<{ html: string; css: string; js: string } | null>(null)
//   const [sessionKey, setSessionKey] = useState<string>("")
//   const hasInitialized = useRef(false)

//   // Only update when session actually changes, not on every context update
//   useEffect(() => {
//     const currentSessionId = context?.currentSessionId
//     const currentFiles = context?.currentFiles
    
//     // Only initialize if we have a session ID and it's different from current
//     if (currentSessionId && currentFiles && sessionKey !== currentSessionId) {
//       console.log('Initializing new session:', currentSessionId)
      
//       // Set initial state once
//       setInitialFiles(currentFiles)
//       setInitialCodeBase(context?.currentCodeBase || null)
//       setSessionKey(currentSessionId)
//       hasInitialized.current = true
//     }
//   }, [context?.currentSessionId, context?.currentFiles, context?.currentCodeBase, sessionKey])

//   // Prevent re-initialization during the same session
//   const stableFiles = useMemo(() => {
//     return initialFiles
//   }, [initialFiles])

//   // Don't render until we have stable files
//   if (!stableFiles || !sessionKey) {
//     return null
//   }

//   return (
//     <div className="flex relative overflow-hidden flex-col h-[85.5vh] px-3 pb-3 w-[60vw]">
//       {context?.aiResponseLoader && (
//         <div className="absolute w-full h-full flex gap-1 items-center justify-center z-30 backdrop-blur-xs rounded-md bg-neutral-50/10 dark:bg-neutral-900/10">
//           <AnimatedShinyText className="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400">
//             <span className="flex items-center gap-1 font-medium text-sm">
//               <LoaderCircle className="animate-spin w-4 h-4" strokeWidth={3} /> Creating your code
//             </span>
//           </AnimatedShinyText>
//         </div>
//       )}

//       <div className="w-full h-full flex overflow-hidden rounded-md">
//         <SandpackProvider
//           key={sessionKey} // Only changes when session changes
//           files={stableFiles} // Stable files that don't change during editing
//           options={{
//             visibleFiles: ["/index.html", "/script.js", "/style.css"],
//             recompileMode: "delayed", // Prevent excessive recompilation
//             recompileDelay: 500
//           }}
//           customSetup={{
//             entry: "/index.html",
//           }}
//           theme="dark"
//         >
//           <SandpackWithTracker 
//             setIsCodeUnchanged={setIsCodeUnchanged} 
//             initialCodeBase={initialCodeBase}
//           />
//         </SandpackProvider>
//       </div>
//     </div>
//   )
// }