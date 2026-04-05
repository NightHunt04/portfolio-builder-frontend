export const getBlobURL = (code: string, type: string) => {
    const blob = new Blob([code], { type })
    return URL.createObjectURL(blob)
}