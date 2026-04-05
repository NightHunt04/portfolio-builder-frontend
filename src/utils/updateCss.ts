interface Ops {
    insert: string[]
    replace: {
        selector: string
        content: string
    }[]
    delete: string[]
}

interface LlmOps {
    css: Ops
}

export function updateCss(css: string, ops: LlmOps): string {
    // Insert new rules
    for (const insertRule of ops.css.insert || []) 
        css += `\n${insertRule}`

    // Replace
    for (const replaceOp of ops.css.replace || []) {
        const selector = replaceOp.selector
        const content = replaceOp.content
        const regex = new RegExp(`${selector}\\s*\\{[\\s\\S]*?\\}`, 'g')

        if (css.match(regex)) {
            css = css.replace(regex, content)
        } else {
            // if not found, append
            css += `\n${content}`
        }
    }

    // Delete by full rule string
    for (const del of ops.css.delete || []) 
        css = css.split(del).join('')

    return css
}

