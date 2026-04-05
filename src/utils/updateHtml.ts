interface HtmlOps {
    insert: {
        after: string
        content: string
    }[]
    replace: {
        target: string
        content: string
    }[]
    delete: string[]
}

interface LlmOps {
    html: HtmlOps
}

export function updateHtml(html: string, ops: LlmOps): string {
    let updatedHtml = html;

    // ====== REPLACE
    for (const replaceOp of ops.html.replace) {
        updatedHtml = updatedHtml.replace(replaceOp.target, replaceOp.content);
    }

    // ====== DELETE
    for (const deleteHtml of ops.html.delete) {
        updatedHtml = updatedHtml.replace(deleteHtml, '');
    }

    // ====== INSERT
    for (const insertOp of ops.html.insert) {
        updatedHtml = updatedHtml.replace(
            insertOp.after,
            insertOp.after + insertOp.content
        );
    }

    return updatedHtml;
}