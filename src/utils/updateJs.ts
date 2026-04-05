interface Ops {
    insert: string[]
    replace: {
        functionName: string
        content: string
        target: string
    }[]
    delete: string[]
}

interface LlmOps {
    js: Ops
}

export function updateJs(originalJs: string, ops: LlmOps): string {
    let js = originalJs

    // Insert
    for (const insertFunc of ops.js.insert || []) 
        js += `\n${insertFunc}`

    // Replace - GENERAL
    for (const replaceOp of ops.js.replace || []) {
        if (replaceOp.functionName && replaceOp.content) {
            const regex = new RegExp(`function\\s+${replaceOp.functionName}\\s*\\([^)]*\\)\\s*\\{[\\s\\S]*?\\}`, 'gs')
            js = js.replace(regex, replaceOp.content)
        } else if (replaceOp.target && replaceOp.content) {
            js = js.split(replaceOp.target).join(replaceOp.content)
        }
    }

    // Delete
    for (const del of ops.js.delete || []) 
        js = js.split(del).join('')

    return js
}
